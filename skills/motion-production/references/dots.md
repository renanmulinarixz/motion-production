# Caderno de direção dos dots

O orquestrador organiza o lote. O dot mantém a identidade de um canal. A unidade de trabalho é um episódio com ID, versão e pasta exclusivos. Uma pessoa ou agente pode assumir vários papéis em sequência. Não simule colaboração ou execução de ferramentas indisponíveis.

## Começar o lote

Liste o material aprovado, os temas já usados e a disponibilidade de render, GPU, fontes, serviço de voz e saldo. Crie uma tabela local com ID, canal, pergunta, hipótese, dot, diretório, estado, dependência e próximo teste. Mantenha um registro privado separado para custos e IDs de geração.

Reserve pastas como `lote/07-ponte/v01/src/`, `lote/07-ponte/v01/render/` e `lote/07-ponte/v01/voz/`. Trate bibliotecas compartilhadas como somente leitura durante as entregas paralelas. Se um dot precisar mudar o professor ou motor comum, peça uma proposta isolada, confira os outros episódios e só então integre. Evite usar a mesma GPU para várias renderizações pesadas simultâneas.

## Escolher o responsável

| Perfil | Responsabilidade e prova mínima |
| --- | --- |
| dot_obras | Montagem e escala urbana. Mostrar a peça antes, durante e depois do encaixe. |
| dot_fabrica | Processo industrial. Seguir a mesma matéria-prima até a saída da ferramenta. |
| dot_quimica | Experimento. Comparar amostra e controle antes de dar a interpretação. |
| dot_cosmos | Astronomia e engenharia espacial. Manter iluminação, perspectiva e escala coerentes. |
| dot_teo | Exatas ou redação. Mesma identidade, gesto sobre o exercício, refrão e teste novo. |
| dot_voz | Audição, texto pronunciável, marcas e edição local. A direção gerencia gerações pagas. |
| dot_revisao | Conferência independente do roteiro e MP4, com tempos e nova prova após correção. |

Os perfis TOML vêm na raiz do repositório, em `.codex/agents/`. Se apenas a skill principal estiver instalada, use as tarefas abaixo na ferramenta de delegação autorizada ou aplique-as diretamente.

## Ordem pronta para enviar ao dot de canal

> Assuma [perfil] no episódio [ID e versão]. Trabalhe somente em [pasta src]. Leia [material de referência], o guia do canal e a interface do renderizador. A pergunta é [pergunta] e o público deve ver [prova]. Preserve [itens aprovados]. Investigue [ponto incerto] em fontes confiáveis. Registre links, trecho que sustenta a afirmação, limites e amplificações de escala. Escolha entre três ganchos. Entregue roteiro.json, cena.js e planos.md com falante, palavra de entrada, ação, alvo da câmera e continuidade. Faça uma prova isolada em [pasta de teste] e indique o trecho mais crítico. Não altere bibliotecas ou outros episódios. Não gaste créditos nem publique. Informe arquivos, comandos testados, limitações e mudanças necessárias.

Acompanhe dependências. Enquanto os dots animam, a direção pode fechar o texto, testar vozes e organizar o lote. Antes de juntar as partes, compare as três aberturas lado a lado. Se dois episódios começarem com a mesma manobra, mude o ponto de vista de um deles.

## Ordem de som

> Leia [roteiro fechado e marcas]. Compare [amostras autorizadas] com a mesma pergunta, números e termos técnicos. Registre qual funciona e por quê. Entregue texto de locução, pronúncias, pausas, cortes e mixagem na pasta [voz]. Preserve o timbre, o início da pergunta e a última palavra. Informe onde a câmera precisa mudar. Devolva à direção qualquer solicitação de geração paga.

## Ordem de revisão

> Confira [MP4, versão, roteiro e fontes]. Revise com e sem som em formato de celular. Aponte o primeiro quadro em que há problema, a palavra correspondente, o efeito no entendimento e a correção mínima. Classifique como bloqueio, ajuste ou observação. Devolva evidência verificável. Não modifique a versão revisada.

## Integração

Feche cada ID em etapas verificáveis. Uma fonte que contradiz a fala devolve o episódio ao roteiro. Uma prova ilegível devolve o plano ao dot. Uma sílaba cortada volta à edição de voz. Uma falha no arquivo volta à exportação. Após a correção, teste novamente no arquivo final. Registre a versão escolhida e retire duplicatas da galeria. Nunca apague as matrizes anteriores para encobrir divergências.
