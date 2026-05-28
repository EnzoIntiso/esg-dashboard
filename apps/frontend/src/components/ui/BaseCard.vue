<!-- 
  BaseCard — Reusable card wrapper. Renders as a <section> for accessibility.

  Centralises the card styling (border, padding, shadow) used by every
  feature section. Currently a thin abstraction, but provides:
  - A single point to change card visuals across the app
  - A semantic <section> landmark with optional aria-labelledby
  - A natural extension point for variants (density, elevation, etc.)
-->
<script setup lang="ts">
defineProps<{
  labelId?: string
}>();
</script>

<template>
  <section
    :aria-labelledby="labelId"
    class="rounded-xl border border-border bg-card p-6 shadow-sm"
  >
    <slot />
  </section>
</template>
