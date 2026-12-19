# Produção e entrega

## Rodar a demonstração

Use Node.js 20 ou superior, Python 3.11 ou superior, FFmpeg com libx264, AAC e filtros de áudio e um navegador Chromium com WebGL. Na pasta de trabalho instale Playwright e a distribuição clássica de Three.js usada pelo exemplo. Só execute arquivos de cena de confiança. O exemplo não acessa serviços de voz.

```sh
npm install --no-save playwright three@0.160.0
npx playwright install chromium
node skills/motion-production/scripts/render.cjs skills/motion-production/assets/exemplo trabalho/v01 --validar
node skills/motion-production/scripts/render.cjs skills/motion-production/assets/exemplo trabalho/v01 --prova
node skills/motion-production/scripts/render.cjs skills/motion-production/assets/exemplo trabalho/v01 --video
python skills/motion-production/scripts/conferir.py trabalho/v01/silencioso.mp4
python skills/motion-production/scripts/galeria.py entrega-v01 trabalho/v01
```

Os comandos pressupõem que o repositório foi clonado. Trabalhe em uma cópia do exemplo fora da skill. Na instalação avulsa substitua o caminho até a skill. Em um projeto existente reutilize os módulos instalados. As variáveis opcionais `PLAYWRIGHT_PATH` (módulo), `CHROMIUM_PATH` (executável), `THREE_PATH` (arquivo local three.min.js que expõe THREE) e `FFMPEG` (executável) permitem usar ferramentas já instaladas. Se o navegador bloquear WebGL, teste outro Chromium disponível e confira a inicialização da cena.

O exemplo demonstra o volume de um cubo e a mudança de ângulo para contar camadas. É um teste de câmera e de integração. Cada episódio precisa da própria arte, pesquisa e animação. O professor fixo, as vozes e os vídeos de um projeto privado não acompanham a distribuição.

## Interfaces

- [roteiro.json](../assets/exemplo/roteiro.json) contém nome, título, dez capítulos, dez blocos de frases, movimento principal, fonte e nota. Para pesquisa acrescente `url` e `fontes` com a alegação que cada uma suporta. Use `|` para dividir as legendas. Os tempos proporcionais por tamanho de frase são provisórios.
- `quadros` opcional recebe dez inteiros positivos com soma 1440. O padrão é `[120,144,144,144,144,144,144,144,144,168]`. Em `tempos`, a chave é o número do plano de 1 a 10 e os valores são os quadros locais de entrada de cada frase e o fim da última. O intervalo é fechado à esquerda e aberto à direita. Para Téo use `"tempos":{"7":[0,72,144],"8":[0,72,144]}` com duas frases em cada um.
- [cena.js](../assets/exemplo/cena.js) define `window.cena(ctx,p,u,t,marcas,estado)`. A prancheta lógica mede 720 × 1280. O renderizador desenha em 1080 × 1920. `p` começa em zero, `u` vai de 0 a 1, `t` é o segundo global, `marcas` são frações do plano. `estado` contém `i` (frase ou -1), `k` (quadro local), `n` (duração em quadros), `texto`, `fps` e `quadros` (marcas inteiras). Um arquivo opcional `professor.js` é carregado antes da cena.
- Calcule posições pelo tempo recebido. Evite relógio de parede, dependência do quadro anterior, rede e aleatoriedade sem semente. Reutilize câmera, materiais, geometrias e luzes. Reserve o centro para a ação. As legendas ocupam até duas linhas entre y=948 e y=1060. Preserve bordas, especialmente a direita e o rodapé.
- `--validar` grava `tempo.json` e `legendas.srt`. `--prova` acrescenta `prova.jpg` com 20 imagens, incluindo o primeiro quadro. `--video` produz `silencioso.mp4` H.264 com legendas gravadas. Terminada a exportação, use uma pasta de versão nova para alterar a cena. Guarde SRT como editável. Evite dupla legenda no player.

## Dublar a matriz

Para a primeira opção, coloque um WAV por plano, de `01.wav` até `10.wav`, na pasta indicada. Para a segunda, use a gravação contínua original e uma lista JSON de pares em segundos em ordem, sem sobreposição. Cada par corresponde ao trecho de uma fala na gravação, por exemplo `[0.04, 4.72]`. Use apenas uma opção por pasta de saída.

```sh
python skills/motion-production/scripts/voz.py trabalho/v01 voz/planos
python skills/motion-production/scripts/voz.py trabalho/v02 voz/tomada.mp3 --cortes voz/cortes.json --frases
```

Com `--frases`, conte um par ou um WAV por entrada do SRT, em vez de um por plano. Use `--refrao` para acrescentar pulsos instrumentais originais nos dois planos marcados do Téo. A mixagem grava `entradas.json`, `mix.wav` e `dublado.mp4` sem recomprimir o vídeo. Faça o ajuste de texto antes de sintetizar novamente. A ferramenta não inventa locução ausente nem descobre palavras sozinha.

## Conferência e distribuição

```sh
python skills/motion-production/scripts/conferir.py --som trabalho/v01/dublado.mp4
python skills/motion-production/scripts/galeria.py --som sessao-v01 trabalho/v01
```

Acrescente outras pastas de render à última linha na ordem da galeria. Para um lote sem voz, omita `--som` e confira os MP4 silenciosos. O verificador decodifica o fluxo completo, exige 1440 quadros, resolução, duração e codecs esperados. Alertas de imagem parada, preto, pico alto ou silêncio pedem avaliação humana. Uma pausa de cálculo pode ser intencional.

Para a prévia de um lote, acrescente `--previa` ao comando de galeria. Use arquivos da mesma dimensão, fps e configuração de áudio, exportados a partir do segundo zero. O montador junta cinco segundos de cada abertura em Aberturas.mp4. O script cria um diretório novo com Assistir.html, capas, capítulos, MP4 e SRT e testa a integridade do ZIP correspondente. Mantenha roteiro, fontes e editáveis de produção numa entrega separada.

Abra a galeria em duas larguras, inicie cada vídeo, avance até o detalhe, volte ao início e confira o último segundo e os links relativos. Teste em uma pasta diferente após descompactar. Distribua somente os arquivos destinados ao público. Preserve internamente referências, fontes, editáveis, gravação bruta, marcas e registros de custo.
