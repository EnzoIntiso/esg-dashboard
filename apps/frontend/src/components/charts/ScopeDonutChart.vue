<script setup lang="ts">
import { computed } from "vue";
import { Doughnut } from "vue-chartjs";
import { Chart, ArcElement, Tooltip } from "chart.js";
import type { TooltipItem, Plugin, ChartEvent, ActiveElement } from "chart.js";
import type { ScopeItem } from "@/domain/emissions/models/scope.model";
import { formatCO2, formatPercentage } from "@/utils/formatters";
import { applyAlpha } from "@/utils/colors";
import { CHART_SEGMENT_BORDER, CHART_TEXT_PRIMARY, CHART_TEXT_MUTED } from "@/constants/colors";
import {
  CHART_ANIMATION_DURATION,
  DONUT_CUTOUT,
  DONUT_HOVER_OFFSET,
  DONUT_ACTIVE_OFFSET,
  DONUT_ACTIVE_BORDER_WIDTH,
  DONUT_INACTIVE_BORDER_WIDTH,
  DONUT_INACTIVE_ALPHA,
  CENTER_TEXT_VALUE_SIZE,
  CENTER_TEXT_LABEL_SIZE,
  CENTER_TEXT_VALUE_Y_OFFSET,
  CENTER_TEXT_LABEL_Y_OFFSET,
} from "@/constants/chart";
import {
  CONTRIBUTION_DOMINANT,
  CONTRIBUTION_SIGNIFICANT,
  CONTRIBUTION_MODERATE,
} from "@/constants/thresholds";

Chart.register(ArcElement, Tooltip);

const props = defineProps<{
  data: ScopeItem[];
  activeScope: number | null;
}>();

const emit = defineEmits<{
  scopeSelected: [scope: number];
}>();

const total = computed(() => props.data.reduce((sum, s) => sum + s.emissions, 0));

function getContributionLevel(percentage: number): string {
  if (percentage >= CONTRIBUTION_DOMINANT) {
    return "Dominant contributor";
  }

  if (percentage >= CONTRIBUTION_SIGNIFICANT) {
    return "Significant contributor";
  }

  if (percentage >= CONTRIBUTION_MODERATE) {
    return "Moderate contributor";
  }

  return "Minor contributor";
}

const segmentColors = computed(() =>
  props.data.map((s) => {
    if (props.activeScope === null) {
      return s.color;
    }

    return props.activeScope === s.scope ? s.color : applyAlpha(s.color, DONUT_INACTIVE_ALPHA);
  }),
);

const segmentOffsets = computed(() =>
  props.data.map((s) => (props.activeScope === s.scope ? DONUT_ACTIVE_OFFSET : 0)),
);

const segmentBorderWidths = computed(() =>
  props.data.map((s) => (props.activeScope === s.scope ? DONUT_ACTIVE_BORDER_WIDTH : DONUT_INACTIVE_BORDER_WIDTH)),
);

const chartData = computed(() => ({
  labels: props.data.map((s) => s.label),
  datasets: [
    {
      data: props.data.map((s) => s.emissions),
      backgroundColor: segmentColors.value,
      borderWidth: segmentBorderWidths.value,
      borderColor: CHART_SEGMENT_BORDER,
      hoverOffset: DONUT_HOVER_OFFSET,
      offset: segmentOffsets.value,
    },
  ],
}));

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: CHART_ANIMATION_DURATION },
  cutout: DONUT_CUTOUT,
  onClick: (_event: ChartEvent, elements: ActiveElement[]) => {
    if (elements.length === 0) {
      return;
    }

    const index = elements[0].index;
    const clickedScope = props.data[index]?.scope;

    if (clickedScope !== undefined) {
      emit("scopeSelected", clickedScope);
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
        label: (context: TooltipItem<"doughnut">) => {
          const value = context.parsed;
          const pct = total.value > 0 ? (value / total.value) * 100 : 0;
          const level = getContributionLevel(pct);
          return `${formatCO2(value)} tCO₂e (${formatPercentage(pct)}) — ${level}`;
        },
      },
    },
  },
}));

/** Local plugin that renders total or active-scope emissions in the donut hole center. */
const centerTextPlugin = computed<Plugin<"doughnut">>(() => ({
  id: "centerText",
  afterDraw(chart) {
    const { ctx, chartArea } = chart;

    if (!chartArea) {
      return;
    }

    const centerX = (chartArea.left + chartArea.right) / 2;
    const centerY = (chartArea.top + chartArea.bottom) / 2;

    let displayValue: number;
    let displayLabel: string;

    if (props.activeScope !== null) {
      const active = props.data.find((s) => s.scope === props.activeScope);
      displayValue = active?.emissions ?? 0;
      displayLabel = `${active?.label ?? "Scope"} only`;
    } else {
      displayValue = total.value;
      displayLabel = "tCO₂e total";
    }

    ctx.save();

    ctx.fillStyle = CHART_TEXT_PRIMARY;
    ctx.font = `bold ${CENTER_TEXT_VALUE_SIZE}px system-ui, sans-serif`;
    ctx.textAlign = "center";
    ctx.textBaseline = "middle";
    ctx.fillText(formatCO2(displayValue), centerX, centerY + CENTER_TEXT_VALUE_Y_OFFSET);

    ctx.fillStyle = CHART_TEXT_MUTED;
    ctx.font = `${CENTER_TEXT_LABEL_SIZE}px system-ui, sans-serif`;
    ctx.fillText(displayLabel, centerX, centerY + CENTER_TEXT_LABEL_Y_OFFSET);

    ctx.restore();
  },
}));
</script>

<template>
  <figure
    role="img"
    aria-label="Doughnut chart showing CO₂ emissions broken down by GHG Protocol scope"
    class="h-full w-full m-0"
  >
    <figcaption class="sr-only">
      Scope 1, 2, and 3 emissions as proportional segments of total CO₂ output
    </figcaption>
    <Doughnut
      :data="chartData"
      :options="chartOptions"
      :plugins="[centerTextPlugin]"
    />
  </figure>
</template>
