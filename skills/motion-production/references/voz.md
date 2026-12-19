# Voz em português do Brasil

## Escolha por audição

1. Ouça a referência aprovada. Obtenha o saldo pela conta conectada e consulte modelos, idiomas e vozes disponíveis naquele momento. No Higgsfield, procure síntese de fala, por exemplo Eleven v4 se disponível. O catálogo e os custos podem variar. Um nome sozinho não identifica uma voz de forma segura.
2. Faça uma seleção curta. Escute amostras existentes e, se o gasto estiver autorizado, teste duas ou três vozes no mesmo trecho PT-BR. Uma prévia em inglês não mostra como a voz pronuncia “três vírgula seis”. Compare presença em alto-falante pequeno, sotaque, naturalidade, sílabas finais, leitura de unidades, respiração e intenção.
3. Para obras, experimente uma leitura próxima, curiosa, segura e com leve pausa antes da virada. Harrison é uma referência de direção. Para Téo, teste sorriso audível, precisão e ritmo de pergunta. Miles é um ponto de partida. Use a identidade de voz já aprovada enquanto funcionar. Registre modelo, voz e ajustes no projeto privado.
4. Confira texto e custo de cada lote antes do envio. Use a permissão já concedida no projeto e respeite limites reais. Nenhum modelo ou repositório transfere autorização de uma conta a outra. Se faltar saldo, deixe a versão silenciosa e os textos prontos. Não substitua a voz aprovada sem avisar.
5. Centralize as solicitações. Registre o identificador de cada geração e retome por ele após falha de conexão. Evite duplicar trabalhos pendentes. Aguarde estado final, baixe o áudio original, escute-o e confira a variação de saldo. Distinga cotação, consumo confirmado e diferença observada no saldo.

## Duas frases de teste

- Obras. “Acabaram de fazer a ponte. E já deixaram uma fresta bem no caminho dos pneus?”
- Téo. “Vinte metros por segundo ou sessenta quilômetros por hora? Pra comparar, multiplica por três vírgula seis.”

Escreva a fala em palavras. Mantenha a notação matemática visível na tela. Confirme a ordem das operações, o alcance da raiz e onde acaba o denominador. Na fórmula quadrática, ouça se “tudo isso sobre dois a” abrange o numerador inteiro.

## Como marcar e montar

- Prefira uma tomada contínua por episódio para conservar interpretação. Se o serviço devolver trechos, mantenha os originais numerados. Exclua títulos, marcações de tempo e barras da entrada de síntese.
- Meça início, fim e pausas da fala. Um reconhecedor local com marcas por palavra pode sugerir limites. Compare o texto normalizado à transcrição, encontre âncoras, busque um ponto de baixa energia próximo e ouça ambos os lados do corte. Revise nomes, números e termos repetidos manualmente.
- Para alinhar uma animação nova, converta cada início local em quadros com `round(segundos * 24)`. Atualize `tempos` e, se preciso, `quadros` em roteiro.json antes do render. Para filme aprovado, preserve a imagem e encaixe as frases apenas quando couberem sem acelerar demais. O script aceita uma tomada com lista de cortes ou WAVs numerados. A opção por frase dá controle fino.
- Ouça antes de acelerar. Se o fim estourar, prefira encurtar ou regravar a linha. O montador usa atempo só quando precisa, interrompe acima de 1,12× e conserva a duração total. Pausa legítima pode ficar no fim. Evite transformar cada intervalo livre em silêncio artificial.
- Para o Téo, reserve os planos 7 e 8. Quatro versos de 3 s a 120 bpm, seis pulsos e 72 quadros por verso. Use letra original. Grave canto quando o pedido exigir canto. Fala ritmada sobre acompanhamento instrumental deve ser identificada como tal. Se houver boca visível, anime formas e pausas e confira de perto. Alinhamento por bloco não comprova sincronia labial.
- Faça uma escuta de fone e outra em alto-falante quando disponíveis. Proteja as consoantes. Efeitos de água, ferramenta e impacto devem coincidir com o gesto. O alvo do montador é -16 LUFS e pico verdadeiro de -1,5 dB antes de AAC. Meça a saída se houver especificação de entrega.
