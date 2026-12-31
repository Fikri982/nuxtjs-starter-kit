<script setup lang="ts">
import type { NuxtError } from "#app";

defineProps<{ error: NuxtError }>();

function handleClear() {
  clearError({ redirect: "/" });
}
</script>

<template>
  <div class="mx-auto flex min-h-screen max-w-md flex-col items-center justify-center gap-4 px-4 text-center">
    <p class="font-mono text-sm font-medium text-muted-foreground">
      {{ error.statusCode || 500 }}
    </p>
    <h1 class="text-2xl font-semibold tracking-tight">
      {{ error.statusCode === 404 ? "Halaman tidak ditemukan" : "Terjadi kesalahan" }}
    </h1>
    <p class="text-sm text-muted-foreground">
      {{ error.statusMessage || "Silakan kembali ke beranda atau coba lagi." }}
    </p>
    <UiButton type="button" @click="handleClear">
      Kembali ke beranda
    </UiButton>
  </div>
</template>
