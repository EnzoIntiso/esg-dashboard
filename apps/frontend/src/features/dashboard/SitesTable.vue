<!-- Section card containing the company site breakdown table. -->
<script setup lang="ts">
import BaseCard from "@/components/ui/BaseCard.vue";
import ErrorState from "@/components/ui/ErrorState.vue";
import EmptyState from "@/components/ui/EmptyState.vue";
import SkeletonLoader from "@/components/ui/SkeletonLoader.vue";
import type { SiteInfo } from "@/domain/emissions/models/site.model";
import { formatCO2, formatIntensityPerEmployee } from "@/utils/formatters";

defineProps<{
  sites: SiteInfo[] | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}>();
</script>

<template>
  <BaseCard label-id="sites-heading">
    <h2
      id="sites-heading"
      class="text-lg font-semibold text-gray-800 mb-4"
    >
      Site Breakdown
    </h2>

    <!-- Loading skeleton: 4 row-shaped blocks -->
    <div
      v-if="isLoading"
      class="flex flex-col gap-3"
    >
      <SkeletonLoader
        v-for="i in 4"
        :key="i"
        width="100%"
        height="2.5rem"
        rounded="rounded-lg"
      />
    </div>

    <!-- Error state -->
    <ErrorState
      v-else-if="isError"
      message="Could not load site data"
      :retry-fn="refetch"
    />

    <!-- Empty state -->
    <EmptyState v-else-if="sites && sites.length === 0" />

    <!-- Data table -->
    <div
      v-else-if="sites"
      class="overflow-x-auto"
    >
      <table class="w-full">
        <caption class="sr-only">
          CO₂ emissions and headcount by company site
        </caption>

        <thead>
          <tr>
            <th
              scope="col"
              class="text-xs font-medium uppercase tracking-wider text-gray-500 text-left pb-3 border-b border-border pr-4"
            >
              Site
            </th>
            <th
              scope="col"
              class="text-xs font-medium uppercase tracking-wider text-gray-500 text-left pb-3 border-b border-border pr-4"
            >
              Country
            </th>
            <th
              scope="col"
              class="text-xs font-medium uppercase tracking-wider text-gray-500 text-right pb-3 border-b border-border pr-4"
            >
              Employees
            </th>
            <th
              scope="col"
              class="text-xs font-medium uppercase tracking-wider text-gray-500 text-right pb-3 border-b border-border pr-4"
            >
              Emissions (tCO₂e)
            </th>
            <th
              scope="col"
              class="text-xs font-medium uppercase tracking-wider text-gray-500 text-right pb-3 border-b border-border"
            >
              Intensity (tCO₂e/emp)
            </th>
          </tr>
        </thead>

        <tbody>
          <tr
            v-for="site in sites"
            :key="site.id"
            class="border-b border-gray-50 last:border-b-0 hover:bg-gray-50/50 transition-colors"
          >
            <td class="py-3.5 pr-4">
              <span class="text-sm font-medium text-gray-900">
                {{ site.countryFlag }} {{ site.name }}
              </span>
            </td>
            <td class="py-3.5 pr-4 text-sm text-gray-600">
              {{ site.country }}
            </td>
            <td class="py-3.5 pr-4 text-sm text-gray-700 text-right tabular-nums">
              {{ formatCO2(site.employees) }}
            </td>
            <td class="py-3.5 pr-4 text-sm font-semibold text-gray-900 text-right tabular-nums">
              {{ formatCO2(site.emissions) }}
            </td>
            <td class="py-3.5 text-sm text-gray-600 text-right tabular-nums">
              {{ formatIntensityPerEmployee(site.intensityPerEmployee) }}
            </td>
          </tr>
        </tbody>
      </table>
    </div>
  </BaseCard>
</template>
