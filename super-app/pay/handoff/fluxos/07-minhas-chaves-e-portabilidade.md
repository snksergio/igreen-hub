# Fluxo 7 · Minhas chaves e portabilidade

Copiar uma chave, cadastrar uma nova com código e trazer uma chave de outro banco em até 7 dias.

Grupo: Pix. 19 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 7.1b Carregando: Toca em Minhas chaves, no Pix
- 7.1b Carregando, a partir de 2.1
- 7.5c A chave chegou, a partir de 13.1g
- 7.1 Minhas chaves, a partir de 40.1, 40.2, 40.3, 40.3b, 40.4, 40.4b, 40.6, 40.7d, 40.9
- 7.2 Cadastrar chave, a partir de 40.3b, 40.4b

## Telas e caminhos

### 7.1 · Minhas chaves

Tela. [html](../telas/7.1.html), [imagem](../telas/7.1.webp)

Decisão: Tem menos de cinco chaves?

- Sim: toca em "Cadastrar nova chave" → 7.2 Cadastrar chave
- Problema. Não, já tem cinco (toca em "Cadastrar nova") → 7.1d Já tem cinco chaves
- Toca em "Pedidos de portabilidade" → 7.6 Pedidos de portabilidade

### 7.1b · Carregando

Carregando. [html](../telas/7.1b.html), [imagem](../telas/7.1b.webp)

Decisão: Os dados chegaram?

- Sim: sem toque: Carrega → 7.1 Minhas chaves
- Problema. Sem toque: Não, sem conexão → 7.1c Sem conexão

### 7.1c · Sem conexão

Tela. [html](../telas/7.1c.html), [imagem](../telas/7.1c.webp)

- Volta. Toca em "Tentar de novo" → 7.1b Carregando

### 7.1d · Já tem cinco chaves

Sheet. [html](../telas/7.1d.html), [imagem](../telas/7.1d.webp). Atrás da sheet: 7.1.

- Volta. Toca em "Agora não" → 7.1 Minhas chaves
- Toca em "Escolher qual excluir" → 25.1 Área Pix com as chaves (fluxo 25)

### 7.2 · Cadastrar chave

Tela. [html](../telas/7.2.html), [imagem](../telas/7.2.webp)

Decisão: O e-mail está certo?

- Sim: toca em "Enviar código" → 7.3 Código de confirmação
- Problema. Falta um pedaço (toca em "Enviar código") → 7.2b E-mail inválido

### 7.2b · E-mail inválido

Tela. [html](../telas/7.2b.html), [imagem](../telas/7.2b.webp). Estado de 7.2 (95% igual). O que é novo no texto: "marina.alves@email", "Falta o final do e-mail, como .com ou .com.br".

- Volta. Corrige o e-mail → 7.2 Cadastrar chave

### 7.3 · Código de confirmação

Tela. [html](../telas/7.3.html), [imagem](../telas/7.3.webp)

Decisão: O código está certo?

- Sim: digita o código (a próxima tela já começa com os números verdes) → 7.4 Chave cadastrada
- Problema. Digita o código. Não, errado ou vencido → 7.3b Código errado
- Desvio. Digita o código. Sim, mas é de outro banco (termina na etiqueta "Código confirmado") → 7.5 Chave em outro banco
- Digita o código. Sim, mas é de outra pessoa (termina na etiqueta "Código confirmado") → 40.1 Chave de outra pessoa (fluxo 40)

### 7.3b · Código errado

Tela. [html](../telas/7.3b.html), [imagem](../telas/7.3b.webp). Estado de 7.3 (84% igual). O que é novo no texto: "Código errado ou vencido. Confira o e-mail.", "Reenviar código".

- Volta. Toca em "Reenviar código" → 7.3 Código de confirmação

### 7.4 · Chave cadastrada

Tela. [html](../telas/7.4.html), [imagem](../telas/7.4.webp). Estado de 7.3 (84% igual). O que é novo no texto: "Chave cadastrada".

- Volta para o Pix (toca em o botão de ícone "Voltar") → 2.1 Área Pix (fluxo 2)

### 7.5 · Chave em outro banco

Tela. [html](../telas/7.5.html), [imagem](../telas/7.5.webp)

- Toca em "Pedir portabilidade" → 7.5b Portabilidade pedida
- Toca em "Agora não" → 7.1 Minhas chaves

### 7.5b · Portabilidade pedida

Tela. [html](../telas/7.5b.html), [imagem](../telas/7.5b.webp). Mesma estrutura de 7.1c (67% igual). O que é novo no texto: "Pedimos sua chave ao outro banco", "O banco tem até 7 dias para responder. Até lá, a chave contin…", "Voltar às chaves".

Decisão: O outro banco liberou?

- Sem toque: Sim, em até 7 dias → 7.5c A chave chegou
- Problema. Sem toque: Não → 7.5d O outro banco não liberou
- Toca em "Voltar às chaves" → 7.1 Minhas chaves

### 7.5c · A chave chegou

Tela. [html](../telas/7.5c.html), [imagem](../telas/7.5c.webp)

- Toca em "Ver minhas chaves" → 7.1 Minhas chaves

### 7.5d · O outro banco não liberou

Tela. [html](../telas/7.5d.html), [imagem](../telas/7.5d.webp). Mesma estrutura de 7.5b (84% igual). O que é novo no texto: "A chave continua no outro banco", "O pedido não foi confirmado lá em 7 dias. Peça de novo e conf…", "Pedir de novo".

- Volta. Toca em "Pedir de novo" → 7.5 Chave em outro banco
- Toca em "Voltar às chaves" → 7.1 Minhas chaves

### 7.6 · Pedidos de portabilidade

Tela. [html](../telas/7.6.html), [imagem](../telas/7.6.webp)

- Toca em "Manter no iGreen Pay" → 7.6b Chave mantida
- Toca em "Liberar para o Banco Azul" → 7.6c Liberar a chave
- Toca em "Cancelar pedido" → 7.6e Cancelar o pedido

### 7.6b · Chave mantida

Tela. [html](../telas/7.6b.html), [imagem](../telas/7.6b.webp). Estado de 7.1 (93% igual). O que é novo no texto: "Nenhum pedido esperando você", "A chave CPF continua no iGreen Pay".

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Cadastrar nova chave" → 7.2, "Pedidos de portabilidade Nenhum pedido esperando você" → 7.6

### 7.6c · Liberar a chave

Sheet. [html](../telas/7.6c.html), [imagem](../telas/7.6c.webp). Mesma estrutura de 7.1d (72% igual). O que é novo no texto: "Liberar a chave CPF?", "Os Pix para o seu CPF passam a cair no Banco Azul. Para traze…", "Liberar chave", "Manter no iGreen Pay". Atrás da sheet: 7.6.

- Toca em "Liberar chave" → 7.6d Chave liberada
- Volta. Toca em "Manter no iGreen Pay" → 7.6 Pedidos de portabilidade

### 7.6d · Chave liberada

Tela. [html](../telas/7.6d.html), [imagem](../telas/7.6d.webp). Estado de 7.1 (85% igual). O que é novo no texto: "Você tem 1 de 5 chaves. Quem envia Pix por elas não precisa d…", "Nenhum pedido esperando você", "A chave CPF foi para o Banco Azul".

- Fim do caminho, ou continua em outro fluxo

### 7.6e · Cancelar o pedido

Sheet. [html](../telas/7.6e.html), [imagem](../telas/7.6e.webp). Mesma estrutura de 7.1d (72% igual). O que é novo no texto: "Cancelar o pedido?", "O celular (34) 99812-•••4 continua como chave no outro banco.", "Cancelar pedido", "Manter pedido". Atrás da sheet: 7.6.

- Toca em "Cancelar pedido" → 7.6f Pedido cancelado
- Volta. Toca em "Manter pedido" → 7.6 Pedidos de portabilidade

### 7.6f · Pedido cancelado

Tela. [html](../telas/7.6f.html), [imagem](../telas/7.6f.webp). Mesma estrutura de 7.6 (78% igual). O que é novo no texto: "Pedido cancelado".

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Manter no iGreen Pay" → 7.6b, "Liberar para o Banco Azul" → 7.6c

## Regras

### Confirmado

- **C7.1** Portabilidade vale para celular, e-mail, CPF e CNPJ. Chave aleatória não troca de banco. Telas 7.5, 7.6. Fonte: regulamento do Pix, Resolução BCB 1/2020, art. 69.
- **C7.2** A portabilidade dura até 7 dias. Sem resposta de quem tem a chave, ela fica onde está. Telas 7.5, 7.5b, 7.6, 7.5d. Fonte: manual do Pix, Banco Central.

### Do desenho original, ninguém confirmou

- **D7.1** Pessoa física tem até 5 chaves por conta. Conferir no manual do DICT, que também dá o número para empresa. Telas 7.1, 7.1d.
- **D7.2** Dá para cancelar a portabilidade antes de terminar. Telas 7.6e, 7.6f.

### Suposição, a validar

- **S7.1** E-mail e celular são confirmados com um código de 6 números. CPF e aleatória não pedem código. Telas 7.2, 7.3, 7.3b.
- **S7.2** O código pode ser reenviado depois de 42 segundos (o número na tela é exemplo). Tela 7.3.

### Em aberto, é do time técnico

- **T7.1** Como o app recebe a resposta do outro banco. Telas 7.5c, 7.5d, 7.6.

## Cuidados

- Três casos parecidos e diferentes: chave livre (cadastra), chave sua em outro banco (portabilidade, 7.5) e chave de outra pessoa (reivindicação, fluxo 40, só para celular).
- A 7.6 é o lado contrário: outro banco pede a sua chave. Não responder mantém a chave aqui.
- O código segue o tipo da chave: SMS para celular, e-mail para e-mail. A 7.3 mostra o e-mail e a 7.5 fala do celular porque são dois exemplos.

## Animações com descrição própria

- **Código certo** (7.3 → 7.4): As seis caixas saltam enquanto confere, ficam verdes e a chave já está cadastrada.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
