<script setup lang="ts">
import { AlertTriangle as ErrorIcon } from "lucide-vue-next";

withDefaults(defineProps<{
  message?: string
  retryFn?: () => void;
}>(), {
  message: "Failed to load data",
  retryFn: undefined // ESLint requires a default value
});
</script>

<template>
  <div
    role="alert"
    class="flex flex-col items-center py-8 text-center"
  >
    <div class="w-12 h-12 rounded-full bg-red-50 flex items-center justify-center text-red-500">
      <ErrorIcon
        class="w-5 h-5"
        aria-hidden="true"
      />
    </div>
    <p class="text-sm text-gray-600 mt-3">
      {{ message }}
    </p>
    <button
      v-if="retryFn"
      type="button"
      class="mt-4 px-4 py-2 text-sm font-medium text-accent bg-accent-light rounded-lg hover:opacity-80 transition-opacity focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-accent focus-visible:ring-offset-2"
      @click="retryFn"
    >
      Try again
    </button>
  </div>
</template>
