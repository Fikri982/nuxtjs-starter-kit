# Contributing

Terima kasih sudah berkontribusi pada **Nuxt Starter Kit**.

## Prinsip

- **Tetap minimal**: tambahkan hanya hal yang umum dipakai lintas project.
- **Tanpa secret/aset internal**: jangan commit `.env` atau kredensial.
- **Konsisten**: gunakan Bun dan Biome (jangan menambahkan ESLint/Prettier).

## Alur Kerja

1. Buat branch dari `main`:

   ```bash
   git checkout -b feat/nama-fitur
   ```

2. Install dan jalankan lokal:

   ```bash
   bun install
   bun run dev
   ```

3. Sebelum Pull Request, pastikan lolos:

   ```bash
   bun run lint
   bun run typecheck
   bun run build
   ```

4. Jika mengubah UI atau token, cek `/sandbox` di mode terang/gelap dan layar ponsel/desktop.

## Commit Format

Gunakan Conventional Commits (`feat:`, `fix:`, `docs:`, `chore:`, `refactor:`, `ci:`).
