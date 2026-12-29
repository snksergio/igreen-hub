# Fluxo 29 · Conta e cartões

Os dados da conta com o comprovante de titularidade, e a criação de um cartão virtual.

Grupo: Conta e ajuda. 10 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 29.1b Carregando: Toca em Dados da conta
- 29.3 Adicionar cartão: Toca em Adicionar cartão
- 29.1b Carregando, a partir de 27.4

## Telas e caminhos

### 29.1 · Dados da conta

Tela. [html](../telas/29.1.html), [imagem](../telas/29.1.webp)

Decisão: O PDF foi gerado?

- Sim: toca em "Comprovante de titularidade" → 29.2 Comprovante de titularidade
- Problema. Não (toca em "Comprovante de titularidade") → 29.2b PDF não gerado

### 29.1b · Carregando

Carregando. [html](../telas/29.1b.html), [imagem](../telas/29.1b.webp)

Decisão: Os dados chegaram?

- Sim: sem toque: Carrega → 29.1 Dados da conta
- Problema. Sem toque: Não, sem conexão → 29.1c Sem conexão

### 29.1c · Sem conexão

Tela. [html](../telas/29.1c.html), [imagem](../telas/29.1c.webp)

- Volta. Toca em "Tentar de novo" → 29.1b Carregando

### 29.2 · Comprovante de titularidade

Tela. [html](../telas/29.2.html), [imagem](../telas/29.2.webp)

- Fim do caminho, ou continua em outro fluxo

### 29.2b · PDF não gerado

Tela. [html](../telas/29.2b.html), [imagem](../telas/29.2b.webp). Estado de 29.1 (96% igual). O que é novo no texto: "Não deu para gerar o PDF. Tente de novo.".

- Volta. Tentar de novo (toca em "Comprovante de titularidade") → 29.1 Dados da conta

### 29.3 · Adicionar cartão

Sheet. [html](../telas/29.3.html), [imagem](../telas/29.3.webp). Atrás da sheet: 3.1.

- Toca em "Criar cartão virtual" → 29.4 Novo cartão virtual
- Toca em "Trazer de outro banco" → 3.4 Escanear o cartão (fluxo 3)

### 29.4 · Novo cartão virtual

Tela. [html](../telas/29.4.html), [imagem](../telas/29.4.webp)

- Toca em "Criar cartão virtual" → 29.5 PIN do app
- Sem caminho desenhado: "Assinaturas", "Compras online", "Viagens"

### 29.5 · PIN do app

Tela. [html](../telas/29.5.html), [imagem](../telas/29.5.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Criando o cartão") → 29.6 Cartão virtual criado
- Problema. Digita o PIN. Sim, mas não criou (enquanto confere, diz "Criando o cartão") → 29.5b Cartão não criado
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 29.5b · Cartão não criado

Tela. [html](../telas/29.5b.html), [imagem](../telas/29.5b.webp). Mesma estrutura de 29.1c (62% igual). O que é novo no texto: "O cartão virtual não foi criado", "A conexão caiu antes de terminar. Seus outros cartões continu…", "Voltar aos cartões".

- Volta. Toca em "Tentar de novo" → 29.5 PIN do app
- Toca em "Voltar aos cartões" → 3.1 Meus cartões (fluxo 3)

### 29.6 · Cartão virtual criado

Tela. [html](../telas/29.6.html), [imagem](../telas/29.6.webp). Mesma estrutura de 29.5b (62% igual). O que é novo no texto: "Cartão virtual criado", "O Assinaturas já pode ser usado em compras online e assinaturas.", "Virtual", "•• 2214", "Ver os dados do cartão".

- Toca em "Ver os dados do cartão" → 16.8 Dados do cartão virtual (fluxo 16)
- Toca em "Voltar aos cartões" → 3.1 Meus cartões (fluxo 3)

## Regras

### Suposição, a validar

- **S29.1** O cartão virtual a mais divide o limite e a fatura com o físico. Telas 29.4, 29.6.

### Em aberto, é do time técnico

- **T29.1** Quantos virtuais a pessoa pode ter. Telas 29.3, 29.4.
- **T29.2** Texto e formato oficial do comprovante de titularidade. Tela 29.2.

## Cuidados

- Copiar cada dado da conta tem o seu aviso, com o nome do que foi copiado.
