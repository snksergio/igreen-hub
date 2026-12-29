# Fluxo 38 · Celular novo

Entrar por um celular que a conta não conhece: o Pix com limite menor até liberar, e a lista de celulares.

Grupo: Conta e ajuda. 11 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 38.1 Libere este celular: Entra na conta por um celular novo
- 38.9 Pix acima do limite do celular: Faz um Pix antes de liberar o celular
- 38.6 Meus celulares, a partir de 27.4

## Telas e caminhos

### 38.1 · Libere este celular

Tela. [html](../telas/38.1.html), [imagem](../telas/38.1.webp)

- Toca em "Liberar agora" → 38.2 PIN do app
- Toca em "Fazer depois" → 23.1 Home com o convite (fluxo 23)

### 38.2 · PIN do app

Tela. [html](../telas/38.2.html), [imagem](../telas/38.2.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Conferindo o PIN") → 38.3 Selfie
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 38.3 · Selfie

Tela. [html](../telas/38.3.html), [imagem](../telas/38.3.webp)

- Toca em "Fazer a selfie" → 38.4 Preparando a câmera
- Toca em "Fazer depois" → 23.1 Home com o convite (fluxo 23)

### 38.4 · Preparando a câmera

Tela. [html](../telas/38.4.html), [imagem](../telas/38.4.webp)

Decisão: É a mesma pessoa?

- Sim: sem toque: A câmera confere → 38.5 Celular liberado
- Problema. Sem toque: Não deu para confirmar → 38.4c A selfie não confere
- Problema. Sem toque: Câmera não autorizada → 38.4b Câmera não autorizada

### 38.4b · Câmera não autorizada

Tela. [html](../telas/38.4b.html), [imagem](../telas/38.4b.webp). Mesma estrutura de 38.1 (60% igual). O que é novo no texto: "Precisamos da sua câmera", "Para fazer a selfie, autorize o uso da câmera nas configuraçõ…", "Abrir configurações", "Agora não".

- Volta. Toca em "Abrir configurações" → 38.4 Preparando a câmera
- Toca em "Agora não" → 23.1 Home com o convite (fluxo 23)

### 38.4c · A selfie não confere

Tela. [html](../telas/38.4c.html), [imagem](../telas/38.4c.webp). Mesma estrutura de 38.4b (74% igual). O que é novo no texto: "Não deu para confirmar que é você", "A foto ficou diferente da do seu cadastro. Tente num lugar co…", "Tentar de novo", "Falar com a gente".

- Volta. Toca em "Tentar de novo" → 38.4 Preparando a câmera
- Toca em "Falar com a gente" → 32.2 Fale conosco (fluxo 32)

### 38.5 · Celular liberado

Tela. [html](../telas/38.5.html), [imagem](../telas/38.5.webp). Mesma estrutura de 38.1 (64% igual). O que é novo no texto: "Celular liberado", "Seus limites de sempre já valem aqui.", "Celular", "Galaxy S25", "Limite do dia", "R$ 5.000,00" e mais 5.

- Toca em "Ver meus celulares" → 38.6 Meus celulares
- Toca em "Ir para o início" → 23.1 Home com o convite (fluxo 23)

### 38.6 · Meus celulares

Tela. [html](../telas/38.6.html), [imagem](../telas/38.6.webp)

- Toca em "Tirar da minha conta" → 38.7 Tirar um celular

### 38.7 · Tirar um celular

Sheet. [html](../telas/38.7.html), [imagem](../telas/38.7.webp). Atrás da sheet: 38.6.

Decisão: Tira mesmo?

- Sim: toca em "Tirar celular" → 38.8 Celular fora da conta
- Volta. Toca em "Manter celular" → 38.6 Meus celulares

### 38.8 · Celular fora da conta

Tela. [html](../telas/38.8.html), [imagem](../telas/38.8.webp). Estado de 38.6 (82% igual). O que é novo no texto: "O Galaxy S21 saiu da sua conta".

- Volta (toca em o botão de ícone "Voltar") → 27.4 iGreen Pay (fluxo 27)

### 38.9 · Pix acima do limite do celular

Tela. [html](../telas/38.9.html), [imagem](../telas/38.9.webp)

- Toca em "Liberar este celular" → 38.1 Libere este celular
- Baixa o valor → 2.3 Valor (fluxo 2)
- Sem caminho desenhado: "Trocar"

## Regras

### Confirmado

- **C38.1** Celular que a conta não conhece tem limite menor até ser liberado: R$ 200 por Pix e R$ 1.000 por dia. Telas 38.1, 38.9. Fonte: Instrução Normativa BCB 491/2024.

### Suposição, a validar

- **S38.1** Liberar pede o PIN e uma selfie. Telas 38.2, 38.3, 38.5.
- **S38.2** Dá para tirar um celular da conta. Telas 38.6, 38.7, 38.8.

### Em aberto, é do time técnico

- **T38.1** Como o aparelho é reconhecido, e o que acontece quando a pessoa reinstala o app. Telas 38.1, 38.6.

## Cuidados

- A pessoa pode pular e usar o app: o limite menor só aparece quando o valor passa dele (38.9).
- O celular em uso aparece marcado na lista e não pode ser tirado dali.
