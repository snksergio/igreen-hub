# Fluxo 10 · Pagar boleto

Ler ou digitar o código de barras, conferir e pagar com o PIN.

Grupo: Colocar e tirar dinheiro. 12 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 10.1 Ler o código de barras: Toca em Pagar boleto
- 10.1 Ler o código de barras, a partir de 23.1, 36.9d, 41.7b

## Telas e caminhos

### 10.1 · Ler o código de barras

Tela. [html](../telas/10.1.html), [imagem](../telas/10.1.webp)

Decisão: A câmera leu o código?

- Sim: a câmera lê: Aponta para o código → 10.3 Confira o boleto
- Toca em "Digitar o código" → 10.2 Digitar o código
- Problema. Sem toque: Câmera não autorizada → 10.1b Câmera não autorizada

### 10.1b · Câmera não autorizada

Tela. [html](../telas/10.1b.html), [imagem](../telas/10.1b.webp)

- Volta. Toca em "Abrir configurações" → 10.1 Ler o código de barras
- Toca em "Digitar o código" → 10.2 Digitar o código

### 10.2 · Digitar o código

Tela. [html](../telas/10.2.html), [imagem](../telas/10.2.webp)

Decisão: Os 47 números estão certos?

- Sim: toca em "Continuar" → 10.3 Confira o boleto
- Problema. Não, faltam números (toca em "Continuar") → 10.2b Código errado
- Sem caminho desenhado: "Ler código de barras"

### 10.2b · Código errado

Tela. [html](../telas/10.2b.html), [imagem](../telas/10.2b.webp). Estado de 10.2 (83% igual). O que é novo no texto: "34191.79001 01043.510047 91020.150008 7 9876000001", "Faltam 4 números. Confira o código inteiro.", "43 de 47".

- Volta. Completa o código → 10.2 Digitar o código

### 10.3 · Confira o boleto

Tela. [html](../telas/10.3.html), [imagem](../telas/10.3.webp)

Decisão: Dá para pagar agora?

- Sim: Pagar R$ 134,90 (toca em "Pagar") → 10.4 PIN do app
- Desvio. Sim, com multa → 10.3b Boleto vencido
- Desvio. Já foi pago → 10.3c Boleto já pago
- Problema. Falta saldo (toca em "Pagar") → 10.3d Saldo não cobre

### 10.3b · Boleto vencido

Tela. [html](../telas/10.3b.html), [imagem](../telas/10.3b.webp). Mesma estrutura de 10.3 (70% igual). O que é novo no texto: "137", ",87", "Quinta, 10/12/2026", "Valor do boleto", "R$ 134,90", "Multa e juros" e mais 4.

- Toca em "Pagar R$ 137,87" → 10.4 PIN do app

### 10.3c · Boleto já pago

Tela. [html](../telas/10.3c.html), [imagem](../telas/10.3c.webp). Mesma estrutura de 10.1b (82% igual). O que é novo no texto: "Este boleto já foi pago", "Você pagou em 14/12, às 09:10, por este app. Nenhum valor sai…", "Ver comprovante", "Ler outro boleto".

- Toca em "Ler outro boleto" → 10.1 Ler o código de barras
- Sem caminho desenhado: "Ver comprovante"

### 10.3d · Saldo não cobre

Sheet. [html](../telas/10.3d.html), [imagem](../telas/10.3d.webp). Atrás da sheet: 10.3.

- Volta. Toca em "Agora não" → 10.3 Confira o boleto
- Toca em "Depositar R$ 44,90" → 24.1 Depositar com Pix (fluxo 24)

### 10.4 · PIN do app

Tela. [html](../telas/10.4.html), [imagem](../telas/10.4.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Pagando o boleto") → 10.5 Boleto pago
- Problema. Digita o PIN. Sim, mas não pagou (enquanto confere, diz "Pagando o boleto") → 10.4b Boleto não pago
- Desvio. Digita o PIN. Sim, mas passou das 22h (enquanto confere, diz "Pagando o boleto") → 10.4c Pago depois das 22h
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 10.4b · Boleto não pago

Tela. [html](../telas/10.4b.html), [imagem](../telas/10.4b.webp). Mesma estrutura de 10.1b (74% igual). O que é novo no texto: "O boleto não foi pago", "O banco que emitiu o boleto não respondeu. O dinheiro não sai…", "Tentar de novo", "Voltar ao início".

- Volta. Toca em "Tentar de novo" → 10.4 PIN do app
- Toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)

### 10.4c · Pago depois das 22h

Tela. [html](../telas/10.4c.html), [imagem](../telas/10.4c.webp)

- Toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)

### 10.5 · Boleto pago

Tela. [html](../telas/10.5.html), [imagem](../telas/10.5.webp). Mesma estrutura de 10.4c (66% igual). O que é novo no texto: "Boleto pago", "para Escola Raio de Sol · hoje, 14:25", "CNPJ", "23.456.789/0001-10", "18/12/2026", "Pago com" e mais 4.

- Toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)

## Regras

### Do desenho original, ninguém confirmou

- **D10.1** O código digitado tem até 48 números. Telas 10.2, 10.2b.

### Suposição, a validar

- **S10.1** Pago até as 22h, quem cobra recebe hoje. Depois, no próximo dia útil. Telas 10.3, 10.4c.
- **S10.2** Boleto vencido pode ser pago, com multa e juros já somados. Tela 10.3b.

### Em aberto, é do time técnico

- **T10.1** O que a consulta do boleto devolve: valor atualizado, multa, juros, vencimento, já pago. Telas 10.3, 10.3b, 10.3c.

## Cuidados

- A câmera do boleto funciona em pé e deitada: o código é largo e a tela sugere deitar o celular.
- O valor da conferência é o atualizado na hora, que pode ser diferente do impresso.
- Boleto já pago (10.3c) não leva ao PIN.
