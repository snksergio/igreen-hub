# Fluxo 2 · Área Pix e enviar um Pix

A pessoa escolhe quem recebe, digita o valor, confere e usa o PIN. O sheet do PIN vira a espera e a espera vira o "Pix enviado".

Grupo: Pix. 19 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 2.1c Carregando: Toca em Pix, na home do Pay
- 2.1 Área Pix, a partir de 4.5b, 4.6, 4.8b, 5.5, 5.3e, 5.3d, 6.4c, 6.7, 7.4, 25.4b, 34.3c, 34.5b e mais 18 telas
- 2.2 Para quem, a partir de 13.3, 14.3, 35.1e, 36.10e
- 2.1c Carregando, a partir de 23.1
- 2.5 PIN do app, a partir de 26.4b, 37.1, 37.7
- 2.3 Valor, a partir de 26.7, 38.9

## Telas e caminhos

### 2.1 · Área Pix

Tela. [html](../telas/2.1.html), [imagem](../telas/2.1.webp)

- Toca na busca (toca em "Nome, CPF") → 2.2 Para quem
- Toca em "Ler QR Code" → 5.1 Ler QR Code (fluxo 5)
- Toca em "Copia e Cola" → 5.2 Pix Copia e Cola (fluxo 5)
- Toca em "Agendar" → 4.1 Frequência e início (fluxo 4)
- Toca em "Receber" → 6.1 Receber (fluxo 6)
- Toca em "Cobrar" → 6.2 Cobrar (fluxo 6)
- Toca em "Pix no crédito" → 2.2 Para quem
- Toca em "Minhas chaves" → 7.1b Carregando (fluxo 7)
- Toca em "Limites" → 8.1b Carregando (fluxo 8)
- Toca em "Pix Automático" → 36.1 Como funciona (fluxo 36)
- Toca em "Contestar um Pix" → 34.1 Como funciona (fluxo 34)
- Toca em "Ver todos" → 4.7b Carregando (fluxo 4)
- Toca em "Extrato" → 12.1b Carregando (fluxo 12)
- Sem caminho desenhado: "Novo", "Juliana", "MH Mãe", "Marcos", "Sara", "Pai", "FC Academia"

### 2.1b · Área Pix · código copiado

Tela. [html](../telas/2.1b.html), [imagem](../telas/2.1b.webp). Estado de 2.1 (97% igual). O que é novo no texto: "Colar código Pix", "Fit Center Academia · R$ 89,90", "Colar".

- Toca em "Colar código Pix" → 5.3 Confira o pagamento (fluxo 5)
- Como em outra tela: "Ler QR Code" → 5.1, "Copia e Cola" → 5.2, "Agendar" → 4.1, "Receber" → 6.1, "Cobrar" → 6.2, "Minhas chaves" → 7.1b, "Limites" → 8.1b, "Pix Automático Contas que se pagam sozinhas" → 36.1, "Contestar um Pix Caiu num golpe? Peça a devolução" → 34.1, "Extrato" → 12.1b
- Sem caminho desenhado: "Nome, CPF, celular, e-mail ou chave", "Novo Pix no crédito", "Ver todos"

### 2.1c · Carregando

Carregando. [html](../telas/2.1c.html), [imagem](../telas/2.1c.webp)

Decisão: Os dados chegaram?

- Desvio. Sem toque: Sim, e tem um Pix copiado → 2.1b Área Pix · código copiado
- Sim: sem toque: Carrega → 2.1 Área Pix
- Problema. Sem toque: Não, sem conexão → 2.1d Sem conexão

### 2.1d · Sem conexão

Tela. [html](../telas/2.1d.html), [imagem](../telas/2.1d.webp)

- Volta. Toca em "Tentar de novo" → 2.1c Carregando

### 2.2 · Para quem

Tela. [html](../telas/2.2.html), [imagem](../telas/2.2.webp)

Decisão: A chave existe?

- Sim: Escolhe Juliana Reis (toca em "Juliana Reis") → 2.3 Valor
- Problema. Não foi achada → 2.2b Chave não encontrada
- Como em outra tela: "Agência e conta" → 11.1
- Sem caminho desenhado: "Você copiou uma chave pedro.alves@email.com Usar"

### 2.2b · Chave não encontrada

Tela. [html](../telas/2.2b.html), [imagem](../telas/2.2b.webp)

- Volta. Corrige a chave → 2.2 Para quem
- Toca em "Ler QR Code" → 5.1 Ler QR Code (fluxo 5)
- Toca em "Agência e conta" → 11.1 Para quem (fluxo 11)

### 2.3 · Valor

Tela. [html](../telas/2.3.html), [imagem](../telas/2.3.webp)

Decisão: Cabe no saldo e no limite?

- Sim: toca em "Continuar" → 2.4 Confira o Pix
- Problema. Falta saldo → 2.3d Saldo não cobre
- Problema. Passa do limite da noite → 2.3e Acima do limite da noite
- Desvio. Tem mais de uma conta → 2.3b Valor · várias contas e cartões
- Sem caminho desenhado: "Trocar"

### 2.3b · Valor · várias contas e cartões

Tela. [html](../telas/2.3b.html), [imagem](../telas/2.3b.webp). Estado de 2.3 (80% igual). O que é novo no texto: "Limite disponível R$ 1.700,90", "iGreen Pay crédito •• 4821", "Entra na fatura de janeiro".

- Trocar de onde sai (toca em "iGreen Pay") → 2.3c Pagar com
- Toca em "Continuar" → 2.4 Confira o Pix

### 2.3c · Pagar com

Sheet. [html](../telas/2.3c.html), [imagem](../telas/2.3c.webp). Atrás da sheet: 2.3b.

- Volta. Toca em "Usar o iGreen Pay •• 4821" → 2.3b Valor · várias contas e cartões
- Como em outra tela: "Adicionar cartão" → 3.3
- Sem caminho desenhado: "Usar o saldo do Pay", "Usar a conta Alves Design", "Usar o Nubank •• 4417"

### 2.3d · Saldo não cobre

Tela. [html](../telas/2.3d.html), [imagem](../telas/2.3d.webp). Estado de 2.3 (87% igual). O que é novo no texto: "200", "Faltam R$ 50,00 no saldo", "Depositar R$ 50,00", "Cai na hora com Pix".

- Volta. Muda o valor → 2.3 Valor
- Toca em "Depositar R$ 50,00" → 24.1 Depositar com Pix (fluxo 24)

### 2.3e · Acima do limite da noite

Tela. [html](../telas/2.3e.html), [imagem](../telas/2.3e.webp). Estado de 2.3 (87% igual). O que é novo no texto: "1.200", "Das 20h às 6h, você pode enviar até R$ 1.000,00", "Mudar meu limite", "O aumento vale em até 24 horas".

- Volta. Muda o valor → 2.3 Valor
- Toca em "Mudar meu limite" → 8.1b Carregando (fluxo 8)

### 2.4 · Confira o Pix

Tela. [html](../telas/2.4.html), [imagem](../telas/2.4.webp)

Decisão: A chave é segura?

- Sim: Enviar R$ 50,00 (toca em "Enviar") → 2.5 PIN do app
- Desvio. Tem aviso de golpe (toca em "Enviar") → 2.4b Alerta de golpe
- Toca em "Agendar" → 4.1 Frequência e início (fluxo 4)

### 2.4b · Alerta de golpe

Sheet. [html](../telas/2.4b.html), [imagem](../telas/2.4b.webp). Atrás da sheet: 2.4.

- Toca em "Conheço, quero enviar" → 2.5 PIN do app
- Toca em "Não enviar" → 2.1 Área Pix

### 2.5 · PIN do app

Sheet. [html](../telas/2.5.html), [imagem](../telas/2.5.webp). Atrás da sheet: 2.4.

Decisão: O PIN está certo?

- Sim: digita o PIN (enquanto confere, diz "Enviando Pix") → 2.6 Pix enviado
- Problema. Digita o PIN. Sim, mas o banco não respondeu (enquanto confere, diz "Enviando Pix") → 2.5b Pix não enviado
- Desvio. Digita o PIN. Sim, e vai para análise (enquanto confere, diz "Enviando Pix") → 2.5c Pix em análise
- Problema. Não, digita de novo: fica na mesma tela, os números ficam vermelhos, balançam e limpam
- Problema. Digita. Errou três vezes (os números ficam vermelhos aqui mesmo) → 31.1c PIN bloqueado (fluxo 31)
- Toca em "Esqueci meu PIN" → 37.1 O que vamos pedir (fluxo 37)

### 2.5b · Pix não enviado

Tela. [html](../telas/2.5b.html), [imagem](../telas/2.5b.webp). Mesma estrutura de 2.1d (60% igual). O que é novo no texto: "O Pix não foi enviado", "O banco de Juliana Reis não respondeu. O dinheiro não saiu da…", "Voltar ao Pix".

- Volta. Toca em "Tentar de novo" → 2.5 PIN do app
- Toca em "Voltar ao Pix" → 2.1 Área Pix

### 2.5c · Pix em análise

Tela. [html](../telas/2.5c.html), [imagem](../telas/2.5c.webp)

Decisão: O Pix foi aprovado?

- Sem toque: Sim, depois da análise → 2.6 Pix enviado
- Problema. Sem toque: Não aprovado → 2.5d Pix não aprovado
- Toca em "Voltar ao Pix" → 2.1 Área Pix

### 2.5d · Pix não aprovado

Tela. [html](../telas/2.5d.html), [imagem](../telas/2.5d.webp). Mesma estrutura de 2.5b (91% igual). O que é novo no texto: "O Pix não foi aprovado", "Os R$ 50,00 já voltaram para o seu saldo. Se você conhece que…", "Falar com a gente".

- Toca em "Falar com a gente" → 32.2 Fale conosco (fluxo 32)
- Toca em "Voltar ao Pix" → 2.1 Área Pix

### 2.6 · Pix enviado

Tela. [html](../telas/2.6.html), [imagem](../telas/2.6.webp)

- Toca em "Ver comprovante" → 2.7 Comprovante
- Toca em "Voltar ao Pix" → 2.1 Área Pix

### 2.7 · Comprovante

Tela. [html](../telas/2.7.html), [imagem](../telas/2.7.webp)

- Toca em "Voltar para o início" → 23.1 Home com o convite (fluxo 23)

## Regras

### Do desenho original, ninguém confirmou

- **D2.1** A chave pode ser CPF, CNPJ, e-mail, celular ou aleatória. Também dá para enviar por agência e conta. Tela 2.2.
- **D2.2** A mensagem é opcional. Tela 2.4.
- **D2.3** À noite, das 20h às 6h, vale o limite noturno. Tela 2.3e.

### Suposição, a validar

- **S2.1** Dá para pagar um Pix com o cartão de crédito. O valor entra na fatura e usa o limite. Tarifa e parcelas não estão definidas. Telas 2.3, 2.3c.
- **S2.2** Dá para escolher entre a conta pessoal, a da empresa e cartões de outros bancos. Telas 2.3b, 2.3c.
- **S2.3** O alerta de golpe aparece antes do PIN, e a pessoa ainda pode continuar. Tela 2.4b.
- **S2.4** Um Pix em análise segura o valor. Se não for aprovado, o valor volta para o saldo. Telas 2.5c, 2.5d.

### Em aberto, é do time técnico

- **T2.1** O que dispara o alerta de golpe e a análise, e quanto tempo a análise pode levar. Telas 2.4b, 2.5c.
- **T2.2** Como o app lê a chave copiada. No iPhone, ler a área de transferência mostra um aviso do sistema. Tela 2.1b.

## Cuidados

- O alerta de golpe (2.4b) fica entre a conferência e o PIN. "Não enviar" é o botão principal; "Conheço, quero enviar" vem embaixo, mais fraco.
- Trocar a forma de pagar muda a linha abaixo do valor: saldo disponível no saldo; fatura e limite no crédito.
- Quando o saldo não cobre (2.3d), o texto diz quanto falta e oferece depositar. O botão Continuar fica desligado.
- Do "Pix enviado" (2.6), voltar ou fechar leva à Área Pix, nunca ao PIN. Vale para toda tela de resultado: o caminho que levou até ela sai da pilha.

## Animações com descrição própria

- **Contatos e atalhos** (2.1c → 2.1): Os contatos chegam da direita e os atalhos aparecem um a um, no lugar do esqueleto.
- **PIN certo, no sheet** (2.5 → 2.6): Os seis pontos saltam, o sheet desce e eles viram o anel em volta de quem recebe. O anel fecha e vira o visto.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
