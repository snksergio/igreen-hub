# Fluxo 11 · Transferir com TED

No mesmo ritmo do Pix: os dados do banco, o valor, a revisão e o comprovante.

Grupo: Colocar e tirar dinheiro. 10 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 11.1 Para quem: Toca em Transferir
- 11.1 Para quem, a partir de 2.2b, 23.1, 26.3c, 33.3

## Telas e caminhos

### 11.1 · Para quem

Tela. [html](../telas/11.1.html), [imagem](../telas/11.1.webp)

Decisão: O CPF existe?

- Sim: toca em "Continuar" → 11.2 Quanto
- Problema. Não (toca em "Continuar") → 11.1b CPF não confere

### 11.1b · CPF não confere

Tela. [html](../telas/11.1b.html), [imagem](../telas/11.1b.webp). Estado de 11.1 (94% igual). O que é novo no texto: "318.604.775-21", "Esse CPF não existe. Confira os números.".

- Volta. Corrige o CPF → 11.1 Para quem

### 11.2 · Quanto

Tela. [html](../telas/11.2.html), [imagem](../telas/11.2.webp)

Decisão: O saldo cobre?

- Sim: toca em "Continuar" → 11.3 Confira a TED
- Problema. Não → 11.2b Saldo não cobre
- Sem caminho desenhado: "Trocar"

### 11.2b · Saldo não cobre

Tela. [html](../telas/11.2b.html), [imagem](../telas/11.2b.webp). Estado de 11.2 (96% igual). O que é novo no texto: "400", "Faltam R$ 250,00 no saldo".

- Volta. Muda o valor → 11.2 Quanto

### 11.3 · Confira a TED

Tela. [html](../telas/11.3.html), [imagem](../telas/11.3.webp)

Decisão: Ainda cai hoje?

- Sim: Transferir R$ 100,00 (toca em "Transferir") → 11.3c PIN do app
- Desvio. Não, passou das 17h → 11.3b Depois das 17h

### 11.3b · Depois das 17h

Tela. [html](../telas/11.3b.html), [imagem](../telas/11.3b.webp). Estado de 11.3 (91% igual). O que é novo no texto: "Amanhã, quinta, 17/12", "Passou das 17h. A TED sai amanhã às 8h e o valor já fica sepa…".

- Transferir R$ 100,00 (toca em "Transferir") → 11.3c PIN do app

### 11.3c · PIN do app

Tela. [html](../telas/11.3c.html), [imagem](../telas/11.3c.webp). Mesma estrutura de 11.2 (63% igual). O que é novo no texto: "Digite seu PIN", "Os 6 números que você usa no app", "Esqueci meu PIN", "R$ 100,00 · TED", "Pedro Alves · Nubank".

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Enviando a TED") → 11.4 TED enviada
- Problema. Digita o PIN. Sim, mas não enviou (enquanto confere, diz "Enviando a TED") → 11.4b TED não enviada
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 11.4 · TED enviada

Tela. [html](../telas/11.4.html), [imagem](../telas/11.4.webp)

Decisão: O outro banco aceitou?

- Sim: toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)
- Problema. Sem toque: Não, devolveu → 11.4c TED devolvida

### 11.4b · TED não enviada

Tela. [html](../telas/11.4b.html), [imagem](../telas/11.4b.webp)

- Volta. Toca em "Tentar de novo" → 11.3c PIN do app
- Toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)

### 11.4c · TED devolvida

Tela. [html](../telas/11.4c.html), [imagem](../telas/11.4c.webp). Mesma estrutura de 11.4b (91% igual). O que é novo no texto: "A TED voltou", "O Nubank não achou a conta de Pedro Alves. Os R$ 100,00 já es…", "Corrigir os dados".

- Toca em "Corrigir os dados" → 11.1 Para quem
- Toca em "Voltar ao início" → 23.1 Home com o convite (fluxo 23)

## Regras

### Do desenho original, ninguém confirmou

- **D11.1** A TED pede banco, agência, conta, CPF e nome. Tela 11.1.

### Suposição, a validar

- **S11.1** Feita até as 17h, cai hoje. Depois, sai no dia seguinte às 8h e o valor já fica separado. Telas 11.2, 11.3b.
- **S11.2** TED devolvida volta para o saldo. Tela 11.4c.

### Em aberto, é do time técnico

- **T11.1** Horário real de corte e o que vale em fim de semana e feriado. Tela 11.3b.

## Cuidados

- A 11.3b aparece antes do PIN: a pessoa sabe que o valor sai do saldo hoje e chega amanhã.
- A devolução (11.4c) chega depois, por notificação, não na sequência do envio.
