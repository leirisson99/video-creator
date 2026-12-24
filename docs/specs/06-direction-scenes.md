# 06. Direção e cenas

## Objetivo
A IA cria o conceito do vídeo e escreve a composição.

## Fluxo
1. **Direção:** recebe transcrição, análise, `mood`, guia em `styles/`, nomes dos dados disponíveis e resumo dos últimos briefs. Devolve `CreativeBrief`.
2. O código aplica os cortes (spec 05).
3. **Cenas:** recebe brief e palavras já remapeadas. Escreve HTML, CSS e GSAP em `composition/`.
4. O código preenche os marcadores (spec 02).

## Regras
- 3 conceitos bem diferentes, 1 escolhido com justificativa.
- A IA recebe os marcadores disponíveis, não precisa dos valores de telefone, preço e CRECI.
- Sem templates nem biblioteca de layouts. Só utilitários técnicos sem aparência.
- Só GSAP e fontes locais da lista permitida.
- Memória de variedade: `storage/briefs-history.json` com os 5 últimos resumos **(a confirmar)**.
- Seguir as regras de composição do CLAUDE.md e consultar a skill do Hyperframes antes de escrever o prompt.
- Modelos vêm do `.env`.

## Critérios de aceite
- [ ] Brief sem 3 conceitos, ou com índice de palavra inexistente, é rejeitado, com 1 nova tentativa.
- [ ] O prompt inclui o histórico quando ele existe.
- [ ] O prompt não inclui marcador de dado ausente.
- [ ] A transcrição entra delimitada como dado.
- [ ] `brief.json` existente é reaproveitado.
- [ ] Testes usam fixtures, sem rede.

## Falhas
Resposta inválida após a nova tentativa, ou teto de custo atingido: seguir para a edição simples (spec 09).
