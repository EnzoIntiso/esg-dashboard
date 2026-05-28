<script setup lang="ts">
import BaseCard from "@/components/ui/BaseCard.vue";
import ErrorState from "@/components/ui/ErrorState.vue";
import EmptyState from "@/components/ui/EmptyState.vue";
import ScopeDonutChart from "@/components/charts/ScopeDonutChart.vue";
import SkeletonLoader from "@/components/ui/SkeletonLoader.vue";
import type { ScopeItem } from "@/domain/emissions/models/scope.model";
import { formatCO2, formatPercentage } from "@/utils/formatters";

defineProps<{
  scopes: ScopeItem[] | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  activeScope: number | null;
}>();

const emit = defineEmits<{
  scopeSelected: [scope: number];
}>();
</script>

<template>
  <BaseCard label-id="scope-heading">
    <h2
      id="scope-heading"
      class="text-lg font-semibold text-gray-800 mb-4"
    >
      Emissions by Scope
    </h2>

    <!-- Loading skeleton: circle + 3 legend rows -->
    <div
      v-if="isLoading"
      class="flex flex-col items-center gap-6"
    >
      <div class="w-48 h-48 rounded-full bg-gray-200 animate-pulse" />
      <div class="w-full flex flex-col gap-3">
        <SkeletonLoader
          v-for="i in 3"
          :key="i"
          width="100%"
          height="1.25rem"
          rounded="rounded"
        />
      </div>
    </div>

    <!-- Error state -->
    <ErrorState
      v-else-if="isError"
      message="Could not load scope data"
      :retry-fn="refetch"
    />

    <!-- Empty state -->
    <EmptyState v-else-if="scopes && scopes.length === 0" />

    <!-- Chart + custom legend -->
    <div v-else-if="scopes">
      <div class="h-64">
        <ScopeDonutChart
          :data="scopes"
          :active-scope="activeScope"
          @scope-selected="(scope) => emit('scopeSelected', scope)"
        />
      </div>

      <!-- Clickable legend — each row toggles the scope filter -->
      <ul
        class="mt-4"
        aria-label="Scope emissions legend"
      >
        <li
          v-for="scope in scopes"
          :key="scope.scope"
          class="border-b border-gray-100 last:border-b-0"
        >
          <button
            type="button"
            :aria-pressed="activeScope === scope.scope"
            class="w-full flex items-center justify-between py-2.5 px-2 rounded transition-colors hover:bg-gray-50 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
            :class="{
              'bg-accent-light/40': activeScope === scope.scope,
              'opacity-50': activeScope !== null && activeScope !== scope.scope,
            }"
            @click="emit('scopeSelected', scope.scope)"
          >
            <div class="flex items-center gap-3">
              <span
                class="w-3 h-3 rounded-full shrink-0"
                :style="{ backgroundColor: scope.color }"
                aria-hidden="true"
              />
              <span class="text-sm text-gray-700">{{ scope.label }}</span>
            </div>

            <div class="flex items-center gap-3">
              <span class="text-sm font-semibold text-gray-900 tabular-nums">
                {{ formatCO2(scope.emissions) }}
              </span>
              <span class="text-xs text-gray-400 tabular-nums w-12 text-right">
                {{ formatPercentage(scope.percentage) }}
              </span>
            </div>
          </button>
        </li>
      </ul>
    </div>
  </BaseCard>
</template>
