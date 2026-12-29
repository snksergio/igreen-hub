# Fluxo 26 · Favoritos no Pix

Favoritar com desfazer, salvar ao enviar para uma chave nova e escolher entre duas chaves da mesma pessoa.

Grupo: Pix. 16 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 26.1c Carregando: Toca em Enviar Pix
- 26.5 Meus favoritos · ordem: Abre os favoritos
- 26.9 Editar conta salva: Abre uma conta salva
- 26.1c Carregando, a partir de 14.1d

## Telas e caminhos

### 26.1 · Aba Favoritos

Tela. [html](../telas/26.1.html), [imagem](../telas/26.1.webp)

Decisão: A pessoa já está salva?

- Não: Cola uma chave nova (toca em "Colar") → 26.4 Chave nova · salvar desligado
- Sim, em Salvos (toca em "Salvos") → 26.1b Aba Salvos
- Sim, em Recentes (toca em "Recentes") → 26.2 Favoritou em Recentes
- Toca em "Ver todos" → 26.5 Meus favoritos · ordem
- Como em outra tela: "Ler QR Code" → 5.1, "Copia e Cola" → 5.2, "Agência e conta" → 11.1
- Sem caminho desenhado: "Você copiou uma chave pedro.alves@email.com Usar"

### 26.1b · Aba Salvos

Tela. [html](../telas/26.1b.html), [imagem](../telas/26.1b.webp). Estado de 26.1 (98% igual). O que é novo no texto: "Contas salvas · 3", "Ver todas".

- Volta. Toca em "Favoritos" → 26.1 Aba Favoritos
- Sem caminho desenhado: "Ver todas"

### 26.1c · Carregando

Carregando. [html](../telas/26.1c.html), [imagem](../telas/26.1c.webp)

Decisão: Os dados chegaram?

- Desvio. Sem toque: Sim, sem favoritos → 26.3 Favoritos vazio
- Desvio. Sem toque: Sim, sem recentes → 26.3b Recentes vazio
- Desvio. Sem toque: Sim, sem contas salvas → 26.3c Salvos vazio
- Sim: sem toque: Carrega → 26.1 Aba Favoritos
- Problema. Sem toque: Não, sem conexão → 26.1d Sem conexão

### 26.1d · Sem conexão

Tela. [html](../telas/26.1d.html), [imagem](../telas/26.1d.webp)

- Volta. Toca em "Tentar de novo" → 26.1c Carregando

### 26.2 · Favoritou em Recentes

Tela. [html](../telas/26.2.html), [imagem](../telas/26.2.webp). Estado de 26.1 (96% igual). O que é novo no texto: "Marcos Lima está nos seus favoritos", "Desfazer".

- Fim do caminho, ou continua em outro fluxo

### 26.3 · Favoritos vazio

Tela. [html](../telas/26.3.html), [imagem](../telas/26.3.webp)

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Enviar por agência e conta" → 11.1

### 26.3b · Recentes vazio

Tela. [html](../telas/26.3b.html), [imagem](../telas/26.3b.webp). Estado de 26.3 (98% igual). O texto é o mesmo, muda o estado.

- Fim do caminho, ou continua em outro fluxo

### 26.3c · Salvos vazio

Tela. [html](../telas/26.3c.html), [imagem](../telas/26.3c.webp). Estado de 26.3 (98% igual). O texto é o mesmo, muda o estado.

- Toca em "Enviar por agência e conta" → 11.1 Para quem (fluxo 11)

### 26.4 · Chave nova · salvar desligado

Tela. [html](../telas/26.4.html), [imagem](../telas/26.4.webp)

- Liga o Salvar nos favoritos (toca em o botão de ícone "Salvar") → 26.4b Salvar ligado, com apelido
- Como em outra tela: "Enviar R$ 80,00" → 2.5
- Sem caminho desenhado: "Trocar"

### 26.4b · Salvar ligado, com apelido

Tela. [html](../telas/26.4b.html), [imagem](../telas/26.4b.webp). Estado de 26.4 (80% igual). O que é novo no texto: "Apelido (opcional)", "Rafa do vôlei", "Fica em Meus favoritos, com a chave e o banco.".

- Toca em "Enviar R$ 80,00" → 2.5 PIN do app (fluxo 2)

### 26.5 · Meus favoritos · ordem

Tela. [html](../telas/26.5.html), [imagem](../telas/26.5.webp)

- Escolhe Mãe (toca em "Mãe") → 26.6 Contato com duas chaves
- Como em outra tela: "Adicionar favorito" → 26.1c

### 26.6 · Contato com duas chaves

Sheet. [html](../telas/26.6.html), [imagem](../telas/26.6.webp). Atrás da sheet: 14.1.

Decisão: O que a pessoa toca?

- Fazer um Pix para Mãe (toca em "Fazer um Pix") → 26.7 Para qual chave
- Toca em "Remover dos favoritos" → 26.8 Remover dos favoritos
- Sem caminho desenhado: "Editar favorito"

### 26.7 · Para qual chave

Sheet. [html](../telas/26.7.html), [imagem](../telas/26.7.webp). Atrás da sheet: 14.1.

- Toca em "Continuar com o CPF" → 2.3 Valor (fluxo 2)
- Sem caminho desenhado: "Continuar com o celular"

### 26.8 · Remover dos favoritos

Sheet. [html](../telas/26.8.html), [imagem](../telas/26.8.webp). Atrás da sheet: 14.1.

- Volta. Toca em "Manter" → 26.6 Contato com duas chaves
- Toca em "Remover dos favoritos" → 26.8b Saiu dos favoritos

### 26.8b · Saiu dos favoritos

Tela. [html](../telas/26.8b.html), [imagem](../telas/26.8b.webp)

- Fim do caminho, ou continua em outro fluxo
- Sem caminho desenhado: "Pai Roberto Alves · CPF"

### 26.9 · Editar conta salva

Tela. [html](../telas/26.9.html), [imagem](../telas/26.9.webp)

- Fim do caminho, ou continua em outro fluxo
- Sem caminho desenhado: "Tirar dos favoritos", "Salvar alterações"

## Regras

### Do desenho original, ninguém confirmou

- **D26.1** Abas Favoritos, Recentes e Salvos. Telas 26.1, 26.1b.
- **D26.2** Uma pessoa pode ter mais de uma chave. Telas 26.6, 26.7.

### Suposição, a validar

- **S26.1** Tirar dos favoritos com várias chaves pede confirmação; depois dá para desfazer. Telas 26.8, 26.8b.
- **S26.2** A ordem é feita à mão, tocando e segurando. Tela 26.5.

## Cuidados

- Tocar na estrela favorita na hora, com "Desfazer" no aviso.
- Quando a pessoa tem 2 chaves, a 26.7 aparece antes do valor.
- Salvar o contato fica desligado por padrão; ligar abre o campo de apelido (26.4b).
