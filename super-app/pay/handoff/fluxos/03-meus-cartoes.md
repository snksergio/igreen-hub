# Fluxo 3 · Meus cartões

Todos os cartões numa pilha. Tocar num deles traz esse cartão para a frente, sem trocar de tela.

Grupo: Cartão. 11 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 3.1b Carregando: Toca em Meus cartões
- 3.1b Carregando, a partir de 27.4
- 3.4 Escanear o cartão, a partir de 29.3
- 3.1 Meus cartões, a partir de 29.5b, 29.6, 41.6b, 41.7, 41.7b, 41.8
- 3.2 Cartão de outro banco na frente, a partir de 41.1

## Telas e caminhos

### 3.1 · Meus cartões

Tela. [html](../telas/3.1.html), [imagem](../telas/3.1.webp)

Decisão: O que a pessoa toca?

- Adicionar cartão → 3.3 Adicionar cartão
- Toca no Nubank (toca em o botão de ícone "Nubank") → 3.2 Cartão de outro banco na frente
- Toca em "Abrir" → 15.1 Tela do cartão (fluxo 15)
- Como em outra tela: "Gerenciar" → 41.1

### 3.1b · Carregando

Carregando. [html](../telas/3.1b.html), [imagem](../telas/3.1b.webp)

Decisão: Os dados chegaram?

- Desvio. Sem toque: Sim, mas não tem cartão → 3.1d Nenhum cartão
- Sim: sem toque: Carrega → 3.1 Meus cartões
- Problema. Sem toque: Não, sem conexão → 3.1c Sem conexão
- Como em outra tela: "Adicionar cartão" → 3.3

### 3.1c · Sem conexão

Tela. [html](../telas/3.1c.html), [imagem](../telas/3.1c.webp)

- Volta. Toca em "Tentar de novo" → 3.1b Carregando

### 3.1d · Nenhum cartão

Tela. [html](../telas/3.1d.html), [imagem](../telas/3.1d.webp). Mesma estrutura de 3.1c (70% igual). O que é novo no texto: "Nenhum cartão por aqui", "Peça o cartão iGreen ou traga um que você já tem para pagar p…", "Adicionar cartão".

- Toca em "Adicionar cartão" → 3.3 Adicionar cartão

### 3.2 · Cartão de outro banco na frente

Tela. [html](../telas/3.2.html), [imagem](../telas/3.2.webp). Estado de 3.1 (99% igual). O texto é o mesmo, muda o estado.

- Volta. Volta para a pilha (toca em o botão de ícone "Voltar") → 3.1 Meus cartões
- Toca em "Gerenciar" → 41.1 Gerenciar o cartão (fluxo 41)
- Sem caminho desenhado: "Abrir"

### 3.3 · Adicionar cartão

Sheet. [html](../telas/3.3.html), [imagem](../telas/3.3.webp). Atrás da sheet: 3.1.

- Toca em "Trazer de outro banco" → 3.4 Escanear o cartão
- Toca em "Pedir um cartão iGreen" → 1.1 Apresentação do cartão (fluxo 1)

### 3.4 · Escanear o cartão

Tela. [html](../telas/3.4.html), [imagem](../telas/3.4.webp)

Decisão: Deu para ler o cartão?

- Sim: a câmera lê: Enquadra o cartão → 3.5 Confira os dados
- Problema. Sem toque: Câmera não autorizada → 3.4b Câmera não autorizada
- Como em outra tela: "Digitar os dados" → 3.5

### 3.4b · Câmera não autorizada

Tela. [html](../telas/3.4b.html), [imagem](../telas/3.4b.webp). Mesma estrutura de 3.1c (66% igual). O que é novo no texto: "Libere a câmera para continuar", "O celular não deixou o app usar a câmera. Libere nas configur…", "Abrir configurações", "Digitar os dados".

- Volta. Toca em "Abrir configurações" → 3.4 Escanear o cartão
- Toca em "Digitar os dados" → 3.5 Confira os dados

### 3.5 · Confira os dados

Tela. [html](../telas/3.5.html), [imagem](../telas/3.5.webp)

Decisão: O banco aceitou o cartão?

- Sim: toca em "Salvar cartão" → 3.6 Cartão na carteira
- Problema. Recusou (toca em "Salvar cartão") → 3.5b O banco não aceitou

### 3.5b · O banco não aceitou

Tela. [html](../telas/3.5b.html), [imagem](../telas/3.5b.webp). Estado de 3.5 (95% igual). O que é novo no texto: "Confira a data", "482", "O banco recusou".

- Volta. Corrige os dados → 3.5 Confira os dados
- Sem caminho desenhado: "Salvar cartão"

### 3.6 · Cartão na carteira

Tela. [html](../telas/3.6.html), [imagem](../telas/3.6.webp)

- Toca em "Ver meus cartões" → 3.1 Meus cartões
- Toca em "Usar no pagamento automático" → 41.5 Escolher as contas (fluxo 41)

## Regras

### Suposição, a validar

- **S3.1** A carteira junta cartões do iGreen e de outros bancos. Os de fora servem só para pagar dentro do app. Telas 3.1, 3.2, 3.5.
- **S3.2** Dá para adicionar o cartão pela câmera ou digitando. Telas 3.3, 3.4, 3.5.
- **S3.3** O banco confere o cartão sem cobrar nada. Telas 3.5, 3.5b.

### Em aberto, é do time técnico

- **T3.1** O número do cartão de fora vai direto para o serviço que guarda cartões e volta como código. O app não guarda nem registra o número. Qual serviço? Tela 3.5.
- **T3.2** Como os dados do cartão de outro banco são conferidos, e o que o banco responde quando recusa. Tela 3.5b.

## Cuidados

- O cartão tocado vem para a frente na mesma tela (3.1 e 3.2). Os outros descem para a pilha; não é navegação.
- O painel de baixo troca junto com o cartão da frente: fatura no iGreen, usos no app no cartão de fora.
- O cartão de outro banco leva só o nome do banco escrito, sem a logo.

## Animações com descrição própria

- **Cartão da frente** (3.1 → 3.2): O cartão tocado sobe enquanto os outros descem. Já livre, ele passa para a frente e a pilha fecha atrás dele.
- **De volta para a pilha** (3.2 → 3.1): O caminho contrário: ele sobe, entra atrás dos outros e o físico volta para a frente.
- **Cartão enquadrado** (3.4 → 3.5): O tracejado branco fecha em verde e o cartão vai para os dados.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
