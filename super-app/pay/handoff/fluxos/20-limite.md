# Fluxo 20 · Limite

Ajustar o limite dentro do que já foi aprovado, ou pedir um limite maior com o PIN.

Grupo: Cartão. 17 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 20.1b Carregando: Toca em Ajustar, no cartão
- 20.1b Carregando, a partir de 15.1c, 15.1, 15.3
- 20.9 Histórico de pedidos, a partir de 15.6

## Telas e caminhos

### 20.1 · Limite

Tela. [html](../telas/20.1.html), [imagem](../telas/20.1.webp)

- Toca em "Ajustar meu limite" → 20.2 Ajustar meu limite
- Como em outra tela: "Quero um limite maior Peça um valor acima de R$ 2.500,00" → 20.4
- Sem caminho desenhado: "Como funciona"

### 20.1b · Carregando

Carregando. [html](../telas/20.1b.html), [imagem](../telas/20.1b.webp)

Decisão: Os dados chegaram?

- Sim: sem toque: Carrega → 20.1 Limite
- Problema. Sem toque: Não, sem conexão → 20.1c Sem conexão

### 20.1c · Sem conexão

Tela. [html](../telas/20.1c.html), [imagem](../telas/20.1c.webp)

- Volta. Toca em "Tentar de novo" → 20.1b Carregando

### 20.2 · Ajustar meu limite

Sheet. [html](../telas/20.2.html), [imagem](../telas/20.2.webp). Atrás da sheet: 20.1.

Decisão: O valor está na faixa?

- Sim: toca em "Salvar novo limite" → 20.3 Limite ajustado
- Problema. Não → 20.2b Fora da faixa
- Problema. Sim, mas não salvou (toca em "Salvar novo limite") → 20.2c Não salvou

### 20.2b · Fora da faixa

Sheet. [html](../telas/20.2b.html), [imagem](../telas/20.2b.webp). Estado de 20.2 (86% igual). O que é novo no texto: "3.000", "Acima do máximo aprovado, de R$ 2.500,00", "Precisa de mais?", "Pedir um limite maior". Atrás da sheet: 20.1.

- Volta. Corrige o valor → 20.2 Ajustar meu limite
- Toca em "Pedir um limite maior" → 20.4 Pedir um limite maior

### 20.2c · Não salvou

Tela. [html](../telas/20.2c.html), [imagem](../telas/20.2c.webp). Estado de 20.1 (94% igual). O que é novo no texto: "Não deu para salvar. Seu limite continua o mesmo.".

- Volta. Tenta de novo (toca em "Ajustar meu limite") → 20.2 Ajustar meu limite

### 20.3 · Limite ajustado

Tela. [html](../telas/20.3.html), [imagem](../telas/20.3.webp). Estado de 20.1 (91% igual). O que é novo no texto: "1.200", "de R$ 2.000,00", "R$ 2.000,00", "Pronto: seu limite agora é R$ 2.000,00.".

- Toca em "Quero um limite maior" → 20.4 Pedir um limite maior
- Volta ao cartão (toca em o botão de ícone "Voltar") → 15.1 Tela do cartão (fluxo 15)
- Como em outra tela: "Ajustar meu limite Entre R$ 799,10 e R$ 2.500,00" → 20.2

### 20.4 · Pedir um limite maior

Tela. [html](../telas/20.4.html), [imagem](../telas/20.4.webp)

Decisão: Dá para pedir agora?

- Sim: toca em "Pedir aumento" → 20.5 PIN do app
- Problema. Valor abaixo do máximo → 20.4b Abaixo do máximo
- Desvio. Já tem um pedido → 20.4c Já tem um pedido

### 20.4b · Abaixo do máximo

Tela. [html](../telas/20.4b.html), [imagem](../telas/20.4b.webp). Estado de 20.4 (92% igual). O que é novo no texto: "2.000", "O valor precisa ser maior que R$ 2.500,00", "Para baixar o limite, use "Ajustar meu limite".".

- Volta. Aumenta o valor → 20.4 Pedir um limite maior

### 20.4c · Já tem um pedido

Tela. [html](../telas/20.4c.html), [imagem](../telas/20.4c.webp). Mesma estrutura de 20.1c (67% igual). O que é novo no texto: "Você já tem um pedido em análise", "O pedido de R$ 4.000,00 foi feito em 16/12. Para pedir outro…", "Voltar ao limite".

- Toca em "Voltar ao limite" → 20.1 Limite

### 20.5 · PIN do app

Tela. [html](../telas/20.5.html), [imagem](../telas/20.5.webp). Mesma estrutura de 20.4 (63% igual). O que é novo no texto: "Digite seu PIN", "Os 6 números que você usa no app", "Esqueci meu PIN", "R$ 4.000,00 de limite", "Pedido de aumento · hoje R$ 2.500,00".

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Enviando o pedido") → 20.6 Pedido enviado
- Problema. Digita o PIN. Sim, mas não enviou (enquanto confere, diz "Enviando o pedido") → 20.5b Pedido não enviado
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 20.5b · Pedido não enviado

Tela. [html](../telas/20.5b.html), [imagem](../telas/20.5b.webp). Mesma estrutura de 20.4c (75% igual). O que é novo no texto: "O pedido não foi enviado", "A conexão caiu antes de terminar. Seu limite continua o mesmo.", "Tentar de novo".

- Volta. Toca em "Tentar de novo" → 20.5 PIN do app
- Toca em "Voltar ao limite" → 20.1 Limite

### 20.6 · Pedido enviado

Tela. [html](../telas/20.6.html), [imagem](../telas/20.6.webp)

- Toca em "Voltar ao limite" → 20.7 Pedido em análise

### 20.7 · Pedido em análise

Tela. [html](../telas/20.7.html), [imagem](../telas/20.7.webp). Estado de 20.1 (86% igual). O que é novo no texto: "Você já tem um pedido em análise", "Pedido de aumento", "R$ 4.000,00", "Pedido em 16/12/2026", "Em análise", "Cancelar pedido".

Decisão: O pedido foi respondido?

- Ainda não: toca em "Cancelar pedido" → 20.8 Cancelar pedido
- Desvio. Sem toque: Aprovado → 20.9 Histórico de pedidos
- Problema. Sem toque: Recusado → 20.7b Aumento recusado

### 20.7b · Aumento recusado

Tela. [html](../telas/20.7b.html), [imagem](../telas/20.7b.webp). Mesma estrutura de 20.4c (88% igual). O que é novo no texto: "Desta vez não deu para aumentar", "Seu limite de R$ 2.500,00 continua igual. Pagar as faturas em…".

- Toca em "Voltar ao limite" → 20.1 Limite

### 20.8 · Cancelar pedido

Sheet. [html](../telas/20.8.html), [imagem](../telas/20.8.webp). Atrás da sheet: 20.7.

Decisão: Cancela mesmo?

- Sim: toca em "Cancelar pedido" → 20.1 Limite
- Volta. Toca em "Manter pedido" → 20.7 Pedido em análise

### 20.9 · Histórico de pedidos

Tela. [html](../telas/20.9.html), [imagem](../telas/20.9.webp). Mesma estrutura de 20.2c (73% igual). O que é novo no texto: "Seu máximo subiu para R$ 3.500,00", "Aprovamos o pedido de 18/12. Ajuste quando quiser.", "R$ 3.500,00", "Entre R$ 799,10 e R$ 3.500,00", "Peça um valor acima de R$ 3.500,00", "Pedidos de aumento" e mais 8.

- Toca em "Ajustar meu limite" → 20.2 Ajustar meu limite
- Como em outra tela: "Quero um limite maior Peça um valor acima de R$ 3.500,00" → 20.4

## Regras

### Do desenho original, ninguém confirmou

- **D20.1** Existem três números: em uso, definido pela pessoa e máximo aprovado. Tela 20.1.
- **D20.2** O ajuste vai do que já está usado até o máximo aprovado. Telas 20.2, 20.2b.
- **D20.3** Aumento é um pedido por vez. Dá para cancelar e ver o histórico. Telas 20.4c, 20.7, 20.8, 20.9.

### Suposição, a validar

- **S20.1** Baixar vale na hora; subir até o máximo pede o PIN. Telas 20.2, 20.3.
- **S20.2** A resposta do aumento sai em até 2 dias úteis. Telas 20.4, 20.6.

### Em aberto, é do time técnico

- **T20.1** Quando a pessoa pode pedir de novo depois de um não. Tela 20.7b.

## Cuidados

- "Ajustar" e "Pedir maior" são ações diferentes: a primeira usa crédito já aprovado; a segunda passa por análise.
- O menor valor possível é o que já está usado agora, então ele muda a cada compra.

## Animações com descrição própria

- **Limite que se preenche** (20.1b → 20.1): O valor corre até o número certo enquanto a barra enche. As linhas entram uma depois da outra.
- **Abrir o ajuste** (20.1 → 20.2): O sheet sobe e a tela de trás escurece, sem trocar de lugar.
- **Limite salvo** (20.2 → 20.3): O sheet desce, o valor conta até o novo limite e a barra acompanha.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
