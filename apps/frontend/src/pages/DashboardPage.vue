<script setup lang="ts">
import { reactive, ref, computed } from "vue";
import { Filter as FilterIcon, X as XIcon } from "lucide-vue-next";
import { useOverview } from "@/domain/emissions/composables/useOverview";
import { useScopeBreakdown } from "@/domain/emissions/composables/useScopeBreakdown";
import { useCategoryBreakdown } from "@/domain/emissions/composables/useCategoryBreakdown";
import { useTrend } from "@/domain/emissions/composables/useTrend";
import { useSites } from "@/domain/emissions/composables/useSites";
import DashboardHeader from "@/features/dashboard/DashboardHeader.vue";
import OverviewSection from "@/features/dashboard/OverviewSection.vue";
import TrendSection from "@/features/dashboard/TrendSection.vue";
import ScopeSection from "@/features/dashboard/ScopeSection.vue";
import CategorySection from "@/features/dashboard/CategorySection.vue";
import SitesTable from "@/features/dashboard/SitesTable.vue";

const overviewQuery = reactive(useOverview());
const scopeQuery = reactive(useScopeBreakdown());
const categoryQuery = reactive(useCategoryBreakdown());
const trendQuery = reactive(useTrend());
const sitesQuery = reactive(useSites());

// null = no filter active; 1/2/3 = filtering by that scope
const activeScopeFilter = ref<number | null>(null);

function selectScope(scope: number): void {
  // Toggle: clicking the active scope clears the filter
  activeScopeFilter.value = activeScopeFilter.value === scope ? null : scope;
}

function clearFilter(): void {
  activeScopeFilter.value = null;
}

const activeScopeLabel = computed(() => {
  switch (activeScopeFilter.value) {
    case 1: return "Scope 1 · Direct";
    case 2: return "Scope 2 · Energy";
    case 3: return "Scope 3 · Value Chain";
    default: return "";
  }
});
</script>

<template>
  <div class="min-h-screen bg-surface">
    <main
      class="mx-auto max-w-7xl px-4 py-6 lg:px-8 lg:py-10"
      aria-label="CO₂ Emissions Dashboard"
    >
      <div class="space-y-6">
        <!-- Header -->
        <DashboardHeader
          :overview="overviewQuery.data"
          :is-loading="overviewQuery.isLoading"
          :is-error="overviewQuery.isError"
        />

        <!-- Overview KPI Cards -->
        <OverviewSection
          :overview="overviewQuery.data"
          :is-loading="overviewQuery.isLoading"
          :is-error="overviewQuery.isError"
          :refetch="overviewQuery.refetch"
        />

        <!-- Filter banner: appears when a scope filter is active -->
        <div
          v-if="activeScopeFilter !== null"
          role="status"
          aria-live="polite"
          class="flex items-center justify-between gap-4 px-4 py-3 rounded-lg bg-accent-light border border-accent/20"
        >
          <div class="flex items-center gap-2 text-sm">
            <FilterIcon
              class="w-4 h-4 text-accent"
              aria-hidden="true"
            />
            <span class="text-gray-700">Filtered by</span>
            <span class="font-semibold text-accent">{{ activeScopeLabel }}</span>
            <span class="text-xs text-gray-500">— All charts show only this scope's contribution</span>
          </div>
          <button
            type="button"
            class="flex items-center gap-1 text-xs font-medium text-accent hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2 rounded px-2 py-1"
            @click="clearFilter"
          >
            <XIcon
              class="w-3.5 h-3.5"
              aria-hidden="true"
            />
            Clear filter
          </button>
        </div>

        <!-- Emission Trend Line Chart (full width) -->
        <TrendSection
          :trend="trendQuery.data"
          :is-loading="trendQuery.isLoading"
          :is-error="trendQuery.isError"
          :refetch="trendQuery.refetch"
          :active-scope="activeScopeFilter"
          @scope-selected="selectScope"
        />

        <!-- Scope Donut + Category Bar -->
        <div class="grid grid-cols-1 gap-6 lg:grid-cols-2">
          <ScopeSection
            :scopes="scopeQuery.data"
            :is-loading="scopeQuery.isLoading"
            :is-error="scopeQuery.isError"
            :refetch="scopeQuery.refetch"
            :active-scope="activeScopeFilter"
            @scope-selected="selectScope"
          />
          <CategorySection
            :categories="categoryQuery.data"
            :is-loading="categoryQuery.isLoading"
            :is-error="categoryQuery.isError"
            :refetch="categoryQuery.refetch"
            :active-scope="activeScopeFilter"
            @scope-selected="selectScope"
          />
        </div>

        <!-- Sites Table -->
        <SitesTable
          :sites="sitesQuery.data"
          :is-loading="sitesQuery.isLoading"
          :is-error="sitesQuery.isError"
          :refetch="sitesQuery.refetch"
        />
      </div>
    </main>

    <!-- Footer -->
    <footer class="border-t border-border bg-card mt-8">
      <div class="mx-auto max-w-7xl px-4 py-6 lg:px-8">
        <p class="text-center text-xs text-gray-400">
          Copyright &copy; 2026 Enzo Intiso
        </p>
      </div>
    </footer>
  </div>
</template>
