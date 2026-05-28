<script setup lang="ts">
import { computed } from "vue";
import { Line } from "vue-chartjs";
import {
  Chart,
  CategoryScale,
  LinearScale,
  PointElement,
  LineElement,
  Tooltip,
  Filler,
} from "chart.js";
import type { TooltipItem, Plugin } from "chart.js";
import type { TrendPoint } from "@/domain/emissions/models/trend.model";
import { formatCO2, formatCompactNumber } from "@/utils/formatters";
import { applyAlpha } from "@/utils/colors";
import {
  SCOPE_1_COLOR,
  SCOPE_2_COLOR,
  SCOPE_3_COLOR,
  ACCENT_COLOR,
  UNKNOWN_SCOPE_COLOR,
} from "@/constants/colors";
import {
  CHART_ANIMATION_DURATION,
  CHART_GRID_COLOR,
  CHART_GRID_DASH,
  LINE_TENSION,
  TOTAL_POINT_RADIUS,
  TOTAL_POINT_HOVER_RADIUS,
  TOTAL_BORDER_WIDTH,
  SCOPE_POINT_RADIUS,
  SCOPE_POINT_HOVER_RADIUS,
  SCOPE_BORDER_WIDTH,
  QUARTER_BAND_OPACITY,
} from "@/constants/chart";

Chart.register(CategoryScale, LinearScale, PointElement, LineElement, Tooltip, Filler);

const props = defineProps<{
  data: TrendPoint[];
  activeScope: number | null;
}>();

// Defined for API completeness; selection is triggered via TrendSection's legend buttons.
defineEmits<{
  scopeSelected: [scope: number];
}>();

const chartData = computed(() => ({
  labels: props.data.map((p) => p.monthLabel),
  datasets: [
    {
      label: "Total",
      data: props.data.map((p) => p.emissions),
      borderColor: ACCENT_COLOR,
      backgroundColor: applyAlpha(ACCENT_COLOR, 0.1),
      fill: props.activeScope === null,
      tension: LINE_TENSION,
      pointRadius: TOTAL_POINT_RADIUS,
      pointHoverRadius: TOTAL_POINT_HOVER_RADIUS,
      pointBackgroundColor: ACCENT_COLOR,
      borderWidth: TOTAL_BORDER_WIDTH,
      hidden: props.activeScope !== null,
    },
    {
      label: "Scope 1 · Direct",
      data: props.data.map((p) => p.scope1Emissions),
      borderColor: SCOPE_1_COLOR,
      backgroundColor: "transparent",
      fill: false,
      tension: LINE_TENSION,
      pointRadius: SCOPE_POINT_RADIUS,
      pointHoverRadius: SCOPE_POINT_HOVER_RADIUS,
      pointBackgroundColor: SCOPE_1_COLOR,
      borderWidth: SCOPE_BORDER_WIDTH,
      hidden: props.activeScope !== null && props.activeScope !== 1,
    },
    {
      label: "Scope 2 · Energy",
      data: props.data.map((p) => p.scope2Emissions),
      borderColor: SCOPE_2_COLOR,
      backgroundColor: "transparent",
      fill: false,
      tension: LINE_TENSION,
      pointRadius: SCOPE_POINT_RADIUS,
      pointHoverRadius: SCOPE_POINT_HOVER_RADIUS,
      pointBackgroundColor: SCOPE_2_COLOR,
      borderWidth: SCOPE_BORDER_WIDTH,
      hidden: props.activeScope !== null && props.activeScope !== 2,
    },
    {
      label: "Scope 3 · Value Chain",
      data: props.data.map((p) => p.scope3Emissions),
      borderColor: SCOPE_3_COLOR,
      backgroundColor: "transparent",
      fill: false,
      tension: LINE_TENSION,
      pointRadius: SCOPE_POINT_RADIUS,
      pointHoverRadius: SCOPE_POINT_HOVER_RADIUS,
      pointBackgroundColor: SCOPE_3_COLOR,
      borderWidth: SCOPE_BORDER_WIDTH,
      hidden: props.activeScope !== null && props.activeScope !== 3,
    },
  ],
}));

const chartOptions = computed(() => ({
  responsive: true,
  maintainAspectRatio: false,
  animation: { duration: CHART_ANIMATION_DURATION },
  plugins: {
    legend: { display: false },
    tooltip: {
      mode: "index" as const,
      intersect: false,
      callbacks: {
        label: (context: TooltipItem<"line">) =>
          `${context.dataset.label}: ${formatCO2(context.parsed.y)} tCO₂e`,
      },
    },
  },
  scales: {
    y: {
      grid: { color: CHART_GRID_COLOR },
      border: { dash: CHART_GRID_DASH },
      ticks: {
        callback: (value: unknown) => formatCompactNumber(value as number),
      },
    },
    x: {
      grid: { display: false },
    },
  },
}));

/** Decorative background bands that highlight the four calendar quarters. */
const quarterBandsPlugin: Plugin<"line"> = {
  id: "quarterBands",
  beforeDraw(chart) {
    if (props.data.length !== 12) {
      return;
    }

    const { ctx, chartArea, scales } = chart;

    if (!chartArea) {
      return;
    }

    const quarters = [
      { start: 0, end: 3, color: applyAlpha(ACCENT_COLOR, QUARTER_BAND_OPACITY) },
      { start: 3, end: 6, color: applyAlpha(SCOPE_2_COLOR, QUARTER_BAND_OPACITY) },
      { start: 6, end: 9, color: applyAlpha(SCOPE_3_COLOR, QUARTER_BAND_OPACITY) },
      { start: 9, end: 12, color: applyAlpha(UNKNOWN_SCOPE_COLOR, QUARTER_BAND_OPACITY) },
    ];

    ctx.save();
    for (const { start, end, color } of quarters) {
      const x1 = Math.max(chartArea.left, scales["x"].getPixelForValue(start));
      const x2 = Math.min(chartArea.right, scales["x"].getPixelForValue(end));
      ctx.fillStyle = color;
      ctx.fillRect(x1, chartArea.top, x2 - x1, chartArea.bottom - chartArea.top);
    }

    ctx.restore();
  },
};
</script>

<template>
  <figure
    role="img"
    aria-label="Line chart showing monthly CO₂ emission trend"
    class="h-full w-full m-0"
  >
    <figcaption class="sr-only">
      Monthly CO₂ emissions trend line chart for 2025
    </figcaption>
    <Line
      :data="chartData"
      :options="chartOptions"
      :plugins="[quarterBandsPlugin]"
    />
  </figure>
</template>
