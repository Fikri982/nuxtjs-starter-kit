# Nuxt Starter Kit

Fondasi siap pakai untuk memulai project web baru dengan **Nuxt 4**, **Vue 3**, **TypeScript**, **Tailwind CSS v4**, **dark mode**, **Zod v4**, dan **Biome**. Project dikelola dengan **Bun**.

## Mulai Cepat

1. Klik **Use this template** di GitHub, lalu clone repo baru hasil template tersebut:

   ```bash
   git clone https://github.com/<USERNAME>/<NAMA-REPO-BARU>.git
   cd <NAMA-REPO-BARU>
   ```

2. Install dependensi dan jalankan dev server:

   ```bash
   bun install
   bun run dev
   ```

3. Buka [http://localhost:3000](http://localhost:3000) dan cek [http://localhost:3000/sandbox](http://localhost:3000/sandbox).

## Script yang Tersedia

| Command               | Fungsi                                         |
| --------------------- | ---------------------------------------------- |
| `bun run dev`         | Menjalankan dev server Nuxt                    |
| `bun run build`       | Build production                               |
| `bun run preview`     | Preview hasil build                            |
| `bun run lint`        | Menjalankan Biome check                        |
| `bun run check:write` | Memperbaiki issue Biome otomatis               |
| `bun run format`      | Memformat kode dengan Biome                    |
| `bun run typecheck`   | Menjalankan `nuxt prepare && vue-tsc --noEmit` |

## Struktur Utama

```text
.github/workflows/ci.yml   # GitHub Actions CI (lint, typecheck, build)
.vscode/                   # Rekomendasi Volar, Biome, Tailwind CSS
.env.example               # Template environment variable
app/
  assets/css/
    tokens.css             # Token warna & radius (light & dark)
    globals.css            # Import Tailwind v4, tw-animate-css, tokens
  components/
    layout/                # Navbar, Footer, ThemeToggle
    ui/                    # Button, Input, Card
  composables/
    useApi.ts              # Wrapper $fetch dengan baseURL runtimeConfig
  layouts/default.vue      # Layout default
  pages/
    index.vue              # Halaman utama
    sandbox.vue            # Preview token, tombol, dan form Zod
  utils/
    cn.ts                  # Helper class merging
    env.ts                 # Validasi env public (Zod v4)
    site.ts                # Nama, deskripsi, dan link situs
  app.vue                  # Root app + head metadata
  error.vue                # Halaman error / 404
server/api/health.get.ts   # Healthcheck endpoint (GET /api/health)
```

## Dokumentasi

- [Setup Guide](docs/setup-guide.md) — ringkasan arsitektur, keputusan minimal, dan kapan menambah paket opsional.

## Tambahan Opsional

- **Komponen UI lengkap**: `bunx shadcn-vue@latest init`
- **Form library**: `bun add vee-validate @vee-validate/zod`
- **Data table / query**: `bun add @tanstack/vue-table @tanstack/vue-query`
- **SEO otomatis (`robots` / `sitemap`)**: `bun add -d @nuxtjs/seo`
