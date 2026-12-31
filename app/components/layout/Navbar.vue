<script setup lang="ts">
import { siteConfig } from "~/utils/site";
</script>

<template>
  <header class="sticky top-0 z-40 w-full border-b bg-background/95 backdrop-blur supports-[backdrop-filter]:bg-background/60">
    <div class="mx-auto flex h-14 max-w-6xl items-center justify-between px-4 sm:px-6">
      <div class="flex items-center gap-6">
        <NuxtLink to="/" class="text-sm font-semibold tracking-tight text-foreground">
          {{ siteConfig.shortName }}
        </NuxtLink>
        <nav class="flex items-center gap-1">
          <NuxtLink to="/" class="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
            Home
          </NuxtLink>
          <NuxtLink to="/sandbox" class="rounded-md px-3 py-1.5 text-sm font-medium text-muted-foreground transition-colors hover:bg-accent hover:text-accent-foreground">
            Sandbox
          </NuxtLink>
        </nav>
      </div>

      <LayoutThemeToggle />
    </div>
  </header>
</template>
