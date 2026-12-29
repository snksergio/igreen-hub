# Fluxo 37 · Esqueci meu PIN

Criar um PIN novo sem lembrar do antigo, com um código no e-mail e uma selfie. Começa em qualquer tela de PIN.

Grupo: Conta e ajuda. 13 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 37.1 O que vamos pedir: Toca em Esqueci meu PIN
- 37.1 O que vamos pedir, a partir de 1.7c, 1.7, 2.5, 4.5, 5.3c, 10.4, 11.3c, 16.2, 16.4b, 17.3d, 19.4, 20.5 e mais 13 telas

## Telas e caminhos

### 37.1 · O que vamos pedir

Tela. [html](../telas/37.1.html), [imagem](../telas/37.1.webp)

- Toca em "Enviar código" → 37.2 Código no e-mail
- Toca em "Agora não" → 2.5 PIN do app (fluxo 2)

### 37.2 · Código no e-mail

Tela. [html](../telas/37.2.html), [imagem](../telas/37.2.webp)

Decisão: O código está certo?

- Sim: digita o código (termina na etiqueta "Código confirmado") → 37.3 Selfie
- Problema. Digita o código. Não → 37.2b Código errado

### 37.2b · Código errado

Tela. [html](../telas/37.2b.html), [imagem](../telas/37.2b.webp). Estado de 37.2 (82% igual). O que é novo no texto: "Código errado. Confira o e-mail e digite de novo.", "Reenviar código".

- Volta. Toca em "Reenviar código" → 37.2 Código no e-mail

### 37.3 · Selfie

Tela. [html](../telas/37.3.html), [imagem](../telas/37.3.webp)

- Toca em "Fazer a selfie" → 37.4 Preparando a câmera
- Toca em "Fazer depois" → 2.1 Área Pix (fluxo 2)

### 37.4 · Preparando a câmera

Tela. [html](../telas/37.4.html), [imagem](../telas/37.4.webp)

Decisão: É a mesma pessoa?

- Sim: sem toque: A câmera confere → 37.5 PIN novo
- Problema. Sem toque: Não deu para confirmar → 37.4c A selfie não confere
- Problema. Sem toque: Câmera não autorizada → 37.4b Câmera não autorizada

### 37.4b · Câmera não autorizada

Tela. [html](../telas/37.4b.html), [imagem](../telas/37.4b.webp)

- Volta. Toca em "Abrir configurações" → 37.4 Preparando a câmera
- Toca em "Agora não" → 2.1 Área Pix (fluxo 2)

### 37.4c · A selfie não confere

Tela. [html](../telas/37.4c.html), [imagem](../telas/37.4c.webp). Mesma estrutura de 37.4b (74% igual). O que é novo no texto: "Não deu para confirmar que é você", "A foto ficou diferente da do seu cadastro. Tente num lugar co…", "Tentar de novo", "Falar com a gente".

- Volta. Toca em "Tentar de novo" → 37.4 Preparando a câmera
- Toca em "Falar com a gente" → 32.2 Fale conosco (fluxo 32)

### 37.5 · PIN novo

Tela. [html](../telas/37.5.html), [imagem](../telas/37.5.webp). Mesma estrutura de 37.2 (70% igual). O que é novo no texto: "3 de 4", "Crie o novo PIN", "6 números. Evite sequência, número repetido e a sua data de n…".

Decisão: O PIN novo é seguro?

- Sim: digita → 37.6 Repita o PIN
- Problema. Digita. Não, é fácil demais → 37.5b PIN fácil demais

### 37.5b · PIN fácil demais

Tela. [html](../telas/37.5b.html), [imagem](../telas/37.5b.webp). Estado de 37.5 (85% igual). O que é novo no texto: "Esse PIN é fácil de adivinhar. Escolha outro, sem sequência n…".

- Volta. Digita outro → 37.5 PIN novo

### 37.6 · Repita o PIN

Tela. [html](../telas/37.6.html), [imagem](../telas/37.6.webp). Estado de 37.5 (85% igual). O que é novo no texto: "4 de 4", "Repita o novo PIN", "Para ter certeza de que é esse.".

Decisão: Os dois são iguais?

- Sim: digita o PIN. Repete o PIN (enquanto confere, diz "Salvando o PIN novo") → 37.7 PIN novo criado
- Problema. Digita. Não → 37.6b PINs diferentes
- Problema. Digita o PIN. Sim, mas não salvou (enquanto confere, diz "Salvando o PIN novo") → 37.6c Não salvou

### 37.6b · PINs diferentes

Tela. [html](../telas/37.6b.html), [imagem](../telas/37.6b.webp). Estado de 37.5b (91% igual). O que é novo no texto: "4 de 4", "Repita o novo PIN", "Para ter certeza de que é esse.", "Os PINs não são iguais. Crie o novo PIN de novo.".

- Volta. Digita de novo → 37.6 Repita o PIN

### 37.6c · Não salvou

Tela. [html](../telas/37.6c.html), [imagem](../telas/37.6c.webp). Mesma estrutura de 37.4c (91% igual). O que é novo no texto: "O PIN novo não foi salvo", "A conexão caiu. É só digitar de novo.", "Fazer depois".

- Volta. Toca em "Tentar de novo" → 37.6 Repita o PIN
- Toca em "Fazer depois" → 2.1 Área Pix (fluxo 2)

### 37.7 · PIN novo criado

Tela. [html](../telas/37.7.html), [imagem](../telas/37.7.webp)

- Toca em "Continuar de onde parei" → 2.5 PIN do app (fluxo 2)

## Regras

### Suposição, a validar

- **S37.1** Quem esqueceu o PIN prova que é ela com um código no e-mail e uma selfie. Telas 37.1, 37.2, 37.3.
- **S37.2** O PIN novo já vale na hora para Pix, pagamentos e cartão. Tela 37.7.

### Em aberto, é do time técnico

- **T37.1** Existe espera ou limite menor depois de criar um PIN novo? É comum por segurança. Tela 37.7.

## Cuidados

- Começa em qualquer tela de PIN e, no fim, volta para onde a pessoa estava, com a operação guardada.
- As regras do PIN são as do fluxo 31.
