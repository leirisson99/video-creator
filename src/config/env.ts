import { z } from 'zod';

const required = z.string({ error: 'não definida' }).min(1, 'não definida');

const envSchema = z.object({
  OPENROUTER_API_KEY: required,
  OPENROUTER_MODEL_STT: required,
  OPENROUTER_MODEL_DIRECTOR: required,
  OPENROUTER_MODEL_COMPOSER: required,
  OPENROUTER_MODEL_REVIEWER: required,
  MAX_COST_PER_JOB_USD: z.coerce.number().positive('deve ser maior que zero').default(1),
  STORAGE_DIR: z.string().default('./storage'),
});

export type Env = z.infer<typeof envSchema>;

/** Valida o ambiente. Valor vazio, como no .env.example, conta como ausente. */
export function loadEnv(source: Record<string, string | undefined>): Env {
  const filled = Object.fromEntries(Object.entries(source).filter(([, value]) => value !== ''));
  const result = envSchema.safeParse(filled);
  if (result.success) return result.data;

  const problems = result.error.issues.map((issue) => `${issue.path.join('.')}: ${issue.message}`);
  throw new Error(`Configuração inválida no .env:\n${problems.join('\n')}`);
}
