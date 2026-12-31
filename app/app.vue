<script setup lang="ts">
import { siteConfig } from "~/utils/site";

useHead({
  titleTemplate: (title) =>
    title ? `${title} | ${siteConfig.name}` : siteConfig.name,
  meta: [{ name: "description", content: siteConfig.description }],
});
</script>

<template>
  <NuxtLoadingIndicator />
  <NuxtLayout>
    <NuxtPage />
  </NuxtLayout>
</template>
