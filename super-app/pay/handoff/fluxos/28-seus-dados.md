# Fluxo 28 · Seus dados

Ver e editar os dados e o endereço. O e-mail novo é confirmado com um código.

Grupo: Conta e ajuda. 19 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 28.1c Carregando: Toca em Meus dados
- 28.5 Endereço: Toca em Endereço
- 28.1c Carregando, a partir de 27.4
- 28.5 Endereço, a partir de 27.4, 39.1b

## Telas e caminhos

### 28.1 · Meus dados

Tela. [html](../telas/28.1.html), [imagem](../telas/28.1.webp)

Decisão: O que a pessoa edita?

- O e-mail: Editar o e-mail (toca em o botão de ícone "Editar o e-mail") → 28.2 E-mail novo
- Editar o nome (toca em o botão de ícone "Editar o nome") → 28.1b Editando o nome
- Editar o celular (toca em o botão de ícone "Editar o celular") → 28.2c Celular novo
- Toca em "Alterar foto" → 28.1e Alterar foto

### 28.1b · Editando o nome

Tela. [html](../telas/28.1b.html), [imagem](../telas/28.1b.webp). Estado de 28.1 (89% igual). O que é novo no texto: "Marina Alves Costa", "Salvar nome", "Cancelar".

- Volta. Toca em "Salvar nome" → 28.1 Meus dados
- Como em outra tela: "Alterar foto" → 28.1e, "Editar o e-mail" → 28.2, "Editar o celular" → 28.2c

### 28.1c · Carregando

Carregando. [html](../telas/28.1c.html), [imagem](../telas/28.1c.webp)

Decisão: Os dados chegaram?

- Sim: sem toque: Carrega → 28.1 Meus dados
- Problema. Sem toque: Não, sem conexão → 28.1d Sem conexão

### 28.1d · Sem conexão

Tela. [html](../telas/28.1d.html), [imagem](../telas/28.1d.webp)

- Volta. Toca em "Tentar de novo" → 28.1c Carregando

### 28.1e · Alterar foto

Sheet. [html](../telas/28.1e.html), [imagem](../telas/28.1e.webp). Atrás da sheet: 28.1.

- Toca em "Escolher da galeria" → 28.1f Foto atualizada
- Volta. Toca em "Cancelar" → 28.1 Meus dados
- Sem caminho desenhado: "Tirar uma foto"

### 28.1f · Foto atualizada

Tela. [html](../telas/28.1f.html), [imagem](../telas/28.1f.webp). Estado de 28.1 (91% igual). O que é novo no texto: "Foto atualizada".

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Editar o nome" → 28.1b

### 28.2 · E-mail novo

Tela. [html](../telas/28.2.html), [imagem](../telas/28.2.webp)

Decisão: O e-mail está livre?

- Sim: toca em "Enviar código" → 28.3 Código no e-mail novo
- Problema. Não, já tem dono (toca em "Enviar código") → 28.2b E-mail já usado

### 28.2b · E-mail já usado

Tela. [html](../telas/28.2b.html), [imagem](../telas/28.2b.webp). Estado de 28.2 (92% igual). O que é novo no texto: "Esse e-mail já é de outra conta. Use um diferente.".

- Volta. Usa outro e-mail → 28.2 E-mail novo

### 28.2c · Celular novo

Tela. [html](../telas/28.2c.html), [imagem](../telas/28.2c.webp). Mesma estrutura de 28.2 (86% igual). O que é novo no texto: "Trocar celular", "Qual é o seu celular novo?", "A gente manda um código por SMS, para ter certeza de que é seu.", "Celular novo", "(31) 98844-7120", "Hoje: (31) 99187-2045. Até confirmar o novo, os avisos seguem…".

- Toca em "Enviar código" → 28.3c Código por SMS

### 28.3 · Código no e-mail novo

Tela. [html](../telas/28.3.html), [imagem](../telas/28.3.webp)

Decisão: O código está certo?

- Sim: digita o código (termina na etiqueta "Código confirmado") → 28.4 E-mail trocado
- Problema. Digita o código. Não → 28.3b Código errado

### 28.3b · Código errado

Tela. [html](../telas/28.3b.html), [imagem](../telas/28.3b.webp). Estado de 28.3 (80% igual). O que é novo no texto: "Enviamos para marina.costa@email.com.", "Vale por 10 minutos.", "Código errado. Confira o e-mail e digite de novo.", "Reenviar código".

- Volta. Toca em "Reenviar código" → 28.3 Código no e-mail novo

### 28.3c · Código por SMS

Tela. [html](../telas/28.3c.html), [imagem](../telas/28.3c.webp). Mesma estrutura de 28.3 (97% igual). O que é novo no texto: "Trocar celular", "Mandamos 6 números por SMS para (31) 98844-7120.".

Decisão: O código está certo?

- Sim: digita o código (termina na etiqueta "Código confirmado") → 28.4b Celular trocado
- Problema. Digita o código. Não → 28.3d Código do SMS errado

### 28.3d · Código do SMS errado

Tela. [html](../telas/28.3d.html), [imagem](../telas/28.3d.webp). Estado de 28.3c (80% igual). O que é novo no texto: "Enviamos para (31) 98844-7120.", "Vale por 10 minutos.", "Código errado. Confira o SMS e digite de novo.", "Reenviar código".

- Volta. Toca em "Reenviar código" → 28.3c Código por SMS

### 28.4 · E-mail trocado

Tela. [html](../telas/28.4.html), [imagem](../telas/28.4.webp). Estado de 28.1 (93% igual). O que é novo no texto: "marina.costa@email.com", "E-mail atualizado".

- Volta às configurações (toca em o botão de ícone "Voltar") → 27.4 iGreen Pay (fluxo 27)

### 28.4b · Celular trocado

Tela. [html](../telas/28.4b.html), [imagem](../telas/28.4b.webp). Estado de 28.1 (93% igual). O que é novo no texto: "(31) 98844-7120", "Celular atualizado".

- Volta às configurações (toca em o botão de ícone "Voltar") → 27.4 iGreen Pay (fluxo 27)

### 28.5 · Endereço

Tela. [html](../telas/28.5.html), [imagem](../telas/28.5.webp). Mesma estrutura de 28.1 (65% igual). O que é novo no texto: "Endereço", "CEP", "30140-110", "Rua e número", "Rua das Acácias, 120", "Complemento" e mais 7.

- Toca em "Editar endereço" → 28.6 Editar endereço

### 28.6 · Editar endereço

Tela. [html](../telas/28.6.html), [imagem](../telas/28.6.webp)

Decisão: O CEP existe?

- Sim: toca em "Salvar endereço" → 28.7 Endereço salvo
- Problema. Não foi achado (toca em "Salvar endereço") → 28.6b CEP não achado

### 28.6b · CEP não achado

Tela. [html](../telas/28.6b.html), [imagem](../telas/28.6b.webp). Mesma estrutura de 28.6 (79% igual). O que é novo no texto: "30999-000", "Não achamos esse CEP. Confira os números ou escreva a rua e o…", "Digite a rua", "Opcional", "Digite o bairro".

- Volta. Corrige o CEP → 28.6 Editar endereço

### 28.7 · Endereço salvo

Tela. [html](../telas/28.7.html), [imagem](../telas/28.7.webp). Estado de 28.5 (86% igual). O que é novo no texto: "30150-221", "Rua dos Ipês, 245", "Casa 2", "Vila Serena", "Endereço atualizado".

- Fim do caminho, ou continua em outro fluxo
- Sem caminho desenhado: "Editar endereço"

## Regras

### Suposição, a validar

- **S28.1** O nome pode ser editado no app. Tela 28.1b.
- **S28.2** E-mail e celular novos são confirmados com um código, que vale 10 minutos. Telas 28.2, 28.3, 28.2c, 28.3c, 28.3d.
- **S28.3** Os avisos seguem para o contato antigo até o novo ser confirmado. Telas 28.2, 28.2c.

### Em aberto, é do time técnico

- **T28.1** Trocar o endereço muda também o de cobrança da fatura? Telas 28.6, 28.7.

## Cuidados

- O código do e-mail novo vai para o e-mail novo, e a tela repete o endereço para conferir.
- CPF e nascimento aparecem sem edição.
