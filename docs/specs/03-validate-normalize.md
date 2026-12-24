# 03. Validar e normalizar

## Objetivo
Recusar cedo o que não dá para editar e padronizar o resto.

## Entrada e saída
Entrada: caminho do vídeo. Saída: `probe.json` e `normalized.mp4`.

## Regras
- Validar com ffprobe: formato legível, stream de vídeo, stream de áudio e duração máxima de 90 s.
- Normalizar para H.264, 1080x1920, 30 fps constantes, rotação aplicada.
- Vídeo que não é 9:16: escalar até cobrir o quadro e cortar ao centro **(a confirmar)**.
- Chamar ffmpeg/ffprobe com `spawn` e lista de argumentos, com tempo máximo.
- A leitura do ffprobe e as regras de validação são funções puras; a execução do processo fica separada.

## Critérios de aceite
- [ ] Vídeo de 90 s passa; de 90,1 s é recusado.
- [ ] Sem áudio, é recusado com mensagem em português.
- [ ] Arquivo que não é vídeo é recusado.
- [ ] HEVC com fps variável sai H.264 a 30 fps constantes (integração).
- [ ] Vídeo com rotação em metadados sai em pé (integração).
- [ ] Nome de arquivo com espaços e `;` funciona.
- [ ] Erro do FFmpeg preserva a saída completa no log do job.

## Falhas
Vídeo recusado ou erro de normalização: `failed`. Ainda não há o que entregar.
