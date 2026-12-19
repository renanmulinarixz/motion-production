---
name: motion-production
description: Produzir ou revisar vídeos verticais educativos animados, Shorts e Reels em português, em lote ou por episódio. Usar para orquestrar dots por canal, escolher pautas, animar maquetes 3D ou um professor 2D, sincronizar câmera com fala e exportar MP4 com ou sem voz.
---

# Produção de curtas animados

Assuma a direção do lote. O público deve conseguir apontar, no fim, a peça ou a ação que responde à pergunta inicial. Quando o pedido for gerar, entregue um filme reproduzível. Quando for revisar apenas uma etapa, preserve o material aprovado e trabalhe naquele trecho.

## Comece pelo que já existe

1. Localize a última entrega, roteiro, voz, assets do personagem, padrão de exportação e feedback. Separe o que está aprovado do que precisa mudar. Se pedirem continuação, procure o último ID e evite repetir a pergunta ou o mecanismo.
2. Identifique canal, quantidade, prazo, idioma, duração, formato, voz e autorização de uso de créditos. Adote PT-BR, 9:16, 1080 × 1920, 24 fps e 60 s como padrão do molde. Respeite outro formato solicitado e adapte relógio, legenda, montagem e conferência juntos.
3. Escolha a linha em [Canais](references/canais.md). O mesmo objeto pode aparecer em dois canais quando a pergunta, a ação e a conclusão forem diferentes. Preserve a identidade de cada conta.
4. Verifique o que funciona de fato na máquina. Prefira o motor já usado pelo projeto. Há um [exemplo executável](references/producao.md) com Three.js, Canvas, Playwright e FFmpeg. Para geometria, fórmulas e movimentos precisos use código. Para voz ou recurso visual pontual use o serviço autorizado, se necessário. Não exija conta para um filme silencioso.

## Distribua o trabalho

Use o [caderno de direção dos dots](references/dots.md). Cada dot é responsável por um canal e trabalha em um episódio por vez. Quando a delegação estiver disponível e autorizada, distribua episódios independentes em paralelo. Sem agentes, execute os mesmos papéis em sequência e mantenha as mesmas verificações.

| Função | O que recebe | O que devolve |
| --- | --- | --- |
| Direção geral | Pedido, pasta atual, referências e orçamento | Lista de IDs, tema de cada canal, versão, recursos compartilhados, autorização de gasto e critério de aceite |
| Dot do canal | Um ID, hipótese, estilo, arquivos permitidos | Fontes, roteiro, ação por frase, código de cena, prova e ressalvas |
| Voz | Texto fechado, tempo, pronúncias e amostras | Tomada, cortes, marcas, mixagem e pontos para ouvir |
| Revisão | Exportação e roteiro da mesma versão | Defeito com tempo, evidência, correção e novo teste |

As skills opcionais `$motion-roteiro`, `$motion-animacao`, `$motion-voz` e `$motion-revisao` aprofundam essas etapas. Esta pasta também funciona sozinha. Um único responsável integra a biblioteca comum, controla os créditos, dispara trabalhos pagos e fecha a galeria. Evite gravações, gastos e alterações concorrentes no mesmo arquivo.

## Produza em ciclos curtos

1. **Escolha a pergunta.** Apure o fato central. Crie três aberturas com objetos em ação e escolha a que se entende com o som desligado. Mostre a consequência no primeiro segundo. Abra a pergunta até o quinto. Guarde na [lista de pautas](assets/pautas.csv) as outras hipóteses, sem tratá-las como fatos.
2. **Escreva para o enquadramento.** Use [Roteiro e câmera](references/direcao.md). Faça dez planos em torno de uma pergunta. Marque falante, alvo, gesto, posição e palavra de disparo em cada frase. Leia o texto em voz alta. Corte frases que apenas anunciam a próxima cena.
3. **Prove o mecanismo.** Anime o início, o gesto mais difícil e o resultado com a mesma geometria. Verifique em uma tela estreita. Só então detalhe cenário, texturas e personagens. Faça dois quadros de prova por plano e veja o movimento contínuo da ação crítica.
4. **Feche a voz.** Siga [Direção de voz](references/voz.md). Compare a mesma frase em português. Meça a tomada real, atualize marcas, câmera e legendas e refaça a prova afetada. Se o pedido for deixar o áudio para depois, conserve o filme silencioso, roteiro de locução e SRT. Ao dublar um MP4 aprovado, preserve a matriz.
5. **Renderize e confira.** Siga [Produção e entrega](references/producao.md). Assista com som e sem som. Reveja o gancho, cada mudança de foco, a resposta e o último quadro. Verifique as fontes, abertura do arquivo, duração, áudio, acentos e contatos entre peças. Corrija e repita a checagem da cena e das duas transições.
6. **Entregue.** No lote, faça uma prévia das aberturas, galeria local com capítulos e ZIP. Separe editáveis do pacote de distribuição. Informe links, canais, vozes, o que foi testado, decisões e limitações relevantes. Nunca apresente uma prova estática como filme final. Publicar em uma conta ou enviar um pacote a terceiros exige pedido específico.

## Quando o usuário pede uma mudança

- Roteiro fraco com animação aprovada → preserve a arte. Troque pergunta, conflito observável e prova final. Regrave apenas as falas afetadas quando for possível manter a interpretação.
- Câmera genérica → identifique a primeira palavra cujo objeto fica fora do quadro. Refaça o eixo ou o corte nesse instante.
- Voz ruim → compare testes em PT-BR no próprio texto antes de gerar o lote. Se o saldo faltar, termine a parte visual e informe exatamente o que ficou pendente.
- Mesmo vídeo por outro ângulo → trave duração, locução e marcas, mude a câmera e compare os dois no mesmo segundo.
