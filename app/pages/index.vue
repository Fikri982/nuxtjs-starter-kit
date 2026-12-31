<script setup lang="ts">
import { ArrowRight } from "lucide-vue-next";

const highlights = [
  {
    title: "Tailwind CSS v4 + Tokens",
    description:
      "Tema light & dark terpusat di app/assets/css/tokens.css dengan @nuxtjs/color-mode.",
  },
  {
    title: "Auto-imports & $fetch",
    description:
      "Composables, komponen, dan useApi() ($fetch) siap pakai tanpa boilerplate.",
  },
  {
    title: "Biome + TypeScript + Zod",
    description:
      "Lint, format, organize imports, dan typecheck (vue-tsc) cepat dengan Bun.",
  },
];
</script>

<template>
  <div class="mx-auto flex w-full max-w-6xl flex-col gap-12 px-4 py-16 sm:px-6 sm:py-24">
    <section class="flex max-w-2xl flex-col gap-6">
      <span class="w-fit rounded-full border bg-muted px-3 py-1 font-mono text-xs text-muted-foreground">
        Nuxt 4 · Vue 3 · Bun
      </span>
      <h1 class="text-4xl font-semibold tracking-tight sm:text-5xl">
        Fondasi bersih untuk memulai project Nuxt baru.
      </h1>
      <p class="text-base leading-relaxed text-muted-foreground sm:text-lg">
        Mulai dalam hitungan menit dengan design system dasar, dark mode,
        layout responsif, dan konfigurasi Biome tanpa over-engineering.
      </p>
      <div class="flex flex-wrap items-center gap-3">
        <NuxtLink to="/sandbox">
          <UiButton size="lg">
            Buka Sandbox
            <ArrowRight class="size-4" />
          </UiButton>
        </NuxtLink>
        <a href="https://nuxt.com/docs" target="_blank" rel="noopener noreferrer">
          <UiButton variant="outline" size="lg">
            Dokumentasi Nuxt
          </UiButton>
        </a>
      </div>
    </section>

    <section class="grid gap-4 sm:grid-cols-3">
      <UiCard v-for="item in highlights" :key="item.title">
        <h2 class="text-base font-semibold leading-none">{{ item.title }}</h2>
        <p class="text-sm text-muted-foreground">{{ item.description }}</p>
      </UiCard>
    </section>
  </div>
</template>
