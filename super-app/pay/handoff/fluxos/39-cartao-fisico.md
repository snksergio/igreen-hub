# Fluxo 39 · Cartão físico

Acompanhar a entrega, ativar o cartão que chegou e pedir outro depois de perda, roubo ou quebra.

Grupo: Cartão. 12 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 39.1 Acompanhar a entrega: Toca em Entrega, no cartão a caminho
- 39.5 Pedir outro: Perdeu o cartão, foi roubado ou quebrou
- 39.1 Acompanhar a entrega, a partir de 15.1c
- 39.5 Pedir outro, a partir de 16.1, 17.1k

## Telas e caminhos

### 39.1 · Acompanhar a entrega

Tela. [html](../telas/39.1.html), [imagem](../telas/39.1.webp)

Decisão: O cartão chegou?

- Sim: toca em "Já recebi, ativar cartão" → 39.2 Ativar o cartão
- Problema. Sem toque: Não tinha ninguém em casa → 39.1b Ninguém em casa
- Toca em "Voltar ao cartão" → 15.1c Físico a caminho (fluxo 15)

### 39.1b · Ninguém em casa

Tela. [html](../telas/39.1b.html), [imagem](../telas/39.1b.webp)

- Volta. Toca em "Ver a entrega" → 39.1 Acompanhar a entrega
- Toca em "Conferir o endereço" → 28.5 Endereço (fluxo 28)

### 39.2 · Ativar o cartão

Tela. [html](../telas/39.2.html), [imagem](../telas/39.2.webp)

Decisão: É este cartão?

- Sim: digita → 39.3 PIN do app
- Problema. Digita. Não → 39.2b Os números não conferem

### 39.2b · Os números não conferem

Tela. [html](../telas/39.2b.html), [imagem](../telas/39.2b.webp). Estado de 39.2 (85% igual). O que é novo no texto: "Não é este cartão. Digite de novo.".

- Volta. Digita de novo → 39.2 Ativar o cartão

### 39.3 · PIN do app

Tela. [html](../telas/39.3.html), [imagem](../telas/39.3.webp). Mesma estrutura de 39.2 (66% igual). O que é novo no texto: "Digite seu PIN", "Os 6 números que você usa no app", "Esqueci meu PIN", "Ativar o cartão físico", "Final 4821".

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Ativando o cartão") → 39.4 Cartão ativado
- Problema. Digita o PIN. Sim, mas não ativou (enquanto confere, diz "Ativando o cartão") → 39.3b Não ativou
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 39.3b · Não ativou

Tela. [html](../telas/39.3b.html), [imagem](../telas/39.3b.webp). Mesma estrutura de 39.1b (88% igual). O que é novo no texto: "O cartão ainda não foi ativado", "A conexão caiu antes de terminar. O virtual continua funciona…", "Tentar de novo", "Voltar ao cartão".

- Volta. Toca em "Tentar de novo" → 39.3 PIN do app
- Toca em "Voltar ao cartão" → 15.1c Físico a caminho (fluxo 15)

### 39.4 · Cartão ativado

Tela. [html](../telas/39.4.html), [imagem](../telas/39.4.webp)

- Toca em "Ver meu cartão" → 15.1 Tela do cartão (fluxo 15)
- Toca em "Trocar a senha" → 16.5 Trocar senha · nova senha (fluxo 16)

### 39.5 · Pedir outro

Tela. [html](../telas/39.5.html), [imagem](../telas/39.5.webp)

- Toca em "Continuar" → 39.6 Confira o pedido

### 39.6 · Confira o pedido

Tela. [html](../telas/39.6.html), [imagem](../telas/39.6.webp)

Decisão: Pede mesmo?

- Sim: toca em "Pedir cartão novo" → 39.7 PIN do app
- Toca em "Cancelar" → 15.1 Tela do cartão (fluxo 15)

### 39.7 · PIN do app

Tela. [html](../telas/39.7.html), [imagem](../telas/39.7.webp). Mesma estrutura de 39.3 (95% igual). O que é novo no texto: "Pedir outro cartão", "Pedir um cartão físico novo", "O final 4821 será cancelado".

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Pedindo o cartão novo") → 39.8 Cartão novo pedido
- Problema. Digita o PIN. Sim, mas não enviou (enquanto confere, diz "Pedindo o cartão novo") → 39.7b Pedido não enviado
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 39.7b · Pedido não enviado

Tela. [html](../telas/39.7b.html), [imagem](../telas/39.7b.webp). Mesma estrutura de 39.3b (94% igual). O que é novo no texto: "O pedido não foi enviado", "A conexão caiu antes de terminar. O cartão final 4821 continu…".

- Volta. Toca em "Tentar de novo" → 39.7 PIN do app
- Toca em "Voltar ao cartão" → 15.1 Tela do cartão (fluxo 15)

### 39.8 · Cartão novo pedido

Tela. [html](../telas/39.8.html), [imagem](../telas/39.8.webp). Mesma estrutura de 39.4 (67% igual). O que é novo no texto: "Cartão novo pedido", "Chega em até 7 dias úteis, no seu endereço.", "Cartão novo", "Final 6038", "Cartão antigo", "Final 4821 · cancelado" e mais 3.

- Toca em "Acompanhar a entrega" → 39.1 Acompanhar a entrega
- Toca em "Voltar ao cartão" → 15.1c Físico a caminho (fluxo 15)

## Regras

### Suposição, a validar

- **S39.1** O físico precisa ser ativado com os 4 últimos números e o PIN. Telas 39.2, 39.3, 39.4.
- **S39.2** A primeira compra é com chip e senha. Tela 39.4.
- **S39.3** A segunda via é grátis e chega em até 7 dias úteis. Telas 39.5, 39.6, 39.8.
- **S39.4** O cartão novo tem outro número e a mesma senha. Tela 39.6.

### Em aberto, é do time técnico

- **T39.1** O que a transportadora informa, e com que frequência. Telas 39.1, 39.1b.

## Cuidados

- Pedir outro cancela o atual na hora do PIN, sem volta. O virtual continua.
- Perda e roubo também passam por aqui; se a pessoa só achou que perdeu, bloquear (fluxo 16) é o caminho.
