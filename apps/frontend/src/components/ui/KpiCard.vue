<script setup lang="ts">
import type { Component } from "vue";
import BaseCard from "@/components/ui/BaseCard.vue";
import ErrorState from "@/components/ui/ErrorState.vue";
import SkeletonLoader from "@/components/ui/SkeletonLoader.vue";

defineProps<{
  label: string;
  value: string;
  unit: string;
  icon: Component;
  iconBg: string;
  iconColor: string;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
}>();
</script>

<template>
  <BaseCard class="transition-shadow duration-200 hover:shadow-md">
    <!-- Skeleton loading state -->
    <div
      v-if="isLoading"
      class="flex flex-col gap-3"
    >
      <SkeletonLoader
        width="60%"
        height="0.875rem"
        rounded="rounded"
      />
      <SkeletonLoader
        width="100%"
        height="2.25rem"
        rounded="rounded-lg"
      />
      <SkeletonLoader
        width="40%"
        height="0.75rem"
        rounded="rounded"
      />
    </div>

    <!-- Error state -->
    <ErrorState
      v-else-if="isError"
      message="Could not load KPI data"
      :retry-fn="refetch"
    />

    <!-- Loaded state -->
    <div v-else>
      <div class="flex items-start justify-between">
        <p class="text-sm font-medium text-gray-500">
          {{ label }}
        </p>
        <div
          class="w-10 h-10 rounded-lg flex items-center justify-center"
          :class="[iconBg, iconColor]"
          :aria-label="label + ' icon'"
        >
          <component
            :is="icon"
            class="w-5 h-5"
          />
        </div>
      </div>

      <p class="text-3xl font-bold tracking-tight text-gray-900 tabular-nums mt-3">
        {{ value }}<span class="text-base font-normal text-gray-400 ml-1.5">{{ unit }}</span>
      </p>
    </div>
  </BaseCard>
</template>
