# 00. Visão geral

Specs da **etapa 1**: `pnpm run edit`, o pipeline completo por linha de comando, sem banco, fila ou tela. O [CLAUDE.md](../../CLAUDE.md) é a fonte das regras; em caso de conflito, ele vence.

## Ordem de implementação

| Spec | Assunto | Depende de |
|---|---|---|
| [01](01-setup.md) | Base do projeto | — |
| [02](02-contracts.md) | Contratos | 01 |
| [03](03-validate-normalize.md) | Validar e normalizar | 02 |
| [04](04-transcribe-frames.md) | Transcrição e frames | 03 |
| [05](05-cuts-timeline.md) | Cortes e linha do tempo | 02 |
| [06](06-direction-scenes.md) | Direção e cenas | 04, 05 |
| [07](07-checks.md) | Checagens e sandbox | 06 |
| [08](08-review.md) | Revisão por visão | 07 |
| [09](09-render-fallback.md) | Render e edição simples | 07, 08 |
| [10](10-cli-costs.md) | CLI, retomada e custos | todas |

## Como ler uma spec

Cada uma tem objetivo, entradas e saídas, regras, critérios de aceite e o que fica fora. Os critérios de aceite são a lista de testes do TDD: cada item começa como um teste que falha.

Itens marcados com **(a confirmar)** são propostas que o CLAUDE.md não define. Guarde os valores em um único lugar para mudar fácil.

## Pronto para a etapa 1

- `pnpm run edit <video> <json>` gera um MP4 em `storage/renders/`.
- Um job interrompido é retomado sem pagar a IA de novo.
- Falha na IA resulta em `degraded`, com vídeo entregue.
- `pnpm typecheck`, `pnpm lint` e `pnpm test` passam.

## Roadmap (specs ainda não escritas)

2. Vídeo de referência (`--ref`)
3. Teste de variedade
4. Testes com vídeos reais de corretores
5. Interface web local e assistente
6. Fila, banco e mais estilos
7. Nuvem, só depois da ideia validada
