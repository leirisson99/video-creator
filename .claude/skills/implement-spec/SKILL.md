---
name: implement-spec
description: Implementa uma spec de docs/specs/ com TDD, clean code e SRP. Use quando o usuário pedir para implementar, continuar ou executar uma spec.
---

# Implementar uma spec

Argumento: número da spec (ex.: `03`).

1. Leia `CLAUDE.md`, `docs/specs/00-overview.md` e a spec. Confira se as dependências dela estão concluídas; se não, avise e pare.
2. Liste os itens "(a confirmar)" que afetam a spec e os conflitos encontrados.
3. Apresente o plano em linguagem simples: arquivos, pacotes afetados, dependências novas (e por quê) e a ordem dos testes. **Espere aprovação explícita.**
4. Para cada critério de aceite, use a skill `tdd`: escreva o teste, rode e veja falhar pelo motivo certo, implemente o mínimo, rode de novo e refatore.
5. Testes não chamam a API: use fixtures.
6. Ao final, rode `pnpm typecheck`, `pnpm lint` e `pnpm test`. Se a spec mexe em prompt, checagem ou pipeline, renderize um vídeo curto quando o pipeline já permitir.
7. Marque `[x]` apenas nos critérios com teste passando. Explique os que ficaram abertos.
8. Não faça commit sem pedido.

Se a spec estiver errada ou incompleta, proponha a correção antes de desviar dela.
