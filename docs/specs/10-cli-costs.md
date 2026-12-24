# 10. CLI, retomada e custos

## Comandos

```bash
pnpm run edit <video> <json>   # cria o job e roda o pipeline
pnpm preview <jobId>       # abre a composição no Hyperframes, no container
```

## Regras
- `jobId` é derivado do conteúdo do vídeo e do JSON **(a confirmar)**: repetir o comando retoma o job.
- Para pedir outra versão: `--new`, que cria outro job reaproveitando normalização, transcrição e análise **(a confirmar)**.
- Etapa concluída é pulada. Sua saída é gravada de forma atômica.
- A CLI só orquestra; cada etapa é um módulo com entrada e saída definidas.
- `usage.json` registra por etapa: modelo, tokens, custo, duração e número de correções.
- `MAX_COST_PER_JOB_USD`: padrão proposto de US$ 1,00 **(a confirmar)**.
- Ao terminar, mostrar status, caminho do MP4, custo e duração. Mensagens em português.
- Código de saída: 0 para `done` e `degraded`, 1 para `failed`.

## Critérios de aceite
- [ ] Argumentos ausentes mostram o uso correto.
- [ ] Interromper após a transcrição e repetir não chama a STT de novo.
- [ ] `--new` gera outro conceito e reaproveita a transcrição.
- [ ] Custo total é a soma das etapas.
- [ ] Teto atingido leva à edição simples.
- [ ] Pipeline completo passa com IA em fixtures e um vídeo curto (integração).
