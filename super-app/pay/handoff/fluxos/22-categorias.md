# Fluxo 22 · Categorias

Trocar a categoria de uma compra e criar, editar ou excluir as suas.

Grupo: Acompanhar. 15 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 22.2b Carregando: Toca em Gerenciar categorias
- 22.1 Trocar a categoria: Toca na categoria de um gasto
- 22.7 A identidade das categorias: As cores e os ícones de cada uma
- 22.3 Nova categoria, a partir de 17.1e
- 22.1 Trocar a categoria, a partir de 21.1
- 22.2b Carregando, a partir de 21.1, 21.3b

## Telas e caminhos

### 22.1 · Trocar a categoria

Sheet. [html](../telas/22.1.html), [imagem](../telas/22.1.webp)

- Toca em "Trocar para Academia" → 22.1b Categoria trocada
- Toca em "Criar categoria" → 22.3 Nova categoria

### 22.1b · Categoria trocada

Tela. [html](../telas/22.1b.html), [imagem](../telas/22.1b.webp)

- Volta. Toca em "Desfazer" → 22.1 Trocar a categoria
- Como em outra tela: "Ver todos os lançamentos" → 12.1b, "Gerenciar categorias 12 categorias · 2 criadas por você" → 22.2b
- Sem caminho desenhado: "Como funciona"

### 22.2 · Categorias

Tela. [html](../telas/22.2.html), [imagem](../telas/22.2.webp)

- Toca em "Criar categoria" → 22.3 Nova categoria
- Como em outra tela: "Editar Academia" → 22.5, "Excluir Academia" → 22.6b
- Sem caminho desenhado: "Editar Pet", "Excluir Pet"

### 22.2b · Carregando

Carregando. [html](../telas/22.2b.html), [imagem](../telas/22.2b.webp)

Decisão: Os dados chegaram?

- Sim: sem toque: Carrega → 22.2 Categorias
- Problema. Sem toque: Não, sem conexão → 22.2c Sem conexão

### 22.2c · Sem conexão

Tela. [html](../telas/22.2c.html), [imagem](../telas/22.2c.webp)

- Volta. Toca em "Tentar de novo" → 22.2b Carregando

### 22.3 · Nova categoria

Tela. [html](../telas/22.3.html), [imagem](../telas/22.3.webp)

Decisão: Tem nome?

- Sim: sem toque: Escreve e escolhe a cor → 22.3b Preenchida
- Problema. Não (toca em "Criar categoria") → 22.3c Sem nome
- Toca em "Cancelar" → 22.2 Categorias

### 22.3b · Preenchida

Tela. [html](../telas/22.3b.html), [imagem](../telas/22.3b.webp). Mesma estrutura de 22.3 (62% igual). O que é novo no texto: "6/20", "Viagem".

Decisão: O nome é novo?

- Sim: toca em "Criar categoria" → 22.4 Categoria criada
- Problema. Não, já existe (toca em "Criar categoria") → 22.3d Nome repetido
- Problema. Sim, mas não criou (toca em "Criar categoria") → 22.3e Não criou

### 22.3c · Sem nome

Tela. [html](../telas/22.3c.html), [imagem](../telas/22.3c.webp). Mesma estrutura de 22.3 (61% igual). O que é novo no texto: "Escreva um nome para a categoria.".

- Volta. Escreve o nome → 22.3 Nova categoria
- Sem caminho desenhado: "Criar categoria"

### 22.3d · Nome repetido

Tela. [html](../telas/22.3d.html), [imagem](../telas/22.3d.webp). Mesma estrutura de 22.3c (64% igual). O que é novo no texto: "7/20", "Mercado", "Já existe uma categoria Mercado. Escolha outro nome.".

- Volta. Troca o nome → 22.3b Preenchida

### 22.3e · Não criou

Tela. [html](../telas/22.3e.html), [imagem](../telas/22.3e.webp). Estado de 22.2 (96% igual). O que é novo no texto: "Não deu para criar a categoria. Tente de novo.".

- Volta. Tentar de novo (toca em "Criar categoria") → 22.3b Preenchida

### 22.4 · Categoria criada

Tela. [html](../telas/22.4.html), [imagem](../telas/22.4.webp). Estado de 22.2 (92% igual). O que é novo no texto: "Viagem", "Nova", "Categoria Viagem criada".

- Editar Academia (toca em o botão de ícone "Editar Academia") → 22.5 Editar categoria
- Sem caminho desenhado: "Editar Viagem", "Excluir Viagem"

### 22.5 · Editar categoria

Tela. [html](../telas/22.5.html), [imagem](../telas/22.5.webp)

- Toca em "Excluir categoria" → 22.6 Excluir categoria
- Sem caminho desenhado: "Salvar mudanças"

### 22.6 · Excluir categoria

Sheet. [html](../telas/22.6.html), [imagem](../telas/22.6.webp). Atrás da sheet: 22.5.

Decisão: Exclui mesmo?

- Sim: toca em "Excluir Academia" → 22.6b Categoria excluída
- Volta. Toca em "Cancelar" → 22.5 Editar categoria

### 22.6b · Categoria excluída

Tela. [html](../telas/22.6b.html), [imagem](../telas/22.6b.webp). Estado de 22.2 (92% igual). O que é novo no texto: "Academia excluída. 2 lançamentos voltaram para Transferências.".

- Fim do caminho, ou continua em outro fluxo

### 22.7 · A identidade das categorias

Tela. [html](../telas/22.7.html), [imagem](../telas/22.7.webp)

- Fim do caminho, ou continua em outro fluxo

## Regras

### Do desenho original, ninguém confirmou

- **D22.1** Há categorias do app e as criadas pela pessoa, com nome e cor. Telas 22.2, 22.3, 22.7.

### Suposição, a validar

- **S22.1** As categorias do app não podem ser apagadas nem editadas. Tela 22.2.
- **S22.2** O nome tem até 20 letras e não pode repetir. Telas 22.3, 22.3c, 22.3d.
- **S22.3** Ao excluir uma categoria, os lançamentos voltam para a que o app tinha dado. Telas 22.6, 22.6b.
- **S22.4** Dá para usar a categoria nos próximos lançamentos da mesma pessoa ou loja. Tela 22.1.

### Em aberto, é do time técnico

- **T22.1** Quantas categorias a pessoa pode criar. Tela 22.3.

## Cuidados

- As 12 cores têm ordem fixa (22.7). A categoria guarda a cor, não a posição na lista.
- O aviso com "Desfazer" fica alguns segundos e volta o valor antigo de verdade.
