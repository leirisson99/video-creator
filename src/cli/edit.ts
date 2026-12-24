import { loadEnv } from '@/config/env';

try {
  loadEnv(process.env);
  console.log('Configuração válida. O pipeline de edição ainda não foi implementado.');
} catch (error) {
  console.error(error instanceof Error ? error.message : error);
  process.exitCode = 1;
}
