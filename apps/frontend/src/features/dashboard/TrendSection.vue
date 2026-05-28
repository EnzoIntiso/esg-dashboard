<script setup lang="ts">
import BaseCard from "@/components/ui/BaseCard.vue";
import ErrorState from "@/components/ui/ErrorState.vue";
import EmptyState from "@/components/ui/EmptyState.vue";
import TrendLineChart from "@/components/charts/TrendLineChart.vue";
import type { TrendPoint } from "@/domain/emissions/models/trend.model";
import { SCOPE_1_COLOR, SCOPE_2_COLOR, SCOPE_3_COLOR } from "@/constants/colors";

defineProps<{
  trend: TrendPoint[] | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  activeScope: number | null;
}>();

const emit = defineEmits<{
  scopeSelected: [scope: number];
}>();

/** Legend items for the custom scope selector above the chart. */
const legendItems = [
  { scope: 1, label: "Scope 1", color: SCOPE_1_COLOR },
  { scope: 2, label: "Scope 2", color: SCOPE_2_COLOR },
  { scope: 3, label: "Scope 3", color: SCOPE_3_COLOR },
] as const;
</script>

<template>
  <BaseCard label-id="trend-heading">
    <h2
      id="trend-heading"
      class="text-lg font-semibold text-gray-800 mb-4"
    >
      Monthly Emission Trend
    </h2>

    <!-- Loading skeleton -->
    <div
      v-if="isLoading"
      class="h-72 w-full rounded-lg bg-gray-200 animate-pulse"
    />

    <!-- Error state -->
    <ErrorState
      v-else-if="isError"
      message="Could not load trend data"
      :retry-fn="refetch"
    />

    <!-- Empty state -->
    <EmptyState v-else-if="trend && trend.length === 0" />

    <!-- Chart + scope legend -->
    <div
      v-else-if="trend"
      class="h-72"
    >
      <!-- Custom scope legend: clicking an item filters the chart -->
      <div class="flex flex-wrap items-center gap-2 mb-4">
        <button
          v-for="legendItem in legendItems"
          :key="legendItem.scope"
          type="button"
          :aria-pressed="activeScope === legendItem.scope"
          class="flex items-center gap-2 px-3 py-1.5 rounded-md text-xs font-medium transition-all hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
          :class="{
            'bg-gray-100': activeScope === legendItem.scope,
            'opacity-50': activeScope !== null && activeScope !== legendItem.scope,
          }"
          @click="emit('scopeSelected', legendItem.scope)"
        >
          <span
            class="w-3 h-3 rounded-full"
            :style="{ backgroundColor: legendItem.color }"
            aria-hidden="true"
          />
          <span class="text-gray-700">{{ legendItem.label }}</span>
        </button>
      </div>

      <TrendLineChart
        :data="trend"
        :active-scope="activeScope"
      />
    </div>
  </BaseCard>
</template>
