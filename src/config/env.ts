import { z } from 'zod';

const envSchema = z.object({
  VITE_API_BASE_URL: z.string().url().default('http://localhost:3000'),
  VITE_APP_ENV: z.enum(['development', 'production', 'test']).default('development'),
});

const parsed = envSchema.safeParse({
  VITE_API_BASE_URL: import.meta.env.VITE_API_BASE_URL,
  VITE_APP_ENV: import.meta.env.VITE_APP_ENV ?? 'development',
});

if (!parsed.success) {
  throw new Error(
    `Invalid env: ${parsed.error.flatten().fieldErrors?.VITE_API_BASE_URL?.[0] ?? parsed.error.message}`
  );
}

export const env = parsed.data;
