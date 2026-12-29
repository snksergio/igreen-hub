# Fluxo 18 · Faturas

A fatura aberta, as anteriores, o detalhe de cada uma e o envio por e-mail.

Grupo: Cartão. 15 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 18.1b Carregando: Toca em Faturas, no cartão
- 18.1b Carregando, a partir de 15.1
- 18.3 Fatura aberta, a partir de 17.1b, 17.1d, 17.1k

## Telas e caminhos

### 18.1 · Faturas · aberta

Tela. [html](../telas/18.1.html), [imagem](../telas/18.1.webp)

Decisão: Qual fatura quer ver?

- A de agora: Escolhe a de janeiro (toca em "Fatura de janeiro") → 18.3 Fatura aberta
- Toca em "Anteriores" → 18.2 Faturas · anteriores

### 18.1b · Carregando

Carregando. [html](../telas/18.1b.html), [imagem](../telas/18.1b.webp)

Decisão: Os dados chegaram?

- Sim: sem toque: Carrega → 18.1 Faturas · aberta
- Problema. Sem toque: Não, sem conexão → 18.1c Sem conexão

### 18.1c · Sem conexão

Tela. [html](../telas/18.1c.html), [imagem](../telas/18.1c.webp)

- Volta. Toca em "Tentar de novo" → 18.1b Carregando

### 18.2 · Faturas · anteriores

Tela. [html](../telas/18.2.html), [imagem](../telas/18.2.webp). Estado de 18.1 (99% igual). O texto é o mesmo, muda o estado.

Decisão: Como está a última?

- Paga: Escolhe dezembro (toca em "Dezembro") → 18.3d Fatura paga
- Desvio. Fechada → 18.2b Anteriores · fatura fechada
- Problema. Vencida → 18.2c Anteriores · fatura vencida
- Desvio. É o primeiro mês → 18.2d Anteriores · primeiro mês
- Como em outra tela: "Fatura de janeiro Aberta R$ 486 ,30 Fecha em 03/01 · vence em…" → 18.3

### 18.2b · Anteriores · fatura fechada

Tela. [html](../telas/18.2b.html), [imagem](../telas/18.2b.webp)

- Escolhe janeiro (toca em "Janeiro") → 18.3b Fatura fechada

### 18.2c · Anteriores · fatura vencida

Tela. [html](../telas/18.2c.html), [imagem](../telas/18.2c.webp). Estado de 18.2b (88% igual). O que é novo no texto: "Venceu em 10/01 · 5 dias de atraso", "Vencida".

- Escolhe janeiro (toca em "Janeiro") → 18.3c Fatura vencida

### 18.2d · Anteriores · primeiro mês

Tela. [html](../telas/18.2d.html), [imagem](../telas/18.2d.webp). Estado de 18.1 (80% igual). O que é novo no texto: "Ainda não tem faturas anteriores", "A sua primeira fecha em 03/01. Depois de fechada, ela aparece…".

- Fim do caminho, ou continua em outro fluxo

### 18.3 · Fatura aberta

Tela. [html](../telas/18.3.html), [imagem](../telas/18.3.webp)

Decisão: Como está a fatura?

- Aberta: Enviar por e-mail (toca em o botão de ícone "Enviar") → 18.4 Enviar por e-mail
- Desvio. Fechada → 18.3b Fatura fechada
- Problema. Vencida → 18.3c Fatura vencida
- Desvio. Paga → 18.3d Fatura paga

### 18.3b · Fatura fechada

Tela. [html](../telas/18.3b.html), [imagem](../telas/18.3b.webp). Estado de 18.3 (93% igual). O que é novo no texto: "Fechada", "Fechou em", "Pagar fatura", "Copiar código Pix".

- Toca em "Pagar fatura" → 19.1b Como pagar · saldo cobre (fluxo 19)
- Sem caminho desenhado: "Enviar por e-mail"

### 18.3c · Fatura vencida

Tela. [html](../telas/18.3c.html), [imagem](../telas/18.3c.webp). Estado de 18.3 (93% igual). O que é novo no texto: "Vencida", "Fechou em", "Venceu em", "Esta fatura venceu há 5 dias. Depois de 5 dias, o cartão é bl…", "Pagar fatura", "Copiar código Pix".

- Toca em "Pagar fatura" → 19.1b Como pagar · saldo cobre (fluxo 19)

### 18.3d · Fatura paga

Tela. [html](../telas/18.3d.html), [imagem](../telas/18.3d.webp). Mesma estrutura de 18.3b (68% igual). O que é novo no texto: "Fatura de dezembro", "Paga", "521", ",70", "03/12", "Venceu em" e mais 35.

- Fim do caminho, ou continua em outro fluxo

### 18.4 · Enviar por e-mail

Sheet. [html](../telas/18.4.html), [imagem](../telas/18.4.webp). Atrás da sheet: 18.5.

Decisão: O e-mail saiu?

- Sim: toca em "Enviar fatura" → 18.5 Fatura enviada
- Problema. Não, já foram muitos (toca em "Enviar fatura") → 18.5b Muitos envios
- Problema. Não, sem conexão (toca em "Enviar fatura") → 18.4b E-mail não enviado
- Sem caminho desenhado: "Trocar"

### 18.4b · E-mail não enviado

Tela. [html](../telas/18.4b.html), [imagem](../telas/18.4b.webp). Estado de 18.3 (96% igual). O que é novo no texto: "Não deu para enviar a fatura. Tente de novo.".

- Volta. Tentar de novo (toca em o botão de ícone "Enviar") → 18.4 Enviar por e-mail

### 18.5 · Fatura enviada

Tela. [html](../telas/18.5.html), [imagem](../telas/18.5.webp). Estado de 18.3 (96% igual). O que é novo no texto: "Enviamos a fatura de janeiro para marina.alves@email.com".

- Fim do caminho, ou continua em outro fluxo

### 18.5b · Muitos envios

Tela. [html](../telas/18.5b.html), [imagem](../telas/18.5b.webp). Estado de 18.3 (96% igual). O que é novo no texto: "Você já enviou 5 vezes nesta hora. Tente de novo depois das 1…".

- Fim do caminho, ou continua em outro fluxo

## Regras

### Do desenho original, ninguém confirmou

- **D18.1** Abas Aberta e Anteriores. A fatura fechada, paga ou vencida tem etiqueta própria. Telas 18.1, 18.2, 18.2b, 18.2c.
- **D18.2** Fatura aberta só permite enviar por e-mail; a fechada permite pagar e copiar o código Pix. Telas 18.3, 18.3b.
- **D18.3** Dá para enviar até 5 vezes por hora. Telas 18.4, 18.5b.

### Em aberto, é do time técnico

- **T18.1** A lista de anteriores vai até quando, e se o PDF vem do servidor. Telas 18.2, 18.4.

## Cuidados

- O total da fatura aberta ainda muda; a tela diz isso. O da fechada não muda mais.
- Os itens têm tipos diferentes: compra, estorno (abate), parcela, multa, juros e pagamento. Sinal e cor seguem o tipo.

## Animações com descrição própria

- **Troca de aba** (18.1 → 18.2): A pílula desliza até a outra aba e a lista nova entra em ordem.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
