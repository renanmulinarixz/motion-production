# Shorts narrados com animação por código

Use esta rota quando o pedido combinar história ou explicação curta, narração e movimento editável. Ela incorpora à Motion Production o método de roteiro e produção de Shorts publicado por Higgsfield e o adapta ao Astra. Abra apenas a etapa necessária para o pedido.

## Escolher o ponto de entrada

| Pedido | Começar com | Entregar |
| --- | --- | --- |
| Encontrar uma história | Pergunta do público, uma ação visível e uma fonte para a explicação | Ideias com gancho, pista e desfecho distintos. Se houver escolha aprovada, trabalhar nela. |
| Revisar um roteiro | Texto existente, fatos a preservar, público e duração | Falas e ações revisadas. Indicar onde o espectador vê a pista e quando pode conferir o palpite. |
| Animar um roteiro aprovado | Versão do roteiro, falas, identidade visual e formato | Planos editáveis sincronizados com a voz, legendas e arquivo final quando a produção for solicitada. |
| Corrigir uma cena | ID do plano, trecho de áudio e quadros do defeito | Alterar o plano, revisar as duas transições adjacentes e exportar a nova versão. |

Para uma explicação factual, verificar a afirmação central antes de gravar. Uma pergunta abre a história, uma tentativa torna o problema observável e a ação final responde à pergunta. Em ficção histórica, distinguir a reconstituição da evidência. Duração, idioma e número de falas vêm do projeto. Contar palavras ajuda a esboçar a história; medir a gravação revela o tempo de fala, as pausas e quanto espaço sobra para a imagem.

## Dividir o trabalho

**Astra** escreve ou preserva o roteiro, dirige a ação, programa poses, expressões e câmera, monta a timeline e revisa a exportação. **Higgsfield** gera os recursos gráficos solicitados, como figurinos, texturas, imagens-base ou modelos gráficos de objetos. Uma referência aprovada também pode vir do projeto. A voz pode ser uma gravação entregue, uma locução de trabalho ou uma síntese autorizada. Para chamadas ao Higgsfield, consultar o modelo e seus parâmetros reais e seguir o orçamento definido para a produção.

Escolher a linguagem pelo que a imagem precisa explicar:

- **Figuras 2D em cenário 3D** funcionam quando a expressão precisa ficar legível e o movimento de câmera revela profundidade. Planejar o ponto de apoio dos pés e a direção da luz. Manter olhar e contato com o chão durante o movimento da câmera.
- **Pixel art por código** dá controle sobre forma, escala e contraste em explicações de mecanismos. Fixar paleta, grade e escala de exibição. Ampliar com vizinho mais próximo e verificar se o detalhe continua legível no vídeo comprimido.
- **Cena integralmente 3D** serve quando perspectiva, oclusão ou deslocamento no espaço entregam a descoberta. Aprovar as posições e a câmera com geometria simples antes de aplicar os recursos gráficos finais.

## Da voz aos planos

1. Separar fala, ação visível e texto de tela. Se a voz final ainda estiver em produção, usar uma guia e identificar a timeline como provisória. Medir o áudio entregue e anotar os tempos em que cada fala começa e termina.
2. No briefing de motion, dar a cada plano um ID, um intervalo, os recursos necessários e o gesto visível. Reservar tempo para ler ou adivinhar quando isso fizer parte da história. Por exemplo, no trecho em que um tênis descobre três pedras, a pista precisa ficar visível antes que a personagem olhe para o chão.
3. Construir o animatic com o gesto de maior incerteza. Para um objeto que completa outro, derivar o recorte e o encaixe da mesma imagem-mestra. Se a pista fica pequena no celular, testar câmera e contraste com os mesmos recursos.
4. Implementar na rota disponível da [Motion Production](adapters.md). Em um novo estilo da mesma história, conservar voz e duração quando forem a base da comparação. Se mudar a interpretação, ajustar os planos à nova tomada. Guardar a versão anterior quando o pedido for uma variante.

## Som, legendas e entrega

Os exportadores Canvas da skill produzem vídeo sem som. Preparar a faixa de voz ou a mixagem final com o mesmo início da timeline visual, incluindo eventuais silêncios de entrada. Usar legendas sincronizadas com a fala e conferir no enquadramento vertical. Se o usuário precisar de legendas sempre visíveis no feed, gravá-las na imagem durante a composição ou a exportação.

Exemplo de montagem para um MP4 silencioso com vídeo H.264 e uma faixa final já sincronizada. Rodar em uma pasta de produção com FFmpeg disponível, após conferir que a fala inteira cabe no corte. O comando preserva os quadros de vídeo e cria um novo arquivo.

```sh
ffmpeg -n -i motion-sem-som.mp4 -i mixagem.wav -map 0:v:0 -map 1:a:0 -c:v copy -c:a aac -movflags +faststart short-final.mp4
```

Se o áudio ultrapassar o último plano, voltar à timeline e resolver a diferença antes de exportar. Uma pausa visual depois da fala pode ser parte do desfecho. Abrir o MP4 final, assistir com som e no mudo, verificar a primeira e a última fala, a pista em tamanho de celular e a leitura das legendas. Conservar o roteiro usado, o áudio, as legendas editáveis, os recursos aprovados e o projeto que recria a animação. A [verificação da distribuição](validation.md) descreve as ferramentas de conferência disponíveis.

### Origem do método

Adaptação editorial e operacional das skills **Faceless Shorts Scriptwriter** e **Higgsfield Code Video Pipeline V2**, publicadas por @adilinthewildtempo. O fluxo acima funciona dentro de Motion Production e pode ser utilizado por uma instalação independente desta skill. Os anexos originais, exemplos e prompts ficam disponíveis na [página do autor](https://higgsfield.ai/@adilinthewildtempo/blogs/how-to-make-viral-faceless-shorts-using-claude-code).
