#!/usr/bin/env bash
# Ao encerrar, roda typecheck e testes se houver código alterado.
input=$(cat)
# Já bloqueou uma vez neste turno: deixa encerrar para não entrar em laço.
case "$input" in *'"stop_hook_active":true'*) exit 0 ;; esac

cd "${CLAUDE_PROJECT_DIR:-.}" || exit 0
[ -f package.json ] && [ -d node_modules ] || exit 0

git status --porcelain --untracked-files=all \
  | grep -qE '\.(ts|tsx|js|mjs|cjs)$|package\.json$|tsconfig.*\.json$' || exit 0

for script in typecheck test; do
  if ! output=$(pnpm run --if-present "$script" 2>&1); then
    printf 'pnpm %s falhou. Corrija antes de encerrar, ou explique a falha ao usuário.\n%s\n' \
      "$script" "$(printf '%s' "$output" | tail -n 60)" >&2
    exit 2
  fi
done
exit 0
