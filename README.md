# Motion Production 2.0

Uma skill para dirigir curtas educativos de um minuto, desde a escolha da pergunta até o MP4 vertical. A câmera acompanha o que a voz está explicando. Quando o público precisa ver a dobra de uma junta de ponte, por exemplo, a cena sai da pista, vai ao perfil da borracha e volta para o pneu atravessando a emenda.

## Comece por aqui

Abra a [skill principal](skills/motion-production/SKILL.md). Ela coordena os canais, as versões e o orçamento. É possível executar as etapas em sequência ou distribuir episódios entre agentes.

> Use $motion-production e divida o lote entre os dots. Faça três vídeos de 60 segundos sobre construções que vejo na rua. Escolha perguntas com mecanismos diferentes. Confira as fontes, anime o detalhe citado em cada fala e entregue a galeria com legendas. Deixe a voz para depois.

> Agora duble as matrizes aprovadas. Compare duas vozes em português brasileiro no mesmo trecho e preserve os vídeos originais. Use as gravações disponíveis no projeto.

## Equipe

| Skill | Responsabilidade |
| --- | --- |
| [motion-production](skills/motion-production/SKILL.md) | Dirigir a série, distribuir arquivos, aprovar provas, integrar som e imagem e entregar |
| [motion-roteiro](skills/motion-roteiro/SKILL.md) | Pesquisar, testar três ganchos, escrever falas e definir a prova visual |
| [motion-animacao](skills/motion-animacao/SKILL.md) | Animar objetos e personagens e levar a câmera à peça ou a quem fala |
| [motion-voz](skills/motion-voz/SKILL.md) | Selecionar voz, conferir pronúncias, montar narração e refrões |
| [motion-revisao](skills/motion-revisao/SKILL.md) | Conferir o conteúdo e o arquivo final, revisar a galeria e o pacote |

Os [sete perfis de agentes](.codex/agents) incluem um responsável por canal, um pela voz e um pela revisão. O [caderno de direção](skills/motion-production/references/dots.md) traz ordens prontas para delegar, limites de edição e critérios de retorno. A direção central é a skill principal.

| Canal | Pergunta típica | Linguagem |
| --- | --- | --- |
| Obras por dentro | Como essa peça chegou lá em cima? | 3D Map, maquete urbana e corte |
| Fábrica em miniatura | De onde saiu a rosca do parafuso? | Battle 3D, máquinas e transformação da matéria |
| Química à vista | Por que a tinta se separou em várias cores? | Sketchbook, controle e ampliação |
| Oficina do Universo | Como uma sonda descobre para onde está apontada? | Glossy Space, luz e perspectiva |
| Minuto do Téo | Qual altura entra na área do triângulo? | Professor 2D em cenário 3D, desafio e refrão |

Consulte o [guia de canais](skills/motion-production/references/canais.md), a [lista inicial de pautas](skills/motion-production/assets/pautas.csv), a [direção de câmera](skills/motion-production/references/direcao.md) e o [guia de voz](skills/motion-production/references/voz.md).

## Instalação

Copie as cinco pastas dentro de `skills/` para o diretório de skills do seu ambiente. No Codex, uma opção por projeto é `.agents/skills/`. Para uma instalação mínima, copie só `motion-production/` inteira, incluindo referências, scripts e exemplo. Preserve versões locais alteradas antes de substituir a versão anterior.

Para usar perfis de subagentes no Codex, mantenha os arquivos TOML em `.codex/agents/` na raiz do projeto. Em outros ambientes use as instruções do caderno de direção. Os perfis não iniciam trabalhos sozinhos. Consulte as instruções de [skills](https://developers.openai.com/codex/skills/) e [subagentes](https://developers.openai.com/codex/subagents/) do Codex.

## Renderize o primeiro minuto

O [passo a passo executável](skills/motion-production/references/producao.md) usa Node.js, Playwright, Three.js, Python e FFmpeg. Inclui o [exemplo dos oito cubos](skills/motion-production/assets/exemplo) para testar a cadeia de produção sem usar créditos. Com os requisitos instalados, na raiz do clone, rode em uma pasta de saída nova.

```sh
node skills/motion-production/scripts/render.cjs skills/motion-production/assets/exemplo trabalho/v01 --prova
node skills/motion-production/scripts/render.cjs skills/motion-production/assets/exemplo trabalho/v01 --video
python skills/motion-production/scripts/conferir.py trabalho/v01/silencioso.mp4
python skills/motion-production/scripts/galeria.py --previa sessao-v01 trabalho/v01
```

A prova tem 20 imagens. A exportação gera MP4 de 1080 × 1920 a 24 fps com legendas visíveis, SRT e tempos editáveis. O montador de voz recebe gravações e mantém a matriz silenciosa. A galeria local inclui capítulos, capas e um ZIP. O uso de Higgsfield é opcional e depende de conexão, autorização e saldo no projeto. A distribuição não contém contas, vozes privadas, personagens de produção nem episódios de terceiros.

## Verificação

```sh
node --test tests/relogio.test.cjs
python tests/pacote.py
```

O primeiro teste verifica duração, pausas, timestamps e erros de marcação. O segundo confere a estrutura da distribuição, os links internos, o exemplo e os sete perfis. Complete a revisão assistindo ao MP4 final no formato de celular.

## Créditos

A organização de pauta e a divisão entre recursos gerados e animação por código têm como referência os métodos Faceless Shorts Scriptwriter e Higgsfield Code Video Pipeline V2, de [@adilinthewildtempo](https://higgsfield.ai/@adilinthewildtempo/blogs/how-to-make-viral-faceless-shorts-using-claude-code). O código, a direção por canais e o exemplo desta versão estão no repositório sob [licença MIT](LICENSE).
