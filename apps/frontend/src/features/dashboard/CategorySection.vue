<script setup lang="ts">
import { ref, computed } from "vue";
import BaseCard from "@/components/ui/BaseCard.vue";
import ErrorState from "@/components/ui/ErrorState.vue";
import EmptyState from "@/components/ui/EmptyState.vue";
import CategoryBarChart from "@/components/charts/CategoryBarChart.vue";
import type { CategoryItem } from "@/domain/emissions/models/category.model";

const props = defineProps<{
  categories: CategoryItem[] | undefined;
  isLoading: boolean;
  isError: boolean;
  refetch: () => void;
  activeScope: number | null;
}>();

const emit = defineEmits<{
  scopeSelected: [scope: number];
}>();

const visibleCount = ref<5 | 10 | "all">(5);

/** Top-N slice of all categories (sorted descending by the mapper). */
const displayedCategories = computed((): CategoryItem[] => {
  if (!props.categories) {
    return [];
  }

  if (visibleCount.value === "all") {
    return props.categories;
  }

  return props.categories.slice(0, visibleCount.value);
});

/** True when the active scope filter matches none of the currently displayed categories. */
const isScopeFilterEmpty = computed(() => {
  if (props.activeScope === null) {
    return false;
  }

  return !displayedCategories.value.some((c) => c.scope === props.activeScope);
});

const activeScopeLabel = computed((): string | null => {
  switch (props.activeScope) {
    case 1: return "Scope 1 · Direct";
    case 2: return "Scope 2 · Energy";
    case 3: return "Scope 3 · Value Chain";
    default: return null;
  }
});

/** Count of displayed categories that match the active scope filter. */
const activeScopeCount = computed(() => {
  if (props.activeScope === null) {
    return 0;
  }

  return displayedCategories.value.filter((c) => c.scope === props.activeScope).length;
});
</script>

<template>
  <BaseCard label-id="category-heading">
    <h2
      id="category-heading"
      class="text-lg font-semibold text-gray-800 mb-4"
    >
      Emissions by Category
    </h2>

    <!-- Loading skeleton: 5 bars of decreasing width -->
    <div
      v-if="isLoading"
      class="space-y-3"
    >
      <div
        v-for="(width, i) in ['100%', '80%', '65%', '50%', '35%']"
        :key="i"
        class="h-5 rounded bg-gray-200 animate-pulse"
        :style="{ width }"
      />
    </div>

    <!-- Error state -->
    <ErrorState
      v-else-if="isError"
      message="Could not load category data"
      :retry-fn="refetch"
    />

    <!-- Empty state -->
    <EmptyState v-else-if="categories && categories.length === 0" />

    <!-- Chart -->
    <div v-else-if="categories">
      <!-- Empty state when scope filter matches nothing in the current view -->
      <EmptyState
        v-if="isScopeFilterEmpty"
        message="No categories for this scope"
      />

      <template v-else>
        <!-- Subtitle: active scope context (shown when a scope filter is active) -->
        <p
          v-if="activeScopeLabel"
          class="text-xs text-gray-500 mt-0.5 mb-4"
        >
          Showing {{ activeScopeCount }}
          {{ activeScopeCount === 1 ? "category" : "categories" }}
          for {{ activeScopeLabel }}
        </p>

        <!-- Top-N segmented control — only shown when there are enough categories -->
        <div
          v-if="categories.length > 5"
          class="flex justify-end mb-4"
        >
          <div
            role="group"
            aria-label="Number of categories to display"
            class="inline-flex rounded-lg border border-border overflow-hidden divide-x divide-border"
          >
            <button
              type="button"
              :aria-pressed="visibleCount === 5"
              :class="[
                'px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
                visibleCount === 5
                  ? 'text-accent bg-accent-light'
                  : 'text-gray-500 bg-gray-50 hover:bg-gray-100',
              ]"
              @click="visibleCount = 5"
            >
              Top 5
            </button>
            <button
              v-if="categories.length > 10"
              type="button"
              :aria-pressed="visibleCount === 10"
              :class="[
                'px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
                visibleCount === 10
                  ? 'text-accent bg-accent-light'
                  : 'text-gray-500 bg-gray-50 hover:bg-gray-100',
              ]"
              @click="visibleCount = 10"
            >
              Top 10
            </button>
            <button
              type="button"
              :aria-pressed="visibleCount === 'all'"
              :class="[
                'px-3 py-1.5 text-xs font-medium transition-colors focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2',
                visibleCount === 'all'
                  ? 'text-accent bg-accent-light'
                  : 'text-gray-500 bg-gray-50 hover:bg-gray-100',
              ]"
              @click="visibleCount = 'all'"
            >
              All
            </button>
          </div>
        </div>

        <CategoryBarChart
          :data="displayedCategories"
          :active-scope="activeScope"
          @scope-selected="(scope) => emit('scopeSelected', scope)"
        />
      </template>
    </div>
  </BaseCard>
</template>
