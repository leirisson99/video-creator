# 07. Checagens e sandbox

## Objetivo
Só liberar para render uma composição segura e legível.

## Sandbox
A composição é código não confiável. Preview, medição, captura e render rodam em container sem internet, sem variáveis de ambiente e só com a pasta do job montada.

## Checagens

| Checagem | Como | Valor proposto (a confirmar) |
|---|---|---|
| Lint | Hyperframes | zero erros |
| Marcadores | análise do HTML | nenhum desconhecido ou sem preencher |
| Dado digitado | HTML antes do preenchimento, ignorando pontuação e espaços | preço, telefone, CRECI |
| Recursos externos | HTML, CSS e JS | sem `fetch`, URL externa ou script remoto |
| Determinismo | análise do JS e CSS | sem `Math.random`, `Date.now`, `setTimeout`, repetição infinita |
| Área segura | medição no navegador | margens: topo 220, base 400, lados 80 px |
| Sobreposição | caixas de texto no mesmo instante | nenhuma |
| Tamanho | fonte calculada | mínimo 40 px |
| Contraste | texto contra o fundo do frame | mínimo 4,5:1 |
| Rosto | texto contra a caixa do rosto (spec 04) | nenhuma sobreposição |
| Legenda | palavras na tela contra a linha do tempo | diferença de até 200 ms |
| Duração | composição contra `cut.mp4` | diferença de até 1 frame |

Os instantes medidos são o início de cada cena, o meio de cada destaque e amostras a cada 1 s.

## Regras
- Cada checagem é um módulo independente que devolve `{ check, ok, details, atMs? }`.
- Todas rodam, mesmo que uma falhe, para a correção receber a lista completa.
- O rosto é medido no vídeo original: se a composição aplicar zoom ou mover o vídeo, a caixa precisa acompanhar.

## Critérios de aceite
- [ ] Para cada checagem, uma composição de fixture que passa e uma que falha.
- [ ] Composição que tenta acessar a rede falha, na análise e no container.
- [ ] O container não enxerga variáveis do host nem arquivos fora do job (integração).
- [ ] `checks.json` lista todas as falhas.
