# 09. Render e edição simples

## Objetivo
Entregar sempre um MP4.

## Render
- Hyperframes, no container, gera `storage/renders/<jobId>.mp4`: H.264, 1080x1920, 30 fps, com o áudio do `cut.mp4`.
- O render roda pela CLI, nunca em rota do Next.js.
- Arquivo parcial não conta como pronto: renderizar em nome temporário e renomear no fim.

## Edição simples (`degraded`)
- Silêncios cortados e legenda, sem IA além da transcrição já feita.
- É a única aparência fixa do projeto, usada apenas como reserva. Não serve de exemplo nos prompts.
- Não exibe dados do imóvel **(a confirmar)**.
- Se o render da composição falhar, cai aqui. Se esta também falhar: `failed`.

## Armazenamento
Interface `save`, `read`, `getUrl`, com implementação em disco.

## Critérios de aceite
- [ ] Composição aprovada gera MP4 e status `done`.
- [ ] Falha de direção, cenas ou correções gera MP4 e status `degraded`, com o motivo registrado.
- [ ] O MP4 tem resolução, fps, áudio e duração esperados (integração).
- [ ] Render interrompido não deixa arquivo final.
- [ ] A implementação em disco rejeita caminho fora de `STORAGE_DIR`.
