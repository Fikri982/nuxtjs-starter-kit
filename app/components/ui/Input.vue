<script setup lang="ts">
import { cn } from "~/utils/cn";

const model = defineModel<string>();

const props = defineProps<{
  class?: string;
}>();
</script>

<template>
  <input
    v-model="model"
    :class="cn(
      'h-9 w-full min-w-0 rounded-md border border-input bg-transparent px-3 py-1 text-sm shadow-xs outline-none transition-[color,box-shadow] placeholder:text-muted-foreground focus-visible:border-ring focus-visible:ring-[3px] focus-visible:ring-ring/50 disabled:pointer-events-none disabled:cursor-not-allowed disabled:opacity-50 aria-invalid:border-destructive aria-invalid:ring-destructive/20 dark:bg-input/30 dark:aria-invalid:ring-destructive/40',
      props.class,
    )"
  >
</template>
