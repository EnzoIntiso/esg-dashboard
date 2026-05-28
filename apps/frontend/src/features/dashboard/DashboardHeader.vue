<!-- Dashboard page header showing company name, year badge, and data freshness info. -->
<script setup lang="ts">
import { computed } from "vue";
import {
  AlertTriangle as ErrorIcon,
  Users as UsersIcon,
  Banknote as BanknoteIcon,
} from "lucide-vue-next";
import { formatDistanceToNow } from "date-fns";
import SkeletonLoader from "@/components/ui/SkeletonLoader.vue";
import type { OverviewSummary } from "@/domain/emissions/models/overview.model";
import { formatEmployeesNumber, formatPercentage, formatCurrencyEurMillion } from "@/utils/formatters";
import { DATA_QUALITY_GOOD, DATA_QUALITY_MEDIUM } from "@/constants/thresholds";

const props = defineProps<{
  overview: OverviewSummary | undefined;
  isLoading: boolean;
  isError: boolean;
}>();

const companyName = computed(() => {
  if (props.isError) {
    return "Unable to load data";
  }

  if (!props.overview?.companyName) {
    return "No data available";
  }

  return props.overview.companyName;
});

const reportingYear = computed(() => {
  if (props.isError) {
    return "N/A";
  }

  if (!props.overview?.reportingYear) {
    return "No year specified";
  }

  return props.overview.reportingYear;
});

const lastUpdatedText = computed(() => {
  if (props.isError) {
    return "N/A";
  }

  if (!props.overview?.lastUpdated) {
    return "No date specified";
  }

  return formatDistanceToNow(props.overview.lastUpdated, { addSuffix: true });
});

const employeesText = computed(() => {
  if (props.isError) {
    return "N/A";
  }

  if (!props.overview?.employees) {
    return "No data available";
  }

  return formatEmployeesNumber(props.overview.employees);
});

const revenueText = computed(() => {
  if (props.isError) {
    return "N/A";
  }
  
  if (!props.overview?.revenueEurMillion) {
    return "No data available";
  }

  return formatCurrencyEurMillion(props.overview.revenueEurMillion);
});

const dataQualityPercent = computed(() => {
  if (props.isError) {
    return "N/A";
  }

  if (props.overview.dataQualityPercent === null || props.overview.dataQualityPercent === undefined) {
    return "No data specified";
  }

  return  formatPercentage(props.overview.dataQualityPercent);
});

// Color the data quality dot based on score thresholds
const qualityDotClass = computed(() => {
  if (props.isError || props.overview.dataQualityPercent === null || props.overview.dataQualityPercent === undefined) {
    return "bg-gray-300";
  }

  const pct = props.overview.dataQualityPercent;

  if (pct >= DATA_QUALITY_GOOD) {
    return "bg-green-500";
  }

  if (pct >= DATA_QUALITY_MEDIUM) {
    return "bg-amber-500";
  }

  return "bg-red-500";
});
</script>

<template>
  <header>
    <!-- Skeleton while loading -->
    <div
      v-if="isLoading"
      class="flex flex-col gap-2 sm:flex-row sm:items-center sm:justify-between"
    >
      <div class="flex flex-col gap-2">
        <SkeletonLoader
          width="280px"
          height="2rem"
          rounded="rounded-lg"
        />
        <SkeletonLoader
          width="180px"
          height="1rem"
          rounded="rounded"
        />
        <SkeletonLoader
          width="220px"
          height="0.875rem"
          rounded="rounded"
        />
      </div>
      <div class="flex flex-col gap-2 items-end">
        <SkeletonLoader
          width="140px"
          height="1rem"
          rounded="rounded"
        />
        <SkeletonLoader
          width="100px"
          height="1.5rem"
          rounded="rounded-full"
        />
      </div>
    </div>

    <!-- Loaded state -->
    <div
      v-else
      class="flex flex-col gap-3 sm:flex-row sm:items-start sm:justify-between"
    >
      <div>
        <div class="flex items-center gap-3">
          <h1 class="text-2xl font-bold tracking-tight text-gray-900">
            {{ companyName }}
          </h1>
          <ErrorIcon
            v-if="isError"
            class="text-red-500"
            aria-hidden="true"
          />
          <span
            v-else
            class="text-xs font-medium px-2.5 py-1 rounded-full bg-accent-light text-accent"
          >
            {{ reportingYear }}
          </span>
        </div>
        <p class="text-sm text-gray-500 mt-0.5">
          CO₂ Emissions Dashboard
        </p>

        <!-- Company context metadata -->
        <dl
          v-if="!isError"
          class="flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-gray-500 mt-2"
        >
          <div class="flex items-center gap-1.5">
            <UsersIcon
              class="w-3.5 h-3.5 text-gray-400"
              aria-hidden="true"
            />
            <dt class="sr-only">
              Employees
            </dt>
            <dd class="tabular-nums">
              {{ employeesText }}
              <span class="text-gray-400 ml-1">employees</span>
            </dd>
          </div>
          <span
            class="text-gray-300"
            aria-hidden="true"
          >·</span>
          <div class="flex items-center gap-1.5">
            <BanknoteIcon
              class="w-3.5 h-3.5 text-gray-400"
              aria-hidden="true"
            />
            <dt class="sr-only">
              Annual revenue
            </dt>
            <dd class="tabular-nums">
              {{ revenueText }}
              <span class="text-gray-400 ml-1">revenue</span>
            </dd>
          </div>
        </dl>
      </div>

      <div class="flex flex-col items-start gap-1.5 sm:items-end">
        <p class="text-xs text-gray-400">
          Last updated {{ lastUpdatedText }}
        </p>
        <div class="flex items-center gap-1.5">
          <span
            class="w-2 h-2 rounded-full"
            :class="qualityDotClass"
          />
          <span class="text-xs font-medium text-gray-600">
            Data quality: {{ dataQualityPercent }}
          </span>
        </div>
      </div>
    </div>
  </header>
</template>
