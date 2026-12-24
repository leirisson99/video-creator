# 08. Revisão por visão

## Objetivo
Um modelo com visão avalia o resultado e a IA corrige o que estiver ruim.

## Regras
- Capturar frames da composição no container (início de cada cena e cada destaque).
- O revisor recebe frames, brief, resultado das checagens e transcrição, e devolve `{ approved, issues: [{ scene, problem, suggestion }] }`.
- Avalia a mesma lista das checagens, a aderência ao conceito e se os cortes mudaram o sentido da fala.
- Corrigir se houver falha de checagem ou reprovação. Máximo de 2 rodadas; depois de cada uma, checar de novo.
- Parar antes se o teto de custo for atingido.

## Critérios de aceite
- [ ] Aprovado de primeira: nenhuma correção.
- [ ] Reprovado e depois aprovado: 1 rodada registrada.
- [ ] Reprovado sempre: para na 2ª rodada e vai para a edição simples.
- [ ] Checagem falhando nunca segue para o render, mesmo com o revisor aprovando.
- [ ] Teto atingido interrompe as correções.

## Caso a decidir
Checagens aprovadas, mas revisor ainda reprovando após 2 rodadas: entregar a última composição ou a edição simples? Proposta **(a confirmar)**: edição simples, como diz o CLAUDE.md.
