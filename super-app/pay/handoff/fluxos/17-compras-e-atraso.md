# Fluxo 17 · Compras e atraso

O detalhe de uma compra em cada situação e o que muda quando a fatura atrasa.

Grupo: Cartão. 21 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 17.1g Carregando: Toca numa compra do cartão
- 17.2 Bloqueado por atraso: Abre o cartão com a fatura vencida
- 17.5b Cartão liberado, a partir de 13.1g
- 17.1k Contestação aceita, a partir de 13.1g
- 17.2 Bloqueado por atraso, a partir de 15.1e
- 17.1g Carregando, a partir de 15.1, 15.6

## Telas e caminhos

### 17.1 · Compra pendente

Tela. [html](../telas/17.1.html), [imagem](../telas/17.1.webp)

Decisão: A pessoa reconhece a compra?

- Sim: Trocar a categoria (toca em o botão de ícone "Trocar") → 17.1e Trocar categoria
- Problema. Não (toca em "Não reconheço") → 17.1i Não reconheço a compra

### 17.1b · Na fatura

Tela. [html](../telas/17.1b.html), [imagem](../telas/17.1b.webp). Mesma estrutura de 17.1 (79% igual). O que é novo no texto: "Eletroposto iGreen", "64", ",90", "Na fatura", "Transporte", "15/12/2026 · 18:40" e mais 3.

- Toca em "Ver a fatura de janeiro" → 18.3 Fatura aberta (fluxo 18)
- Como em outra tela: "Não reconheço esta compra Bloqueie o cartão e fale com a gente" → 17.1i
- Sem caminho desenhado: "Trocar a categoria Transporte"

### 17.1c · Estornada

Tela. [html](../telas/17.1c.html), [imagem](../telas/17.1c.webp). Mesma estrutura de 17.1b (66% igual). O que é novo no texto: "Loja Casa Bela", "valor estornado", "Estornada", "Compras", "12/12/2026 · 11:20", "Estornada em" e mais 2.

- Fim do caminho, ou continua em outro fluxo
- Sem caminho desenhado: "Trocar a categoria Compras"

### 17.1d · Parcelada

Tela. [html](../telas/17.1d.html), [imagem](../telas/17.1d.webp). Mesma estrutura de 17.1c (62% igual). O que é novo no texto: "Eletro Lar", "300", ",00", "6x de R$ 50,00 sem juros · parcelado pela loja", "Parcela 2 de 6", "25/11/2026 · 17:48" e mais 14.

- Toca em "Ver a fatura de janeiro" → 18.3 Fatura aberta (fluxo 18)

### 17.1e · Trocar categoria

Sheet. [html](../telas/17.1e.html), [imagem](../telas/17.1e.webp). Atrás da sheet: 17.1.

- Toca em "Trocar para Pet" → 17.1f Categoria trocada
- Toca em "Criar categoria" → 22.3 Nova categoria (fluxo 22)

### 17.1f · Categoria trocada

Tela. [html](../telas/17.1f.html), [imagem](../telas/17.1f.webp). Estado de 17.1 (86% igual). O que é novo no texto: "Pet", "Categoria · trocada por você", "Agora em Pet", "Desfazer".

- Volta. Toca em "Desfazer" → 17.1 Compra pendente
- Sem caminho desenhado: "Trocar a categoria Pet"

### 17.1g · Carregando

Carregando. [html](../telas/17.1g.html), [imagem](../telas/17.1g.webp)

Decisão: Como está a compra?

- Desvio. Sem toque: Já entrou na fatura → 17.1b Na fatura
- Desvio. Sem toque: Estornada → 17.1c Estornada
- Desvio. Sem toque: Parcelada → 17.1d Parcelada
- Pendente: sem toque: Carrega → 17.1 Compra pendente
- Problema. Sem toque: Sem conexão → 17.1h Sem conexão

### 17.1h · Sem conexão

Tela. [html](../telas/17.1h.html), [imagem](../telas/17.1h.webp)

- Volta. Toca em "Tentar de novo" → 17.1g Carregando

### 17.1i · Não reconheço a compra

Sheet. [html](../telas/17.1i.html), [imagem](../telas/17.1i.webp). Atrás da sheet: 17.1.

- Volta. Toca em "Eu reconheço a compra" → 17.1 Compra pendente
- Toca em "Bloquear e contestar" → 17.1j Contestação aberta

### 17.1j · Contestação aberta

Tela. [html](../telas/17.1j.html), [imagem](../telas/17.1j.webp)

Decisão: A contestação foi aceita?

- Sem toque: Sim, em alguns dias → 17.1k Contestação aceita
- Problema. Sem toque: Não → 17.1l Contestação não aceita
- Toca em "Voltar ao cartão" → 15.1d Bloqueado por você (fluxo 15)

### 17.1k · Contestação aceita

Tela. [html](../telas/17.1k.html), [imagem](../telas/17.1k.webp). Mesma estrutura de 17.1j (74% igual). O que é novo no texto: "Contestação aceita", "O valor volta", "Na fatura de janeiro", "Segue bloqueado", "Peça outro cartão: alguém pode ter os dados deste.", "Pedir outro cartão" e mais 1.

- Toca em "Pedir outro cartão" → 39.5 Pedir outro (fluxo 39)
- Toca em "Ver a fatura de janeiro" → 18.3 Fatura aberta (fluxo 18)

### 17.1l · Contestação não aceita

Tela. [html](../telas/17.1l.html), [imagem](../telas/17.1l.webp). Mesma estrutura de 17.1j (81% igual). O que é novo no texto: "A compra foi mantida", "no Supermercado Bom Preço", "Motivo", "A loja comprovou a venda", "Fatura", "Janeiro · vence em 10/01" e mais 3.

- Toca em "Falar com a gente" → 32.2 Fale conosco (fluxo 32)
- Toca em "Ver a compra" → 17.1b Na fatura

### 17.2 · Bloqueado por atraso

Sheet. [html](../telas/17.2.html), [imagem](../telas/17.2.webp). Atrás da sheet: 15.1e.

- Toca em "Entenda a multa e os juros" → 17.3 Multa e juros
- Toca em "Agora não" → 15.1e Em atraso (fluxo 15)
- Sem caminho desenhado: "Pagar R$ 521,70"

### 17.3 · Multa e juros

Tela. [html](../telas/17.3.html), [imagem](../telas/17.3.webp)

- Pagar R$ 521,70 (toca em "Pagar") → 17.3b Como pagar

### 17.3b · Como pagar

Tela. [html](../telas/17.3b.html), [imagem](../telas/17.3b.webp)

- Toca em "Continuar" → 17.3c Confirme o pagamento

### 17.3c · Confirme o pagamento

Sheet. [html](../telas/17.3c.html), [imagem](../telas/17.3c.webp). Atrás da sheet: 17.3b.

Decisão: Confirma?

- Sim: Pagar R$ 521,70 (toca em "Pagar") → 17.3d PIN do app
- Volta. Toca em "Cancelar" → 17.3b Como pagar

### 17.3d · PIN do app

Tela. [html](../telas/17.3d.html), [imagem](../telas/17.3d.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Pagando a fatura") → 17.4 Fatura paga, cartão bloqueado
- Problema. Digita o PIN. Sim, mas não pagou (enquanto confere, diz "Pagando a fatura") → 17.3e Fatura não paga
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 17.3e · Fatura não paga

Tela. [html](../telas/17.3e.html), [imagem](../telas/17.3e.webp). Mesma estrutura de 17.1h (62% igual). O que é novo no texto: "A fatura não foi paga", "A conexão caiu antes de terminar. O dinheiro não saiu do seu…", "Voltar ao cartão".

- Volta. Toca em "Tentar de novo" → 17.3d PIN do app
- Toca em "Voltar ao cartão" → 15.1e Em atraso (fluxo 15)

### 17.4 · Fatura paga, cartão bloqueado

Tela. [html](../telas/17.4.html), [imagem](../telas/17.4.webp). Mesma estrutura de 17.1k (64% igual). O que é novo no texto: "Fatura paga", "521", ",70", "Fatura de dezembro · paga em 16/12/2026 às 09:40", "O cartão segue bloqueado", "O físico e o virtual, até o pagamento ser confirmado" e mais 3.

- Toca em "Voltar ao cartão" → 17.5 Depois de pagar
- Sem caminho desenhado: "Ver comprovante"

### 17.5 · Depois de pagar

Tela. [html](../telas/17.5.html), [imagem](../telas/17.5.webp)

- Sem toque: O pagamento é confirmado → 17.5b Cartão liberado
- Como em outra tela: "Faturas" → 18.1b, "Mais" → 15.3, "Ver análise" → 21.1c
- Sem caminho desenhado: "Pagar", "Ver todas as compras"

### 17.5b · Cartão liberado

Tela. [html](../telas/17.5b.html), [imagem](../telas/17.5b.webp). Estado de 17.5 (81% igual). O que é novo no texto: "Ver dados", "Bloquear", "Limite disponível", "Ajustar", "R$ 1.689,43", "de R$ 2.500,00" e mais 1.

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Bloquear" → 16.1, "Ajustar" → 20.1b

## Regras

### Do desenho original, ninguém confirmou

- **D17.1** Compra pode estar aprovada, na fatura, estornada ou parcelada. Telas 17.1, 17.1b, 17.1c, 17.1d.
- **D17.2** Com mais de 5 dias de atraso, o cartão é bloqueado. Telas 17.2, 17.3.
- **D17.3** Multa de 2% e juros de 1% ao mês entram na próxima fatura. Telas 17.3, 17.5.

### Suposição, a validar

- **S17.1** Depois de pagar, o cartão volta em até 2 dias úteis. O desenho original dizia "N dias". Telas 17.2, 17.4, 17.5.
- **S17.2** Contestar uma compra bloqueia o cartão na hora. Telas 17.1i, 17.1j.

### Em aberto, é do time técnico

- **T17.1** Prazos e etapas da contestação de compra, que seguem a bandeira do cartão. Telas 17.1j, 17.1k, 17.1l.
- **T17.2** Os juros contam por dia? A conta da tela usa 6 dias. Tela 17.3.

## Cuidados

- Pagar a fatura vencida não desbloqueia na hora: a 17.4 e a 17.5 mostram "bloqueado até confirmar".
- O cartão liberado (17.5b) chega sozinho, por notificação ou ao abrir a tela.
- Contestar compra do cartão é outro processo, diferente de contestar Pix (fluxo 34).
