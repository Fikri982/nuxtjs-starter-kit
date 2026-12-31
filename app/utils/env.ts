import { z } from "zod";

const envSchema = z.object({
  NUXT_PUBLIC_SITE_URL: z
    .url({ protocol: /^https?$/ })
    .default("http://localhost:3000"),
  NUXT_PUBLIC_API_URL: z
    .url({ protocol: /^https?$/ })
    .default("http://localhost:8080/api"),
});

export function parsePublicEnv(input: { siteUrl?: string; apiUrl?: string }) {
  return envSchema.parse({
    NUXT_PUBLIC_SITE_URL: input.siteUrl || undefined,
    NUXT_PUBLIC_API_URL: input.apiUrl || undefined,
  });
}
