# Fluxo 25 · Chaves na Área Pix

As chaves na própria Área Pix, o menu de cada uma e a exclusão com o PIN.

Grupo: Pix. 6 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 25.1 Área Pix com as chaves: Vê as chaves na área Pix
- 25.1 Área Pix com as chaves, a partir de 7.1d

## Telas e caminhos

### 25.1 · Área Pix com as chaves

Tela. [html](../telas/25.1.html), [imagem](../telas/25.1.webp)

- Opções da chave → 25.2 Opções da chave
- Como em outra tela: "Ler QR Code" → 5.1, "Copia e Cola" → 5.2, "Agendar" → 4.1, "Receber" → 6.1, "Cobrar" → 6.2, "Minhas chaves" → 7.1b, "Limites" → 8.1b, "Cadastrar nova chave" → 7.2, "Extrato" → 12.1b
- Sem caminho desenhado: "Nome, CPF, celular, e-mail ou chave", "Novo", "Juliana", "MH Mãe", "Marcos", "Sara", "Pai", "FC Academia", "Novo Pix no crédito", "Ver todos"

### 25.2 · Opções da chave

Sheet. [html](../telas/25.2.html), [imagem](../telas/25.2.webp). Atrás da sheet: 25.1.

- Toca em "Excluir chave" → 25.3 Excluir chave

### 25.3 · Excluir chave

Sheet. [html](../telas/25.3.html), [imagem](../telas/25.3.webp). Atrás da sheet: 25.1.

Decisão: Exclui mesmo?

- Sim: toca em "Excluir chave" → 25.4 PIN do app
- Volta. Toca em "Manter chave" → 25.1 Área Pix com as chaves

### 25.4 · PIN do app

Tela. [html](../telas/25.4.html), [imagem](../telas/25.4.webp)

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Excluindo a chave") → 25.5 Chave excluída
- Problema. Digita o PIN. Sim, mas não excluiu (enquanto confere, diz "Excluindo a chave") → 25.4b Chave não excluída
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 25.4b · Chave não excluída

Tela. [html](../telas/25.4b.html), [imagem](../telas/25.4b.webp)

- Volta. Toca em "Tentar de novo" → 25.4 PIN do app
- Toca em "Voltar ao Pix" → 2.1 Área Pix (fluxo 2)

### 25.5 · Chave excluída

Tela. [html](../telas/25.5.html), [imagem](../telas/25.5.webp). Estado de 25.1 (95% igual). O que é novo no texto: "2 de 5", "Chave e-mail excluída".

- Fim do caminho, ou continua em outro fluxo
- Sem caminho desenhado: "Opções da chave CPF", "Opções da chave Chave aleatória"

## Regras

### Do desenho original, ninguém confirmou

- **D25.1** Cada chave tem compartilhar, copiar e excluir. Telas 25.1, 25.2.

### Suposição, a validar

- **S25.1** Excluir pede confirmação e PIN. Telas 25.3, 25.4.

## Cuidados

- Excluir aqui é diferente de liberar para outro banco (fluxo 7): a chave deixa de existir.
- A 25.1 é a mesma Área Pix da 2.1, com a parte das chaves aberta.
