# Fluxo 19 · Pagar a fatura

Pagar com o saldo do Pay ou com outro banco por Pix, e a fatura paga ou em processamento.

Grupo: Cartão. 11 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 19.1b Como pagar · saldo cobre: Toca em Pagar, e o saldo cobre
- 19.1 Como pagar · saldo não cobre: Toca em Pagar, e o saldo não cobre
- 19.1b Como pagar · saldo cobre, a partir de 15.1f, 18.3b, 18.3c, 33.3
- 19.1 Como pagar · saldo não cobre, a partir de 15.1

## Telas e caminhos

### 19.1 · Como pagar · saldo não cobre

Tela. [html](../telas/19.1.html), [imagem](../telas/19.1.webp)

- Toca em "Continuar" → 19.2 Pagar com outro banco
- Toca em "Pôr dinheiro na conta" → 24.1 Depositar com Pix (fluxo 24)

### 19.1b · Como pagar · saldo cobre

Tela. [html](../telas/19.1b.html), [imagem](../telas/19.1b.webp). Estado de 19.1 (82% igual). O que é novo no texto: "Disponível R$ 650,00 · fica R$ 163,70".

- Toca em "Continuar" → 19.3 Confirme o pagamento

### 19.2 · Pagar com outro banco

Tela. [html](../telas/19.2.html), [imagem](../telas/19.2.webp)

- Toca em "Copiar código Pix" → 19.2b Código copiado

### 19.2b · Código copiado

Tela. [html](../telas/19.2b.html), [imagem](../telas/19.2b.webp). Estado de 19.2 (96% igual). O que é novo no texto: "Código Pix copiado. Agora cole no app do seu banco.".

Decisão: Pagou dentro do prazo?

- Sim: sem toque: Paga no outro banco → 19.5 Fatura paga
- Problema. Sem toque: Não, o código venceu → 19.2c Código venceu

### 19.2c · Código venceu

Tela. [html](../telas/19.2c.html), [imagem](../telas/19.2c.webp)

- Toca em "Gerar outro código" → 19.2 Pagar com outro banco
- Toca em "Voltar ao cartão" → 15.1 Tela do cartão (fluxo 15)

### 19.3 · Confirme o pagamento

Sheet. [html](../telas/19.3.html), [imagem](../telas/19.3.webp). Atrás da sheet: 19.1b.

Decisão: Confirma?

- Sim: Pagar R$ 486,30 (toca em "Pagar") → 19.4 PIN do app
- Volta. Toca em "Cancelar" → 19.1b Como pagar · saldo cobre

### 19.4 · PIN do app

Tela. [html](../telas/19.4.html), [imagem](../telas/19.4.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Pagando a fatura") → 19.5 Fatura paga
- Desvio. Digita o PIN. Sim, mas o banco demora (enquanto confere, diz "Pagando a fatura") → 19.5b Processando
- Problema. Digita o PIN. Sim, mas não pagou (enquanto confere, diz "Pagando a fatura") → 19.4b Fatura não paga
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 19.4b · Fatura não paga

Tela. [html](../telas/19.4b.html), [imagem](../telas/19.4b.webp). Mesma estrutura de 19.2c (91% igual). O que é novo no texto: "A fatura não foi paga", "A conexão caiu antes de terminar. O dinheiro não saiu do seu…", "Tentar de novo".

- Volta. Toca em "Tentar de novo" → 19.4 PIN do app
- Toca em "Voltar ao cartão" → 15.1 Tela do cartão (fluxo 15)

### 19.5 · Fatura paga

Tela. [html](../telas/19.5.html), [imagem](../telas/19.5.webp)

- Toca em "Ver comprovante" → 19.6 Comprovante
- Toca em "Voltar ao cartão" → 15.1 Tela do cartão (fluxo 15)

### 19.5b · Processando

Tela. [html](../telas/19.5b.html), [imagem](../telas/19.5b.webp). Mesma estrutura de 19.5 (71% igual). O que é novo no texto: "Estamos processando o pagamento", "da fatura de janeiro", "Situação", "Em processamento", "Avisamos por notificação quando terminar. Até lá, o comprovan…".

- Toca em "Voltar ao cartão" → 15.1 Tela do cartão (fluxo 15)

### 19.6 · Comprovante

Tela. [html](../telas/19.6.html), [imagem](../telas/19.6.webp)

- Toca em "Voltar ao cartão" → 15.1 Tela do cartão (fluxo 15)

## Regras

### Do desenho original, ninguém confirmou

- **D19.1** Paga com o saldo do Pay ou por Pix de outro banco. Sempre o valor total. Telas 19.1, 19.1b, 19.2.
- **D19.2** O pagamento pode ficar em processamento, e aí o comprovante ainda não sai. Tela 19.5b.

### Suposição, a validar

- **S19.1** O código vale até o vencimento, às 23h59. Telas 19.2, 19.2c.

### Em aberto, é do time técnico

- **T19.1** Pagamento parcial, parcelamento da fatura e pagamento antecipado existem? Não estão desenhados. Telas 19.1, 19.3.

## Cuidados

- Sem saldo (19.1), a linha do saldo aparece desligada com o motivo, e o outro banco fica escolhido.
- Por outro banco, a pessoa sai do app para pagar. Ao voltar, a tela precisa conferir se já caiu.

## Animações com descrição própria

- **PIN certo, na tela** (19.4 → 19.5): O cadeado fica no lugar e vira a espera. Nada troca de tela até o banco responder.
- **PIN errado** (19.4): Os pontos ficam vermelhos, balançam e limpam. A pessoa continua na mesma tela.
- **Código copiado** (19.2 → 19.2b): O aviso sobe perto do botão, sem sair da tela.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
