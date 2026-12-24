# 05. Cortes e linha do tempo

## Objetivo
Transformar silêncios e índices de palavra em trechos mantidos e remapear os tempos.

## Entrada e saída
Entrada: `Transcript` e `cuts` do brief. Saída: `timeline.json` (trechos mantidos e palavras remapeadas) e `cut.mp4`.

## Regras
- Silêncio maior que 600 ms entre palavras é cortado, deixando 120 ms de respiro de cada lado **(a confirmar)**.
- Cortes por erro ou repetição vêm da IA como índices; o código converte em tempo.
- Toda a lógica é pura e fica em `src/core`, com uma única função de remapeamento.
- Os limites dos trechos são alinhados aos frames de 30 fps.
- Gerar `cut.mp4` é trabalho de `src/video`.
- A edição simples (spec 09) usa só os cortes de silêncio.

## Critérios de aceite
- [ ] Sem silêncio e sem cortes, a linha do tempo não muda.
- [ ] Silêncio no início, no meio e no fim é removido.
- [ ] Pausa de 600 ms é mantida; de 601 ms é cortada.
- [ ] Palavras cortadas somem e as seguintes recuam pelo total removido.
- [ ] Cortes sobrepostos ou vizinhos são unidos.
- [ ] Índice inexistente ou intervalo invertido é rejeitado.
- [ ] Cortar todas as palavras é rejeitado.
- [ ] A duração do `cut.mp4` bate com a soma dos trechos, com erro de até 1 frame (integração).

## Fora
Julgar se um corte muda o sentido da fala. Isso é instrução do prompt e item da revisão (spec 08).
