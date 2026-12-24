# 02. Contratos

## Objetivo
Definir em `src/core`, com Zod, os dados que passam entre as etapas.

## Entrada: `<json>` (a confirmar)

```json
{
  "mood": "me surpreenda",
  "styleId": "corretor",
  "data": {
    "priceBrl": 480000,
    "areaM2": 72,
    "bedrooms": 2,
    "neighborhood": "Velha",
    "creci": "12345-F",
    "phone": "47999990000"
  },
  "brand": { "logoPath": "./logo.png", "colors": ["#0A3D62"] }
}
```

- Todos os campos de `data` e `brand` são opcionais. Dado ausente não aparece no vídeo.
- O que está no arquivo é considerado confirmado pelo usuário.

## Marcadores

| Campo | Marcador | Exibição |
|---|---|---|
| `priceBrl` | `{{preco}}` | `R$ 480.000` |
| `areaM2` | `{{metragem}}` | `72 m²` |
| `bedrooms` | `{{quartos}}` | `2 quartos` / `1 quarto` |
| `neighborhood` | `{{bairro}}` | `Velha` |
| `creci` | `{{creci}}` | `CRECI 12345-F` |
| `phone` | `{{telefone}}` | `(47) 99999-0000` |

A formatação é feita pelo código, em função pura, com escape de HTML.

## Tipos
- `Word`: `{ index, text, startMs, endMs }`
- `Transcript`: `{ words: Word[], durationMs }`
- `CreativeBrief`: `{ concepts[3], chosenConcept, justification, palette, typography, pacing, cuts[], highlights[], scenes[] }`
  - `cuts`: `{ fromWord, toWord, reason: "error" | "repetition" }`
  - `highlights` e `scenes` referenciam índices de palavra, nunca tempos.
- `JobState`: `{ jobId, status, degraded, fixRounds, steps[] }`

## Pasta do job

```
storage/work/<jobId>/
  job.json  input.json  probe.json  normalized.mp4  audio.*
  transcript.json  frames/  analysis.json  brief.json
  cut.mp4  timeline.json  composition/  checks.json  review.json
  usage.json
```

Status na etapa 1 (sem `awaiting_user`): `uploaded → normalizing → transcribing → analyzing → directing → composing → reviewing → rendering → done | degraded | failed`.

## Critérios de aceite
- [ ] JSON válido é aceito; campo desconhecido ou tipo errado é rejeitado com o caminho do campo.
- [ ] `data` vazio é válido.
- [ ] Preço ou metragem negativos e quartos não inteiros são rejeitados.
- [ ] Cada campo é formatado conforme a tabela.
- [ ] Valor com `<script>` sai escapado.
- [ ] Transição de status fora da ordem é rejeitada.
