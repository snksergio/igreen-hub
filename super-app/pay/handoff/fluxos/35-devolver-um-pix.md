# Fluxo 35 · Devolver um Pix

Mandar de volta um Pix recebido, inteiro ou em parte, em até 90 dias.

Grupo: Pix. 14 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 35.1 Quanto devolver: Toca em Devolver, no Pix recebido
- 35.1e Passou de 90 dias: Toca em Devolver num Pix de setembro
- 35.6 Pix recebido, já devolvido: Abre de novo o Pix que devolveu
- 35.1 Quanto devolver, a partir de 12.4, 24.8

## Telas e caminhos

### 35.1 · Quanto devolver

Tela. [html](../telas/35.1.html), [imagem](../telas/35.1.webp)

Decisão: Quanto vai devolver?

- Tudo: toca em "Continuar" → 35.2 Confira a devolução
- Desvio. Uma parte → 35.1b Uma parte
- Problema. O saldo não cobre (toca em "Continuar") → 35.1d Saldo não cobre

### 35.1b · Uma parte

Tela. [html](../telas/35.1b.html), [imagem](../telas/35.1b.webp). Mesma estrutura de 35.1 (75% igual). O que é novo no texto: "40".

Decisão: O valor cabe no que recebeu?

- Sim: toca em "Continuar" → 35.2b De uma parte
- Problema. Não, passou → 35.1c Mais do que recebeu

### 35.1c · Mais do que recebeu

Tela. [html](../telas/35.1c.html), [imagem](../telas/35.1c.webp). Estado de 35.1b (96% igual). O que é novo no texto: "150", "Você recebeu R$ 120,00. Esse é o máximo".

- Volta. Baixa o valor → 35.1b Uma parte

### 35.1d · Saldo não cobre

Sheet. [html](../telas/35.1d.html), [imagem](../telas/35.1d.webp). Atrás da sheet: 35.1.

- Volta. Toca em "Agora não" → 35.1 Quanto devolver
- Toca em "Depositar R$ 40,00" → 24.1 Depositar com Pix (fluxo 24)

### 35.1e · Passou de 90 dias

Sheet. [html](../telas/35.1e.html), [imagem](../telas/35.1e.webp). Mesma estrutura de 35.1d (72% igual). O que é novo no texto: "Esse Pix passou de 90 dias", "A devolução só vale nesse prazo. Se você quer mandar o valor…", "Fazer um Pix". Atrás da sheet: 12.4.

- Toca em "Fazer um Pix" → 2.2 Para quem (fluxo 2)
- Toca em "Agora não" → 12.1 Extrato (fluxo 12)

### 35.2 · Confira a devolução

Tela. [html](../telas/35.2.html), [imagem](../telas/35.2.webp)

- Toca em "Devolver R$ 120,00" → 35.3 PIN do app

### 35.2b · De uma parte

Tela. [html](../telas/35.2b.html), [imagem](../telas/35.2b.webp). Estado de 35.2 (95% igual). O que é novo no texto: "40", "Saldo do Pay · fica R$ 110,00", "Devolver R$ 40,00".

- Toca em "Devolver R$ 40,00" → 35.3 PIN do app

### 35.3 · PIN do app

Tela. [html](../telas/35.3.html), [imagem](../telas/35.3.webp). Mesma estrutura de 35.1b (68% igual). O que é novo no texto: "Digite seu PIN", "Os 6 números que você usa no app", "Esqueci meu PIN", "Devolução de Pix", "para Marcos Lima · Banco Horizonte".

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Devolvendo o Pix") → 35.4 Pix devolvido
- Desvio. Digita o PIN. Sim, e era uma parte (enquanto confere, diz "Devolvendo o Pix") → 35.4b Devolveu uma parte
- Problema. Digita o PIN. Sim, mas não devolveu (enquanto confere, diz "Devolvendo o Pix") → 35.4c Não foi devolvido
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 35.4 · Pix devolvido

Tela. [html](../telas/35.4.html), [imagem](../telas/35.4.webp)

- Toca em "Ver comprovante" → 35.5 Comprovante
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 35.4b · Devolveu uma parte

Tela. [html](../telas/35.4b.html), [imagem](../telas/35.4b.webp). Estado de 35.4 (89% igual). O que é novo no texto: "40", "Valor recebido", "R$ 120,00", "Já devolvido", "R$ 40,00", "Dá para devolver mais, até R$ 80,00, até 15/03/2027.".

- Toca em "Ver comprovante" → 35.5b De uma parte
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 35.4c · Não foi devolvido

Tela. [html](../telas/35.4c.html), [imagem](../telas/35.4c.webp)

- Volta. Toca em "Tentar de novo" → 35.3 PIN do app
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 35.5 · Comprovante

Tela. [html](../telas/35.5.html), [imagem](../telas/35.5.webp)

- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 35.5b · De uma parte

Tela. [html](../telas/35.5b.html), [imagem](../telas/35.5b.webp). Estado de 35.5 (99% igual). O que é novo no texto: "40".

- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 35.6 · Pix recebido, já devolvido

Tela. [html](../telas/35.6.html), [imagem](../telas/35.6.webp)

- Toca em "Ver comprovante da devolução" → 35.5 Comprovante

## Regras

### Confirmado

- **C35.1** Um Pix recebido pode ser devolvido inteiro ou em parte, em até 90 dias. Telas 35.1, 35.1b, 35.1e. Fonte: manual do Pix, Banco Central.
- **C35.2** O máximo é o que foi recebido, somando as devoluções já feitas. Telas 35.1c, 35.4b. Fonte: manual do Pix, Banco Central.

### Em aberto, é do time técnico

- **T35.1** O Pix original guarda a lista de devoluções. Tela 35.6.

## Cuidados

- Devolver não é fazer um Pix novo: usa o número do Pix recebido e quem recebe vê "devolução".
- O campo já vem com o valor inteiro; "uma parte" é escolha.
