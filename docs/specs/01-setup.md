# 01. Base do projeto

## Objetivo
Criar o esqueleto do projeto para que a primeira regra possa nascer de um teste.

## Escopo
- Um único app Next.js (front e back), pnpm, Node.js 22.19+, TypeScript `strict`.
- Vitest, ESLint e Prettier.
- Scripts: `dev`, `build`, `start`, `edit`, `test`, `typecheck`, `lint`.
- Página inicial, `GET /api/health` e CLI que valida o `.env`.
- `.env.example`, `.gitignore`, `styles/corretor.md`.

## Regras
- `src/core` não importa outros módulos nem acessa rede, disco ou processo (garantido pelo ESLint).
- `.env` é validado com Zod; variável ausente gera erro que cita o nome dela.
- Banco, fila, Docker Compose e referência ficam para as etapas que os usam.
- `preview` entra quando houver composição para abrir.
- Cada dependência nova precisa de justificativa.

## Critérios de aceite
- [x] `pnpm typecheck`, `pnpm lint` e `pnpm test` rodam sem erro.
- [x] Configuração sem `OPENROUTER_API_KEY` falha citando a variável.
- [x] `git status` não mostra arquivos de `storage/` nem `.env`.
- [x] `pnpm run edit` executa o script do projeto (`pnpm edit` não funciona no pnpm 12).
