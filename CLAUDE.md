# Instruções para o Claude Code neste projeto

Este projeto gera carrosséis de Instagram (1080 x 1350) no estilo revista. Você escreve um arquivo JSON por carrossel e roda o render. O código do molde não precisa mudar.

## Quando o usuário pedir um carrossel

1. Pergunte só o que faltar: o tema, o @ dele, o cargo que aparece no topo e a palavra do comentário no fim.
2. Copie `carrosseis/exemplo.json` para `carrosseis/<tema-curto>.json` e troque o campo `id` para o mesmo nome do arquivo.
3. Escreva os 5 slides seguindo as regras abaixo.
4. Rode `node render.mjs carrosseis/<tema-curto>.json`.
5. Abra as imagens de `saida/<id>/` com a ferramenta de leitura de imagem e confira uma por uma antes de dizer que está pronto: texto cortado, foto cobrindo título e palavra sobrando sozinha numa linha são os erros mais comuns.

## Estrutura do carrossel (5 slides)

- **Slide 1, `capa`**: `linha` (frase preta de cima), `sigla` (palavra gigante, 2 a 4 letras) e `destaque` (duas linhas curtas em itálico laranja). `rodape` são três promessas contáveis ("21 checks", "3 fases", "comece hoje").
  - Variação com palavra riscada, para não repetir o título: preencha `grande` e `riscada` e deixe `sigla` vazia. Exemplo: linha "o que muda quando", destaque ["você para de aceitar"], grande "Resposta", riscada "Vaga".
- **Slides 2, 3 e 4, `grade`**: 7 itens cada, numerados em sequência de 1 a 21. Cada item tem `texto` (uma ordem curta, até 6 palavras) e `objeto` (um PNG de `public/objetos/`) ou `cartao` (um bloco de notas com `nome` e até 4 `linhas`). `titulo` e `destaque` nomeiam a fase.
- **Slide 5, `fecho`**: `chamada` ("comente"), `palavra` (a palavra do comentário, em maiúscula), `corpo` (o que a pessoa recebe) e `rodape` (pedido de salvar e compartilhar).

## Regras de texto

- Público leigo: frase curta, verbo no começo, sem jargão.
- Não repita objeto dentro do mesmo carrossel. Veja os disponíveis com `ls public/objetos`.
- Não invente número, resultado nem depoimento. Use só o que o usuário contar.
- Varie o título de um carrossel para o outro; não comece todos com "como".
- `legenda` é o texto do post: 3 ou 4 parágrafos curtos, a chamada da palavra e até 5 hashtags.

## Fotos

- A capa e o fecho usam uma foto com fundo transparente em `public/fotos/`. As do exemplo são silhuetas: troque pelas do usuário.
- `caixa` posiciona a foto: `w` é a largura em pixels, `x` e `y` o canto de cima à esquerda. A cabeça deve começar logo abaixo do título (perto de y = 575 na capa e y = 670 no fecho).
- Se a foto tiver fundo liso e claro, não precisa recortar: basta o fundo ter a cor do papel (`#EFEFED`).

## Cores e fontes

Ficam no topo de `src/Revista.tsx`: `PAPEL`, `TINTA` e `ACENTO`. Troque `ACENTO` para a cor da marca do usuário se ele pedir.
