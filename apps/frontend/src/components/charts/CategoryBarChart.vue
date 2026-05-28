<script setup lang="ts">
import { computed, ref, watch } from "vue";
import { Bar } from "vue-chartjs";
import { Chart, CategoryScale, LinearScale, BarElement, Tooltip } from "chart.js";
import type { TooltipItem, ChartEvent, ActiveElement, Plugin } from "chart.js";
import type { CategoryItem } from "@/domain/emissions/models/category.model";
import { formatCO2, formatCompactNumber } from "@/utils/formatters";
import { SCOPE_1_COLOR, SCOPE_2_COLOR, SCOPE_3_COLOR, ACCENT_COLOR } from "@/constants/colors";
import {
  CHART_ANIMATION_DURATION,
  CHART_GRID_COLOR,
  CHART_GRID_DASH,
  BAR_THICKNESS,
  BAR_BORDER_RADIUS,
  BAR_MIN_HEIGHT,
  BAR_ROW_HEIGHT,
  BAR_CONTAINER_PADDING,
} from "@/constants/chart";

Chart.register(CategoryScale, LinearScale, BarElement, Tooltip);

const props = defineProps<{
  data: CategoryItem[];
  activeScope: number | null;
}>();

const emit = defineEmits<{
  scopeSelected: [scope: number];
}>();

const SCOPE_COLOR_MAP: Record<number, string> = {
  1: SCOPE_1_COLOR,
  2: SCOPE_2_COLOR,
  3: SCOPE_3_COLOR,
};

const barRef = ref<InstanceType<typeof Bar> | null>(null);
const focusedIndex = ref<number | null>(null);
const announcement = ref("");

/** Filters the received data to only the active scope, or shows all when no filter. */
const displayedCategories = computed(() =>
  props.activeScope === null
    ? props.data
    : props.data.filter((c) => c.scope === props.activeScope),
);

const containerHeight = computed(() =>
  Math.max(BAR_MIN_HEIGHT, displayedCategories.value.length * BAR_ROW_HEIGHT + BAR_CONTAINER_PADDING),
);

watch(focusedIndex, (idx) => {
  if (idx !== null) {
    const cat = displayedCategories.value[idx];
    if (cat) {
      announcement.value = `${cat.label}, ${formatCO2(cat.emissions)} tCO₂e, Scope ${cat.scope}`;
    }
  } else {
    announcement.value = "";
  }
  barRef.value?.chart?.update("none");
});

function handleFocus() {
  if (focusedIndex.value === null && displayedCategories.value.length > 0) {
    focusedIndex.value = 0;
  }
}

function handleBlur() {
  focusedIndex.value = null;
}

function handleKeyDown(event: KeyboardEvent) {
  const len = displayedCategories.value.length;
  if (len === 0) return;

  switch (event.key) {
    case "ArrowDown":
    case "ArrowRight":
      event.preventDefault();
      focusedIndex.value = ((focusedIndex.value ?? -1) + 1) % len;
      break;
    case "ArrowUp":
    case "ArrowLeft":
      event.preventDefault();
      focusedIndex.value = ((focusedIndex.value ?? len) - 1 + len) % len;
      break;
    case "Enter":
    case " ":
      event.preventDefault();
      if (focusedIndex.value !== null) {
        const cat = displayedCategories.value[focusedIndex.value];
        if (cat) emit("scopeSelected", cat.scope);
      }
      break;
    case "Escape":
      event.preventDefault();
      focusedIndex.value = null;
      (event.currentTarget as HTMLElement).blur();
      break;
  }
}

const chartData = computed(() => ({
  labels: displayedCategories.value.map((c) => c.label),
  datasets: [
    {
      data: displayedCategories.value.map((c) => c.emissions),
      backgroundColor: displayedCategories.value.map(
        (c) => SCOPE_COLOR_MAP[c.scope] ?? ACCENT_COLOR,
      ),
      borderRadius: BAR_BORDER_RADIUS,
      barThickness: BAR_THICKNESS,
    },
  ],
}));

const chartOptions = computed(() => ({
  indexAxis: "y" as const,
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: CHART_ANIMATION_DURATION },
  onClick: (_event: ChartEvent, elements: ActiveElement[]) => {
    if (elements.length === 0) {
      return;
    }

    const index = elements[0].index;
    const clickedCategory = displayedCategories.value[index];

    if (clickedCategory) {
      emit("scopeSelected", clickedCategory.scope);
    }
  },
  onHover: (event: ChartEvent, elements: ActiveElement[]) => {
    const target = event.native?.target as HTMLElement | null;

    if (target) {
      target.style.cursor = elements.length > 0 ? "pointer" : "default";
    }
  },
  plugins: {
    legend: { display: false },
    tooltip: {
      callbacks: {
        label: (context: TooltipItem<"bar">): string[] => {
          const category = displayedCategories.value[context.dataIndex];
          const scopeLabel = category ? `Scope ${category.scope}` : "";
          return [
            `${formatCO2(context.parsed.x)} tCO₂e`,
            scopeLabel,
          ];
        },
      },
    },
  },
  scales: {
    x: {
      grid: { color: CHART_GRID_COLOR },
      border: { dash: CHART_GRID_DASH },
      ticks: {
        callback: (value: unknown) => formatCompactNumber(value as number),
      },
    },
    y: {
      grid: { display: false },
    },
  },
}));

/** Draws a dashed focus ring around the keyboard-focused bar. */
const focusRingPlugin: Plugin<"bar"> = {
  id: "focusRing",
  afterDatasetsDraw(chart) {
    if (focusedIndex.value === null) return;

    const { ctx } = chart;
    const meta = chart.getDatasetMeta(0);
    const bar = meta.data[focusedIndex.value];
    if (!bar) return;

    const { x, y, base, height } = bar.getProps(["x", "y", "base", "height"], true) as {
      x: number; y: number; base: number; height: number;
    };
    const padding = 3;

    ctx.save();
    ctx.strokeStyle = ACCENT_COLOR;
    ctx.lineWidth = 2;
    ctx.setLineDash([4, 2]);
    ctx.beginPath();
    ctx.roundRect(
      base - padding,
      y - height / 2 - padding,
      (x - base) + padding * 2,
      height + padding * 2,
      BAR_BORDER_RADIUS + padding,
    );
    ctx.stroke();
    ctx.restore();
  },
};
</script>

<template>
  <figure
    role="group"
    aria-label="Emissions by category bar chart. Use arrow keys to navigate bars, Enter or Space to filter by scope, Escape to exit."
    :style="{ height: containerHeight + 'px' }"
    tabindex="0"
    class="w-full m-0 focus-visible:outline-none"
    @keydown="handleKeyDown"
    @focus="handleFocus"
    @blur="handleBlur"
  >
    <figcaption class="sr-only">
      CO₂ emissions sorted by category from highest to lowest
    </figcaption>
    <span
      role="status"
      aria-live="polite"
      class="sr-only"
    >{{ announcement }}</span>
    <Bar
      ref="barRef"
      :data="chartData"
      :options="chartOptions"
      :plugins="[focusRingPlugin]"
    />
  </figure>
</template>
