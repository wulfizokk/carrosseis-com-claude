# Carrosséis com Claude

Carrosséis de Instagram no estilo revista, escritos e montados pelo Claude Code. Você diz o tema, ele escreve os 5 slides, monta as artes e te entrega as imagens prontas para postar.

É o molde que eu uso no [@aldimarmkt](https://www.instagram.com/aldimarmkt/).

## O que você precisa

- Um computador com Windows, Mac ou Linux.
- [Node.js](https://nodejs.org) 20 ou mais novo.
- O [Claude Code](https://claude.com/claude-code) instalado, com uma conta paga do Claude.

Não precisa saber programar.

## Como usar

1. Baixe este projeto: botão verde **Code** e depois **Download ZIP**, ou `git clone` se você souber.
2. Abra a pasta no terminal e rode `npm install`. Demora alguns minutos na primeira vez.
3. Rode `npm run exemplo` para conferir que funciona. As cinco imagens saem em `saida/exemplo/`.
4. Abra o Claude Code dentro da pasta e cole o texto de [`PROMPT.md`](PROMPT.md), trocando o que está entre colchetes.

O Claude lê o arquivo `CLAUDE.md`, que explica o molde para ele, escreve o carrossel e roda o render sozinho.

## O que sai

Cinco imagens de 1080 x 1350:

1. **Capa** com título grande e a sua foto.
2. **Três slides de conteúdo**, cada um com 7 passos numerados e um objeto por passo.
3. **Fecho** pedindo o comentário com a sua palavra.

Mais a legenda do post, no próprio arquivo do carrossel.

## Para deixar com a sua cara

- **Suas fotos:** coloque em `public/fotos/` com fundo transparente e peça ao Claude para usar. As do exemplo são silhuetas.
- **Sua cor:** peça "troca a cor de destaque para tal cor". Ela fica no topo de `src/Revista.tsx`.
- **Seu @ e cargo:** o Claude pergunta na primeira vez.

## O que tem na pasta

| Pasta | O que é |
|---|---|
| `carrosseis/` | um arquivo por carrossel; o `exemplo.json` é o modelo |
| `public/objetos/` | 90 objetos prontos para ilustrar os passos |
| `public/fotos/` | as fotos da capa e do fecho |
| `src/Revista.tsx` | o molde |
| `saida/` | as imagens renderizadas |

## Sobre as licenças

O código deste projeto é MIT: use, mude e venda os carrosséis que fizer. O render usa o [Remotion](https://www.remotion.dev), que é gratuito para pessoas e empresas pequenas e pede licença paga para empresas maiores; confira as regras deles se for o seu caso.

## Quer aprender mais

Eu mostro o bastidor de como uso IA no trabalho todo dia no [@aldimarmkt](https://www.instagram.com/aldimarmkt/).
