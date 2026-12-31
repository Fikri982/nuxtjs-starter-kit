<script setup lang="ts">
import { siteConfig } from "~/utils/site";
</script>

<template>
  <footer class="border-t bg-background">
    <div class="mx-auto flex max-w-6xl flex-col items-center justify-between gap-2 px-4 py-6 text-sm text-muted-foreground sm:flex-row sm:px-6">
      <p>Built with Nuxt 4, Tailwind CSS v4, Zod, and Biome.</p>
      <div class="flex items-center gap-4">
        <NuxtLink to="/sandbox" class="transition-colors hover:text-foreground">
          Sandbox
        </NuxtLink>
        <a
          :href="siteConfig.links.nuxtDocs"
          target="_blank"
          rel="noopener noreferrer"
          class="transition-colors hover:text-foreground"
        >
          Nuxt Docs
        </a>
      </div>
    </div>
  </footer>
</template>
