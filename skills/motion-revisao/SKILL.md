---
name: motion-revisao
description: Revisar e empacotar vídeos curtos educativos. Usar para detectar perda de legibilidade, silêncio, erros de fórmulas, cortes, congelamentos e falhas de sincronismo, ou entregar galeria local, SRT e ZIP.
---

# Revisão e entrega

Revise a versão efetivamente entregue. Leia o roteiro aprovado, a fonte central e o mapa de tempos. Se for revisão independente, reporte defeitos ao responsável. Se também estiver encarregado de corrigir, crie uma nova versão e reteste.

## Três passagens

1. **Sem áudio, em tela estreita.** Identifique a pergunta nos primeiros cinco segundos. Confira contraste, rótulos, bordas, teto de duas linhas de legenda, acentos, fórmulas e foco da câmera. Uma mudança de enquadramento precisa revelar informação. Examine o instante anterior e posterior a cada contato, corte técnico e troca de interlocutor.
2. **Só áudio, depois com imagem.** Teste o início sem contexto. Ouça nomes, números, sinal, unidade, final de frase, refrão e última sílaba. Procure voz encoberta, saturação, pausa acidental e corte de respiração. Confira se a câmera já encontrou a peça quando ela é citada. Registre o erro em segundos e quadros.
3. **Explicação e arquivo.** Refaça a conta, confronte o mecanismo com a fonte e confirme se a imagem distingue simulação de escala real. Descubra se o resultado responde à pergunta. Decodifique o MP4 inteiro. No molde padrão espere H.264 1080 × 1920 a 24 fps, 1440 quadros em 60 s, AAC a 48 kHz quando dublado. A versão silenciosa não deve ter faixa de áudio vazia.

Com motion-production disponível, rode `scripts/conferir.py` e use `--som` para os filmes narrados. Inspecione alertas de silêncio, quadros pretos e imagem parada. Um teste automático não substitui assistir. Se só foi possível amostrar, informe os trechos realmente vistos ou ouvidos.

## Fechar e empacotar

Devolva cada ocorrência com arquivo, versão, instante, problema observável, impacto, correção mínima e resultado do novo teste. Bloqueie a entrega de erro factual, gesto impossível, fala perdida, legenda cortada ou arquivo quebrado. Confirme as duas transições vizinhas após qualquer correção.

Monte uma pasta nova de distribuição com MP4, SRT, capas e galeria de caminhos relativos. Para lotes, selecione aberturas distintas e junte cinco segundos de cada uma. Mantenha os editáveis fora do pacote público. Teste primeiro e último episódio, cada atalho de capítulo, download, reprodução com som e layout móvel. Verifique o ZIP e abra uma cópia extraída. Informe o que foi conferido e o que ficou pendente. Não publique em contas externas sem autorização.
