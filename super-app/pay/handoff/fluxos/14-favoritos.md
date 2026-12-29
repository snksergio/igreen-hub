# Fluxo 14 · Favoritos

A lista com busca, a edição do apelido e das chaves, e a busca sem resultado.

Grupo: Pix. 7 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 14.1b Carregando: Toca em Favoritos

## Telas e caminhos

### 14.1 · Meus favoritos

Tela. [html](../telas/14.1.html), [imagem](../telas/14.1.webp)

Decisão: A pessoa está na lista?

- Sim: Escolhe Mãe (toca em "Mãe") → 14.2 Editar favorito
- Desvio. Não → 14.3 Busca sem resultado
- Como em outra tela: "Adicionar favorito" → 26.1c
- Sem caminho desenhado: "Pai Roberto Alves · CPF"

### 14.1b · Carregando

Carregando. [html](../telas/14.1b.html), [imagem](../telas/14.1b.webp)

Decisão: Os dados chegaram?

- Desvio. Sem toque: Sim, mas sem favoritos → 14.1d Nenhum favorito
- Sim: sem toque: Carrega → 14.1 Meus favoritos
- Problema. Sem toque: Não, sem conexão → 14.1c Sem conexão

### 14.1c · Sem conexão

Tela. [html](../telas/14.1c.html), [imagem](../telas/14.1c.webp)

- Volta. Toca em "Tentar de novo" → 14.1b Carregando

### 14.1d · Nenhum favorito

Tela. [html](../telas/14.1d.html), [imagem](../telas/14.1d.webp). Mesma estrutura de 14.1c (70% igual). O que é novo no texto: "Nenhum favorito ainda", "Quem você salva aparece aqui e na área Pix, para enviar mais…", "Adicionar favorito".

- Toca em "Adicionar favorito" → 26.1c Carregando (fluxo 26)

### 14.2 · Editar favorito

Tela. [html](../telas/14.2.html), [imagem](../telas/14.2.webp)

- Toca em "Salvar" → 14.2b Favorito salvo
- Sem caminho desenhado: "Tirar a chave CPF", "Tirar a chave Celular", "Adicionar chave", "Tirar dos favoritos"

### 14.2b · Favorito salvo

Tela. [html](../telas/14.2b.html), [imagem](../telas/14.2b.webp). Estado de 14.1 (95% igual). O que é novo no texto: "Favorito salvo".

- Fim do caminho, ou continua em outro fluxo

### 14.3 · Busca sem resultado

Tela. [html](../telas/14.3.html), [imagem](../telas/14.3.webp). Mesma estrutura de 14.1d (73% igual). O que é novo no texto: "Rafael", "Ninguém com esse nome", "Confira o nome ou envie pela chave. Depois do Pix, dá para sa…", "Enviar Pix para uma chave nova".

- Toca em "Enviar Pix para uma chave nova" → 2.2 Para quem (fluxo 2)

## Regras

### Do desenho original, ninguém confirmou

- **D14.1** Favorito tem apelido e uma ou mais chaves. Telas 14.1, 14.2.

### Em aberto, é do time técnico

- **T14.1** O favorito fica no servidor ou no aparelho. Tela 14.1.

## Cuidados

- Sem resultado na busca (14.3) oferece enviar para uma chave nova; salvar vem depois do Pix.
- Este fluxo é a lista completa; os favoritos dentro do Pix estão no fluxo 26. São os mesmos dados.
