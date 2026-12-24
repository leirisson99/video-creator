import { defineConfig, globalIgnores } from 'eslint/config';
import nextTypescript from 'eslint-config-next/typescript';
import nextVitals from 'eslint-config-next/core-web-vitals';

export default defineConfig([
  ...nextVitals,
  ...nextTypescript,
  globalIgnores(['.next/**', 'next-env.d.ts', 'storage/**']),
  {
    // core guarda só regras puras: não conhece os outros módulos nem faz I/O.
    files: ['src/core/**/*.ts'],
    rules: {
      'no-restricted-imports': [
        'error',
        { patterns: ['@/ai/*', '@/video/*', '@/app/*', '@/config/*', 'node:*', '../*'] },
      ],
    },
  },
]);
