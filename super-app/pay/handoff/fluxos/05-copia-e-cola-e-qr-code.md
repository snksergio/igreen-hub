# Fluxo 5 · Copia e Cola e QR Code

Ler o QR Code ou colar o código. Quem cobra e o valor vêm do código, para conferir antes de pagar.

Grupo: Pix. 12 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 5.1 Ler QR Code: Toca em Ler QR Code, no Pix
- 5.3 Confira o pagamento, a partir de 2.1b
- 5.1 Ler QR Code, a partir de 2.1, 2.2b, 36.1, 36.2
- 5.2 Pix Copia e Cola, a partir de 2.1

## Telas e caminhos

### 5.1 · Ler QR Code

Tela. [html](../telas/5.1.html), [imagem](../telas/5.1.webp)

Decisão: O que a câmera leu?

- Pix com valor: a câmera lê: Aponta para o código → 5.3 Confira o pagamento
- Toca em "Colar código Pix" → 5.2 Pix Copia e Cola
- Desvio. A câmera lê: Pix sem valor → 5.4 QR Code sem valor
- Problema. A câmera lê: Código vencido → 5.5 Código vencido
- Problema. A câmera lê: Não é um Pix → 5.1c Não é um Pix
- Problema. Sem toque: Câmera não autorizada → 5.1b Câmera não autorizada

### 5.1b · Câmera não autorizada

Tela. [html](../telas/5.1b.html), [imagem](../telas/5.1b.webp)

- Volta. Toca em "Abrir configurações" → 5.1 Ler QR Code
- Toca em "Colar código Pix" → 5.2 Pix Copia e Cola

### 5.1c · Não é um Pix

Tela. [html](../telas/5.1c.html), [imagem](../telas/5.1c.webp). Mesma estrutura de 5.1b (76% igual). O que é novo no texto: "Esse código não é de Pix", "Ele pode ser de um site ou de outro app. Peça o QR Code do Pi…", "Ler outro código".

- Volta. Toca em "Ler outro código" → 5.1 Ler QR Code
- Toca em "Colar código Pix" → 5.2 Pix Copia e Cola

### 5.2 · Pix Copia e Cola

Tela. [html](../telas/5.2.html), [imagem](../telas/5.2.webp)

Decisão: O código está completo?

- Sim: toca em "Continuar" → 5.3 Confira o pagamento
- Problema. Não, falta um pedaço (toca em "Continuar") → 5.2b Código incompleto
- Como em outra tela: "Ler QR Code" → 5.1

### 5.2b · Código incompleto

Tela. [html](../telas/5.2b.html), [imagem](../telas/5.2b.webp). Estado de 5.2 (86% igual). O que é novo no texto: "00020126580014BR.GOV.BCB.PIX0136a1f4c2e8-7b3d-4f9a-9c21-5e8d0…", "O código está incompleto. Copie de novo, do começo ao fim.".

- Volta. Limpa e cola de novo (toca em "Limpar") → 5.2 Pix Copia e Cola

### 5.3 · Confira o pagamento

Tela. [html](../telas/5.3.html), [imagem](../telas/5.3.webp)

Decisão: O saldo cobre?

- Sim: toca em "Pagar R$ 87,40" → 5.3c PIN do app
- Problema. Não (toca em "Pagar") → 5.3b Saldo não cobre

### 5.3b · Saldo não cobre

Sheet. [html](../telas/5.3b.html), [imagem](../telas/5.3b.webp). Atrás da sheet: 5.3.

- Volta. Toca em "Agora não" → 5.3 Confira o pagamento
- Toca em "Depositar R$ 37,40" → 24.1 Depositar com Pix (fluxo 24)

### 5.3c · PIN do app

Tela. [html](../telas/5.3c.html), [imagem](../telas/5.3c.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Enviando Pix") → 5.3d QR Code pago
- Problema. Digita o PIN. Sim, mas não foi (enquanto confere, diz "Enviando Pix") → 5.3e Pix não enviado
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 5.3d · QR Code pago

Tela. [html](../telas/5.3d.html), [imagem](../telas/5.3d.webp)

- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 5.3e · Pix não enviado

Tela. [html](../telas/5.3e.html), [imagem](../telas/5.3e.webp). Mesma estrutura de 5.1c (88% igual). O que é novo no texto: "O Pix não foi enviado", "O banco do Mercado Bom Preço não respondeu. O dinheiro não sa…", "Tentar de novo", "Voltar ao Pix".

- Volta. Toca em "Tentar de novo" → 5.3c PIN do app
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 5.4 · QR Code sem valor

Tela. [html](../telas/5.4.html), [imagem](../telas/5.4.webp). Mesma estrutura de 5.3c (69% igual). O que é novo no texto: "CP", "Café da Praça", "CNPJ 45.112.908/0001-33 · QR Code sem valor", "Quanto você quer pagar?", "R$", "12" e mais 3.

- Toca em "Continuar" → 5.3 Confira o pagamento

### 5.5 · Código vencido

Tela. [html](../telas/5.5.html), [imagem](../telas/5.5.webp). Mesma estrutura de 5.1c (88% igual). O que é novo no texto: "Este código venceu", "O QR Code do Mercado Bom Preço valia até ontem, 23:59. Peça u…", "Voltar ao Pix".

- Volta. Toca em "Ler outro código" → 5.1 Ler QR Code
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

## Regras

### Confirmado

- **C5.1** O código Pix Copia e Cola começa com 0002. Tela 5.2. Fonte: padrão do Pix.

### Do desenho original, ninguém confirmou

- **D5.1** Dá para ler o QR Code pela câmera, escolher uma imagem ou colar o código. Telas 5.1, 5.2.

### Suposição, a validar

- **S5.1** Quando o código traz o valor, ele fica travado. Sem valor, a pessoa digita. Telas 5.3, 5.4.
- **S5.2** Código vencido não deixa pagar. Tela 5.5.

### Em aberto, é do time técnico

- **T5.1** O que a consulta do código devolve: quem recebe, valor, vencimento, juros, se já foi pago. Telas 5.3, 5.5.

## Cuidados

- O PIN mostra o valor e o nome que vieram do código, não os do último Pix.
- "Não é um Pix" (5.1c) mantém a câmera aberta. Código de barras lido aqui leva para Pagar boleto.
- Câmera não autorizada (5.1b) sempre oferece colar o código, além de abrir os ajustes do celular.

## Animações com descrição própria

- **QR Code lido** (5.1 → 5.3): A moldura fecha no código e a tela já é a do pagamento.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
