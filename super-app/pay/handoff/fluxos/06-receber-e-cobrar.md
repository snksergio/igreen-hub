# Fluxo 6 · Receber e cobrar

Receber com o QR da chave, ou cobrar com um Pix que vence ou com um boleto.

Grupo: Pix. 16 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 6.2 Cobrar: Toca em Cobrar, no Pix
- 6.8b Carregando: Toca em Minhas cobranças
- 6.1 Receber: Toca em Receber, no Pix
- 6.1 Receber, a partir de 2.1
- 6.2 Cobrar, a partir de 2.1
- 6.4b Cobrança paga, a partir de 13.1

## Telas e caminhos

### 6.1 · Receber

Tela. [html](../telas/6.1.html), [imagem](../telas/6.1.webp)

- Toca em "Pedir um valor" → 6.3 Cobrança Pix

### 6.2 · Cobrar

Tela. [html](../telas/6.2.html), [imagem](../telas/6.2.webp)

Decisão: Como a pessoa quer cobrar?

- Com Pix: toca em "Pix com QR Code" → 6.3 Cobrança Pix
- Toca em "Boleto" → 6.5 Boleto · os dados
- Toca em "Minhas cobranças" → 6.8b Carregando

### 6.3 · Cobrança Pix

Tela. [html](../telas/6.3.html), [imagem](../telas/6.3.webp)

Decisão: O código foi gerado?

- Sim: toca em "Gerar QR Code" → 6.4 Cobrança criada
- Problema. Não gerou (toca em "Gerar QR Code") → 6.3b QR Code não gerado

### 6.3b · QR Code não gerado

Tela. [html](../telas/6.3b.html), [imagem](../telas/6.3b.webp). Estado de 6.3 (93% igual). O que é novo no texto: "Não deu para gerar o QR Code. Tente de novo.".

- Volta. Tentar de novo (toca em "Gerar QR Code") → 6.3 Cobrança Pix

### 6.4 · Cobrança criada

Tela. [html](../telas/6.4.html), [imagem](../telas/6.4.webp)

Decisão: Alguém pagou?

- Sim: sem toque: Espera o pagamento → 6.4b Cobrança paga
- Problema. Sem toque: Não, e o prazo passou → 6.4c Cobrança venceu
- Toca em "Cancelar cobrança" → 6.4d Cancelar a cobrança

### 6.4b · Cobrança paga

Tela. [html](../telas/6.4b.html), [imagem](../telas/6.4b.webp)

- Toca em "Ver no extrato" → 12.1b Carregando (fluxo 12)
- Toca em "Fazer outra cobrança" → 6.2 Cobrar

### 6.4c · Cobrança venceu

Tela. [html](../telas/6.4c.html), [imagem](../telas/6.4c.webp)

- Toca em "Cobrar de novo" → 6.3 Cobrança Pix
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 6.4d · Cancelar a cobrança

Sheet. [html](../telas/6.4d.html), [imagem](../telas/6.4d.webp). Atrás da sheet: 6.4.

- Volta. Toca em "Manter cobrança" → 6.4 Cobrança criada
- Toca em "Cancelar cobrança" → 6.8 Minhas cobranças

### 6.5 · Boleto · os dados

Tela. [html](../telas/6.5.html), [imagem](../telas/6.5.webp)

Decisão: O CPF existe?

- Sim: toca em "Continuar" → 6.6 Boleto · confira
- Problema. Não (toca em "Continuar") → 6.5b CPF não confere

### 6.5b · CPF não confere

Tela. [html](../telas/6.5b.html), [imagem](../telas/6.5b.webp). Estado de 6.5 (94% igual). O que é novo no texto: "052.417.893-06", "Esse CPF não existe. Confira os números.".

- Volta. Corrige o CPF → 6.5 Boleto · os dados

### 6.6 · Boleto · confira

Tela. [html](../telas/6.6.html), [imagem](../telas/6.6.webp)

- Toca em "Criar cobrança" → 6.7 Boleto criado

### 6.7 · Boleto criado

Tela. [html](../telas/6.7.html), [imagem](../telas/6.7.webp)

- Fecha (toca em o botão de ícone "Fechar") → 2.1 Área Pix (fluxo 2)

### 6.8 · Minhas cobranças

Tela. [html](../telas/6.8.html), [imagem](../telas/6.8.webp). Estado de 6.2 (95% igual). O texto é o mesmo, muda o estado.

- Escolhe a do Thiago (toca em "Pix · R$ 120") → 6.4 Cobrança criada
- Como em outra tela: "Pix com QR Code Cai na hora. Vale de 30 minutos a 7 dias" → 6.3
- Sem caminho desenhado: "Boleto Pagam no banco, na lotérica ou por Pix"

### 6.8b · Carregando

Carregando. [html](../telas/6.8b.html), [imagem](../telas/6.8b.webp)

Decisão: Os dados chegaram?

- Desvio. Sem toque: Sim, mas nunca cobrou → 6.8d Nenhuma cobrança
- Sim: sem toque: Carrega → 6.8 Minhas cobranças
- Problema. Sem toque: Não, sem conexão → 6.8c Sem conexão

### 6.8c · Sem conexão

Tela. [html](../telas/6.8c.html), [imagem](../telas/6.8c.webp)

- Volta. Toca em "Tentar de novo" → 6.8b Carregando

### 6.8d · Nenhuma cobrança

Tela. [html](../telas/6.8d.html), [imagem](../telas/6.8d.webp). Mesma estrutura de 6.8 (73% igual). O que é novo no texto: "Você ainda não cobrou ninguém", "Crie um QR Code ou um boleto e acompanhe aqui quem já pagou.", "Criar uma cobrança".

- Toca em "Criar uma cobrança" → 6.2 Cobrar

## Regras

### Do desenho original, ninguém confirmou

- **D6.1** A cobrança Pix vale 30 minutos, 1 hora, 24 horas ou 7 dias. Telas 6.3, 6.4.
- **D6.2** O boleto pede CPF, nome, descrição, valor e vencimento. Tela 6.5.

### Suposição, a validar

- **S6.1** O boleto aceita pagamento até 30 dias depois do vencimento, com multa e juros. Tela 6.6.
- **S6.2** Cancelar para o código na hora. Se alguém já pagou, o valor fica com quem cobrou. Tela 6.4d.

### Em aberto, é do time técnico

- **T6.1** Como o app fica sabendo que a cobrança foi paga com a tela aberta. Telas 6.4, 6.4b.
- **T6.2** O QR Code é gerado no app ou vem pronto do servidor. Telas 6.1, 6.4, 6.3b.

## Cuidados

- O QR Code fica sempre preto sobre branco, em qualquer tema, senão a câmera não lê.
- A 6.4 fica aberta esperando: ela mesma vira "paga" (6.4b) ou "venceu" (6.4c), sem a pessoa tocar.

## Animações com descrição própria

- **Campo com erro** (6.5 → 6.5b): O campo balança de leve e o motivo abre logo abaixo dele.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
