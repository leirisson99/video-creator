#!/usr/bin/env bash
# Formata e valida apenas o arquivo que acabou de ser editado.
file=$(node -e 'let s="";process.stdin.on("data",d=>s+=d).on("end",()=>{try{process.stdout.write(JSON.parse(s).tool_input?.file_path??"")}catch{}})')
root="${CLAUDE_PROJECT_DIR:-.}"
cd "$root" || exit 0

case "$file" in
  "$root"/storage/*) exit 0 ;;
  *.ts|*.tsx|*.js|*.mjs|*.cjs) lint=1 ;;
  *.json|*.css) lint=0 ;;
  *) exit 0 ;;
esac

[ -x node_modules/.bin/prettier ] && node_modules/.bin/prettier --write --log-level warn "$file" >&2
if [ "$lint" = 1 ] && [ -x node_modules/.bin/eslint ]; then
  # Código 2 devolve os erros ao agente.
  node_modules/.bin/eslint --fix "$file" >&2 || exit 2
fi
exit 0
