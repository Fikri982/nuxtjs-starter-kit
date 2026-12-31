<script setup lang="ts">
import { cn } from "~/utils/cn";

const props = defineProps<{
  class?: string;
}>();
</script>

<template>
  <div :class="cn('flex flex-col gap-4 rounded-xl border bg-card p-6 text-card-foreground shadow-sm', props.class)">
    <slot />
  </div>
</template>
