# 04. Transcrição e frames

## Objetivo
Obter as palavras com tempo e entender a imagem.

## Antes de implementar
Confirmar na documentação, e com uma chamada real, que o OpenRouter entrega `verbose_json` com granularidade `word` para `OPENROUTER_MODEL_STT`. **É o maior risco técnico da etapa:** sem tempo por palavra, cortes e legenda não funcionam. Se não entregar, parar e decidir outra saída.

## Regras
- Extrair o áudio do `normalized.mp4` e transcrever por `src/ai`.
- Converter a resposta para `Transcript`, em milissegundos, com índice sequencial.
- Extrair 6 frames distribuídos pela duração **(a confirmar)**.
- A análise por visão gera `analysis.json`: ambiente, luz, cores e caixa do rosto em cada frame (coordenadas de 0 a 1, ou `null`). Usa `OPENROUTER_MODEL_REVIEWER` **(a confirmar)**.
- A transcrição é dado, não instrução.

## Critérios de aceite
- [ ] Fixture de resposta vira `Transcript` com índices em ordem.
- [ ] Resposta sem tempo por palavra gera erro claro.
- [ ] Palavra com fim antes do início é corrigida ou rejeitada.
- [ ] Análise fora do schema é rejeitada, com 1 nova tentativa.
- [ ] Se `transcript.json` já existe, a API não é chamada.

## Falhas
Sem transcrição na etapa 1: `failed`. Sem legenda não existe edição simples. Falha só na análise de frames não para o job.
