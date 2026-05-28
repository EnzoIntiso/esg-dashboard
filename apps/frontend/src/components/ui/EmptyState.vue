<script setup lang="ts">
import { SearchX as NoDataIcon } from "lucide-vue-next";

withDefaults(defineProps<{
  message?: string;
}>(), {
  message: "No data available",
});
</script>

<template>
  <div class="flex flex-col items-center justify-center py-8 text-center">
    <div class="w-12 h-12 rounded-full bg-gray-100 flex items-center justify-center text-gray-400">
      <NoDataIcon class="w-5 h-5" />
    </div>
    <p class="text-sm text-gray-500 mt-3">
      {{ message }}
    </p>
  </div>
</template>
