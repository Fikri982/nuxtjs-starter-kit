# Setup Guide

Catatan singkat arsitektur **Nuxt Starter Kit** dan kapan perlu menambah paket opsional.

## Kenapa dibuat minimal?

Nuxt 4 sudah menyediakan banyak hal bawaan (`$fetch`, `useFetch`, `useHead`, auto-import, `runtimeConfig.public`). Repo ini sengaja hanya memasang fondasi universal agar ringan dan tidak double maintenance dengan repo Next.js starter.

## Yang sudah terpasang

- **Core**: Nuxt 4, Vue 3, TypeScript (`^5`, dipin agar kompatibel dengan `vue-tsc`), Bun.
- **Styling & Theme**: Tailwind CSS v4 (`@tailwindcss/vite`), `tw-animate-css`, `@nuxtjs/color-mode`, token warna di `app/assets/css/tokens.css`.
- **Utils & API**: `cn()`, `site.ts`, `env.ts` (validasi Zod v4 `protocol: /^https?$/`), `useApi()` (`$fetch.create`), `GET /api/health`.
- **Security**: header keamanan dasar di `nuxt.config.ts` (`routeRules`) & `permissions: contents: read` di `.github/workflows/ci.yml`.
- **Quality gate**: Biome (dengan override `.vue`), `.vscode/`, Husky + lint-staged + commitlint, GitHub Actions CI (`lint`, `typecheck`, `build`).

> Catatan: jalankan `git init -b main` lalu `bun run prepare` agar Husky hooks aktif.

## Kapan menambah paket opsional?

Tambahkan hanya saat sudah benar-benar dibutuhkan di project nyata:

| Paket                                | Tambah saat...                                                                     |
| ------------------------------------ | ---------------------------------------------------------------------------------- |
| `shadcn-vue`                         | Butuh dialog, dropdown, select, sheet, atau table yang aksesibel.                  |
| `vee-validate` + `@vee-validate/zod` | Form mulai banyak/kompleks (wizard, field dinamis, touched/dirty).                 |
| `@tanstack/vue-table`                | Bikin dashboard/admin dengan tabel sorting, search, dan pagination server-side.    |
| `@tanstack/vue-query`                | Banyak fetch/mutasi client-side yang butuh cache & invalidasi.                     |
| `@nuxtjs/seo`                        | Project publik yang fokus ke SEO (`sitemap.xml`, `robots.txt`, OpenGraph dinamis). |

## Env dev vs prod

Nuxt otomatis menimpa `runtimeConfig.public.siteUrl` dan `apiUrl` dari env `NUXT_PUBLIC_SITE_URL` dan `NUXT_PUBLIC_API_URL` saat **runtime** sehingga tidak perlu `process.env` di `nuxt.config.ts` dan tidak perlu rebuild image Docker saat ganti API URL.
