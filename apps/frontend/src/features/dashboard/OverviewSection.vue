<script setup lang="ts">
import { computed } from "vue";
import KpiCard from "@/components/ui/KpiCard.vue";
import type { OverviewSummary } from "@/domain/emissions/models/overview.model";
import { formatCO2, formatIntensityPerEmployee, formatIntensityPerRevenue, formatDataQualityPercent } from "@/utils/formatters";
import { KPI_CARDS_CONFIG } from "./kpiCards.config";

const props = defineProps<{
  overview: OverviewSummary | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}>();

const cards = computed(() => {
  const o = props.overview;
  return [
    {
      ...KPI_CARDS_CONFIG.totalEmissions,
      value: formatCO2(o?.totalEmissions)
    },
    {
      ...KPI_CARDS_CONFIG.perEmployee,
      value: formatIntensityPerEmployee(o?.intensityPerEmployee)
    },
    {
      ...KPI_CARDS_CONFIG.perEuroMRevenue,
      value: formatIntensityPerRevenue(o?.intensityPerRevenue)
    },
    {
      ...KPI_CARDS_CONFIG.dataQuality,
      value: formatDataQualityPercent(o?.dataQualityPercent)
    },
  ];
});
</script>

<template>
  <div class="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
    <KpiCard
      v-for="card in cards"
      :key="card.key"
      :label="card.label"
      :value="card.value"
      :unit="card.unit"
      :icon="card.icon"
      :icon-bg="card.iconBg"
      :icon-color="card.iconColor"
      :is-loading="isLoading"
      :is-error="isError"
      :refetch="refetch"
    />
  </div>
</template>
