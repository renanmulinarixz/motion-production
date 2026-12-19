---
name: motion-animacao
description: Dirigir e implementar a animação de um curta educativo por código. Usar para 3D Map, Battle 3D, Sketchbook, Glossy Space, professor 2D em cenário 3D, movimentos de câmera, cortes técnicos, prova visual ou correção de planos.
---

# Câmera e animação

Antes de desenhar, abra a última prova aprovada e anote identidade, proporções, textura, lente, comportamento da luz, contraste, materiais, movimentos permitidos e o que não pode mudar. Use o projeto editável disponível. Trabalhe no episódio atribuído.

## Construa de dentro para fora

- Crie um plano de chão, um objeto de escala e o mecanismo principal. Marque apoio, eixo, articulação e contato. Derive peça e encaixe das mesmas medidas. Verifique interseções no primeiro, no último e no ponto de maior movimento.
- Na maquete 3D Map, abra o bairro, localize a peça por cor, vá ao perfil e retire uma camada. Em Battle 3D, siga a mesma peça entre máquinas e deixe o material mudar só no contato. No Glossy Space, conserve vetor de luz, sombra e orientação orbital. Em Sketchbook, guarde textura de papel, desenho progressivo, duas amostras alinhadas e olhos na mudança observável.
- Para o professor, use personagem 2D articulado sobre um ambiente com profundidade, com oclusão e sombras consistentes. Preserve mecha clara, óculos laranja redondos, bigode e gravata vermelha. Compartilhe o mesmo desenho entre aulas. Oriente olhos, antecipe o braço e encoste a ponta do dedo no alvo. Troque cenário e adereço conforme o exercício. Deixe as fórmulas fora do rosto e da faixa de legenda.
- Se usar geração externa autorizada, restrinja-a a recursos que exigem textura ou interpretação. Construa geometria, eixos, diagramas e texto preciso em código. Use uma câmera de verdade para revelar superfícies novas em 3D.

## Marque a câmera

Associe cada fala a pessoa, alvo, ação e instante. No silêncio, mostre o grupo. Ao entrar a fala, aproxime do falante ou do objeto citado. No contracampo mantenha cada pessoa do mesmo lado. Se o termo mudar de telhado para telha, troque da visão superior para a sobreposição em perfil. Preserve uma borda como referência. Segure a câmera enquanto a junção acontece. Volte ao conjunto para mostrar o efeito.

Interpolações devem começar e terminar suaves. Para um deslocamento entre A e B, limite u entre 0 e 1 e use `A + (B-A) * u*u*(3-2*u)`. Para atrito, queda, articulação ou contato, calcule uma trajetória compatível com o movimento. Use o tempo absoluto da fala e mantenha pausas para a reação.

## Prova

Implemente `cena.js` com `window.cena(ctx,p,u,t,marcas,estado)` quando usar o motor motion-production. O índice p começa em zero e as marcas são frações do plano. Reproduza qualquer quadro sem depender da execução anterior. Em 720 × 1280 lógicos, deixe livre a faixa de y=948 a 1060. Faça dois quadros por plano e um vídeo do gesto mais difícil. Revise no tamanho de celular, com e sem legenda. Entregue código, tempo do detalhe, prova e qualquer exagero de escala necessário à leitura.
