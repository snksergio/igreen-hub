# Fluxo 40 · Reivindicar uma chave

A chave está na conta de outra pessoa. Os dois lados: quem pede a chave e quem recebe o pedido, com os prazos do Banco Central.

Grupo: Pix. 18 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 40.1 Chave de outra pessoa: Confirma o código de uma chave que está com outra pessoa
- 40.7 Pediram a sua chave: Toca no aviso de que outra pessoa pediu a chave
- 40.1 Chave de outra pessoa, a partir de 7.3

## Telas e caminhos

### 40.1 · Chave de outra pessoa

Tela. [html](../telas/40.1.html), [imagem](../telas/40.1.webp)

- Toca em "Reivindicar chave" → 40.2 Reivindicação enviada
- Toca em "Agora não" → 7.1 Minhas chaves (fluxo 7)

### 40.2 · Reivindicação enviada

Tela. [html](../telas/40.2.html), [imagem](../telas/40.2.webp)

- Toca em "Acompanhar" → 40.3 Acompanhar a reivindicação
- Toca em "Voltar às chaves" → 7.1 Minhas chaves (fluxo 7)

### 40.3 · Acompanhar a reivindicação

Tela. [html](../telas/40.3.html), [imagem](../telas/40.3.webp)

Decisão: A outra pessoa ainda usa a chave?

- Sem toque: Não, ela libera ou não responde → 40.4 A chave foi liberada
- Problema. Sem toque: Sim, e confirma com um código → 40.3b A outra pessoa ficou com a chave
- Desvio. Cancelar reivindicação → 40.3c Cancelar a reivindicação
- Toca em "Voltar às chaves" → 7.1 Minhas chaves (fluxo 7)

### 40.3b · A outra pessoa ficou com a chave

Tela. [html](../telas/40.3b.html), [imagem](../telas/40.3b.webp). Mesma estrutura de 40.2 (85% igual). O que é novo no texto: "A chave continua com a outra pessoa", "Ela confirmou que ainda usa este celular. Você pode cadastrar…", "Cadastrar outra chave".

- Toca em "Cadastrar outra chave" → 7.2 Cadastrar chave (fluxo 7)
- Toca em "Voltar às chaves" → 7.1 Minhas chaves (fluxo 7)

### 40.3c · Cancelar a reivindicação

Sheet. [html](../telas/40.3c.html), [imagem](../telas/40.3c.webp). Atrás da sheet: 40.3.

- Toca em "Cancelar reivindicação" → 40.3d Reivindicação cancelada
- Volta. Toca em "Manter reivindicação" → 40.3 Acompanhar a reivindicação

### 40.3d · Reivindicação cancelada

Tela. [html](../telas/40.3d.html), [imagem](../telas/40.3d.webp)

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Cadastrar nova chave" → 7.2, "Pedidos de portabilidade 1 pedido esperando sua resposta" → 7.6

### 40.4 · A chave foi liberada

Tela. [html](../telas/40.4.html), [imagem](../telas/40.4.webp). Mesma estrutura de 40.3b (63% igual). O que é novo no texto: "A chave foi liberada", "Falta confirmar que o celular é seu.", "Chave", "(31) 98844-7120", "Confirme até", "15/01/2027" e mais 3.

Decisão: Ela confirma até 15/01?

- Sim: toca em "Receber código" → 40.5 Código de confirmação
- Problema. Sem toque: Não, passa do prazo → 40.4b O prazo terminou
- Toca em "Agora não" → 7.1 Minhas chaves (fluxo 7)

### 40.4b · O prazo terminou

Tela. [html](../telas/40.4b.html), [imagem](../telas/40.4b.webp). Mesma estrutura de 40.2 (76% igual). O que é novo no texto: "O prazo terminou", "Você não confirmou o celular até 15/01. A chave está livre e…", "Cadastrar de novo".

- Toca em "Cadastrar de novo" → 7.2 Cadastrar chave (fluxo 7)
- Toca em "Voltar às chaves" → 7.1 Minhas chaves (fluxo 7)

### 40.5 · Código de confirmação

Tela. [html](../telas/40.5.html), [imagem](../telas/40.5.webp)

Decisão: O código está certo?

- Sim: digita o código (termina na etiqueta "Código confirmado") → 40.6 A chave agora é sua
- Problema. Digita o código. Não, errado ou vencido → 40.5b Código errado

### 40.5b · Código errado

Tela. [html](../telas/40.5b.html), [imagem](../telas/40.5b.webp). Estado de 40.5 (84% igual). O que é novo no texto: "Código errado ou vencido. Confira a mensagem.", "Reenviar código".

- Volta. Toca em "Reenviar código" → 40.5 Código de confirmação

### 40.6 · A chave agora é sua

Tela. [html](../telas/40.6.html), [imagem](../telas/40.6.webp). Mesma estrutura de 40.4 (71% igual). O que é novo no texto: "A chave agora é sua", "A reivindicação terminou. Os Pix para este celular já caem no…", "Reivindicada em", "16/12/2026", "Passe esta chave para quem vai te pagar.", "Ver minhas chaves".

- Toca em "Ver minhas chaves" → 7.1 Minhas chaves (fluxo 7)

### 40.7 · Pediram a sua chave

Tela. [html](../telas/40.7.html), [imagem](../telas/40.7.webp)

Decisão: Ela ainda usa a chave?

- Sim: toca em "Continuar com a chave" → 40.8 Código de confirmação
- Desvio. Não (toca em "Liberar a chave") → 40.7b Liberar a chave
- Problema. Sem toque: Não respondeu até 23/12 → 40.7d A chave parou de funcionar

### 40.7b · Liberar a chave

Sheet. [html](../telas/40.7b.html), [imagem](../telas/40.7b.webp). Mesma estrutura de 40.3c (72% igual). O que é novo no texto: "Liberar esta chave?", "Os Pix para (31) 99187-2045 deixam de cair no iGreen Pay. A o…", "Liberar chave", "Continuar com a chave". Atrás da sheet: 40.7.

- Toca em "Liberar chave" → 40.7c Chave liberada
- Volta. Toca em "Continuar com a chave" → 40.7 Pediram a sua chave

### 40.7c · Chave liberada

Tela. [html](../telas/40.7c.html), [imagem](../telas/40.7c.webp). Estado de 40.3d (99% igual). O que é novo no texto: "A chave (31) 99187-2045 foi liberada".

- Fim do caminho, ou continua em outro fluxo

### 40.7d · A chave parou de funcionar

Tela. [html](../telas/40.7d.html), [imagem](../telas/40.7d.webp). Mesma estrutura de 40.4 (75% igual). O que é novo no texto: "Sua chave parou de funcionar", "Outra pessoa pediu a chave e você não respondeu até 23/12.", "(31) 99187-2045", "Dá para recuperar até", "30/12/2026", "Depois dessa data, ela vai para a outra pessoa." e mais 2.

- Toca em "Recuperar a chave" → 40.8 Código de confirmação
- Toca em "Deixar com a outra pessoa" → 7.1 Minhas chaves (fluxo 7)

### 40.8 · Código de confirmação

Tela. [html](../telas/40.8.html), [imagem](../telas/40.8.webp). Mesma estrutura de 40.5 (96% igual). O que é novo no texto: "Reivindicação de chave", "Mandamos 6 números por SMS para (31) 99187-2045".

Decisão: O código está certo?

- Sim: digita o código (termina na etiqueta "Código confirmado") → 40.9 A chave continua com você
- Problema. Digita o código. Não, errado ou vencido → 40.8b Código errado

### 40.8b · Código errado

Tela. [html](../telas/40.8b.html), [imagem](../telas/40.8b.webp). Estado de 40.8 (84% igual). O que é novo no texto: "Código errado ou vencido. Confira a mensagem.", "Reenviar código".

- Volta. Toca em "Reenviar código" → 40.8 Código de confirmação

### 40.9 · A chave continua com você

Tela. [html](../telas/40.9.html), [imagem](../telas/40.9.webp). Mesma estrutura de 40.6 (86% igual). O que é novo no texto: "A chave continua com você", "O pedido da outra pessoa foi cancelado.", "(31) 99187-2045", "Confirmada em", "Os Pix para este celular seguem caindo no iGreen Pay.".

- Toca em "Ver minhas chaves" → 7.1 Minhas chaves (fluxo 7)

## Regras

### Confirmado

- **C40.1** Quem tem a chave tem 7 dias para responder. Sem resposta, a chave para, e há mais 7 dias para recuperar. Telas 40.1, 40.3, 40.7, 40.7d. Fonte: manual do DICT, Banco Central, item 6.
- **C40.2** Quem pediu confirma a chave até o 30º dia. Sem confirmar, ela fica livre. Telas 40.4, 40.4b, 40.5. Fonte: manual do DICT, Banco Central, item 6.
- **C40.3** As palavras "Reivindicar" e "Chave" são obrigatórias na tela. Telas 40.1, 40.2. Fonte: requisitos de tela do Pix, Banco Central.
- **C40.4** Só chave de celular pode ser reivindicada. E-mail deixou de poder em abril de 2025. Telas 40.1, 40.7. Fonte: regulamento do Pix, Resolução BCB 1/2020, art. 71, com a Resolução BCB 457/2025.

### Em aberto, é do time técnico

- **T40.1** As datas vêm do servidor, já calculadas. Telas 40.3, 40.7.
- **T40.2** O que mostrar quando o e-mail cadastrado já é chave de outra pessoa, já que ele não pode ser reivindicado. Não está desenhado. Tela 7.3.

## Cuidados

- São dois lados da mesma história: 40.1 a 40.6 é quem pede; 40.7 a 40.9 é quem tem a chave.
- O código vai sempre por SMS, para o número da chave.
- Ficar com a chave também pede código (40.8): a pessoa prova que o número ainda é dela.
