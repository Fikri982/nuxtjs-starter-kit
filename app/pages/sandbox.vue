<script setup lang="ts">
import { z } from "zod";

useHead({ title: "Sandbox" });

const colorTokens = [
  { name: "background", swatch: "bg-background border" },
  { name: "foreground", swatch: "bg-foreground" },
  { name: "card", swatch: "bg-card border" },
  { name: "primary", swatch: "bg-primary" },
  { name: "secondary", swatch: "bg-secondary border" },
  { name: "muted", swatch: "bg-muted border" },
  { name: "accent", swatch: "bg-accent border" },
  { name: "destructive", swatch: "bg-destructive" },
  { name: "border", swatch: "bg-border" },
];

const formSchema = z.object({
  name: z.string().min(2, "Nama minimal 2 karakter."),
  email: z.email("Format email tidak valid."),
});

const name = ref("");
const email = ref("");
const errors = ref<{ name?: string; email?: string }>({});
const submitted = ref("");

function onSubmit() {
  submitted.value = "";
  const result = formSchema.safeParse({ name: name.value, email: email.value });
  if (!result.success) {
    const fieldErrors = z.flattenError(result.error).fieldErrors;
    errors.value = {
      name: fieldErrors.name?.[0],
      email: fieldErrors.email?.[0],
    };
    return;
  }
  errors.value = {};
  submitted.value = `Terkirim: ${result.data.name} (${result.data.email})`;
  name.value = "";
  email.value = "";
}
</script>

<template>
  <div class="mx-auto flex w-full max-w-4xl flex-col gap-12 px-4 py-10 sm:px-6">
    <header class="flex flex-col gap-2 border-b pb-6">
      <span class="font-mono text-xs uppercase tracking-widest text-muted-foreground">
        Component Showcase
      </span>
      <h1 class="text-3xl font-semibold tracking-tight">Sandbox</h1>
      <p class="text-sm text-muted-foreground">
        Gunakan toggle tema di navbar untuk memeriksa tampilan token dan komponen di mode terang dan gelap.
      </p>
    </header>

    <section class="space-y-4">
      <h2 class="text-xl font-semibold tracking-tight">Color Tokens</h2>
      <div class="grid grid-cols-2 gap-3 sm:grid-cols-3">
        <div
          v-for="token in colorTokens"
          :key="token.name"
          class="flex items-center gap-3 rounded-lg border p-3"
        >
          <div :class="['size-8 shrink-0 rounded-md', token.swatch]" />
          <span class="truncate font-mono text-xs">{{ token.name }}</span>
        </div>
      </div>
    </section>

    <section class="space-y-4">
      <h2 class="text-xl font-semibold tracking-tight">Buttons</h2>
      <div class="flex flex-wrap items-center gap-3 rounded-lg border p-6">
        <UiButton>Default</UiButton>
        <UiButton variant="secondary">Secondary</UiButton>
        <UiButton variant="outline">Outline</UiButton>
        <UiButton variant="ghost">Ghost</UiButton>
        <UiButton variant="link">Link</UiButton>
        <UiButton variant="destructive">Destructive</UiButton>
        <UiButton disabled>Disabled</UiButton>
      </div>
    </section>

    <section class="space-y-4">
      <h2 class="text-xl font-semibold tracking-tight">Form (Zod Validation)</h2>
      <form
        novalidate
        class="grid gap-4 rounded-lg border p-6 sm:grid-cols-2"
        @submit.prevent="onSubmit"
      >
        <div class="space-y-1.5">
          <label for="sandbox-name" class="text-sm font-medium">Nama</label>
          <UiInput
            id="sandbox-name"
            v-model="name"
            placeholder="Budi Santoso"
            :aria-invalid="Boolean(errors.name)"
          />
          <p v-if="errors.name" class="text-xs text-destructive">{{ errors.name }}</p>
        </div>

        <div class="space-y-1.5">
          <label for="sandbox-email" class="text-sm font-medium">Email</label>
          <UiInput
            id="sandbox-email"
            v-model="email"
            type="email"
            placeholder="budi@domain.com"
            :aria-invalid="Boolean(errors.email)"
          />
          <p v-if="errors.email" class="text-xs text-destructive">{{ errors.email }}</p>
        </div>

        <div class="flex items-center gap-3 sm:col-span-2">
          <UiButton type="submit">Kirim</UiButton>
          <span v-if="submitted" class="text-sm text-muted-foreground">{{ submitted }}</span>
        </div>
      </form>
    </section>
  </div>
</template>
