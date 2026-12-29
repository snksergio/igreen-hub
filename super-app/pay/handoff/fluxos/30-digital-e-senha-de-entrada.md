# Fluxo 30 · Digital e senha de entrada

Ligar e desligar a digital, e trocar a senha de entrada com um código.

Grupo: Conta e ajuda. 14 telas. Regras que valem para todos os fluxos: [geral.md](geral.md).

## Como a pessoa chega

- 30.3 Ligar a digital: Liga a chave da digital
- 30.1 Desligar a digital: Desliga a chave da digital
- 30.7 Senha · para onde mandar: Toca em Esqueci minha senha
- 30.7 Senha · para onde mandar, a partir de 13.1f

## Telas e caminhos

### 30.1 · Desligar a digital

Sheet. [html](../telas/30.1.html), [imagem](../telas/30.1.webp). Atrás da sheet: 27.4.

Decisão: Desliga mesmo?

- Sim: toca em "Desligar a digital" → 30.2 Digital desligada
- Toca em "Manter ligada" → 27.4 iGreen Pay (fluxo 27)

### 30.2 · Digital desligada

Tela. [html](../telas/30.2.html), [imagem](../telas/30.2.webp)

- Fim do caminho, ou continua em outro fluxo
- Como em outra tela: "Ver detalhamento Você economizou R$ 184,20 em 2026" → 27.5, "Alterar o PIN de transação Os 6 números de Pix e pagamentos" → 31.1, "Meus celulares Os que podem usar a sua conta" → 38.6, "Central de ajuda Perguntas frequentes" → 32.1b, "Sair da conta Para entrar de novo, só o CPF e a senha" → 33.1b
- Sem caminho desenhado: "Meus dados Nome, CPF, e-mail e celular", "Meus cartões 2 do iGreen e 2 de outros bancos", "Fale conosco Chat, telefone e e-mail", "Buscar atualizações Versão 1.0.0 (480)", "Encerrar a conta iGreen Pay Cancela os cartões e fecha a conta"

### 30.3 · Ligar a digital

Sheet. [html](../telas/30.3.html), [imagem](../telas/30.3.webp). Atrás da sheet: 30.2.

- Toca em "Usar minha digital" → 30.4 Confirme a senha
- Toca em "Agora não" → 27.4 iGreen Pay (fluxo 27)

### 30.4 · Confirme a senha

Tela. [html](../telas/30.4.html), [imagem](../telas/30.4.webp)

Decisão: A senha está certa?

- Sim: toca em "Continuar" → 30.5 Folha do Android
- Problema. Não (toca em "Continuar") → 30.4b Senha errada
- Toca em "Esqueci minha senha" → 30.7 Senha · para onde mandar

### 30.4b · Senha errada

Tela. [html](../telas/30.4b.html), [imagem](../telas/30.4b.webp). Estado de 30.4 (88% igual). O que é novo no texto: "Senha errada. Você ainda tem 2 tentativas.".

- Volta. Digita de novo → 30.4 Confirme a senha
- Como em outra tela: "Esqueci minha senha" → 30.7
- Sem caminho desenhado: "Continuar"

### 30.5 · Folha do Android

Sheet. [html](../telas/30.5.html), [imagem](../telas/30.5.webp). Atrás da sheet: 30.2.

Decisão: O celular reconheceu?

- Sim: sem toque: Encosta o dedo → 30.6 Digital ligada
- Problema. Sem toque: Não → 30.5b Não reconhecida
- Problema. Sem toque: Não, e travou → 30.5c Digital travada

### 30.5b · Não reconhecida

Sheet. [html](../telas/30.5b.html), [imagem](../telas/30.5b.webp). Estado de 30.5 (86% igual). O que é novo no texto: "Não reconhecida. Tente de novo.". Atrás da sheet: 30.2.

- Volta. Tenta outro dedo → 30.5 Folha do Android

### 30.5c · Digital travada

Sheet. [html](../telas/30.5c.html), [imagem](../telas/30.5c.webp). Mesma estrutura de 30.1 (61% igual). O que é novo no texto: "A digital ficou travada", "O celular não reconheceu depois de várias tentativas. Entre c…", "Usar a senha", "Agora não". Atrás da sheet: 27.4.

- Toca em "Usar a senha" → 30.4 Confirme a senha
- Sem caminho desenhado: "Agora não"

### 30.6 · Digital ligada

Tela. [html](../telas/30.6.html), [imagem](../telas/30.6.webp). Estado de 30.2 (98% igual). O que é novo no texto: "Ligada neste celular", "Digital ligada. No próximo login, é só tocar no sensor.".

- Fim do caminho, ou continua em outro fluxo

### 30.7 · Senha · para onde mandar

Tela. [html](../telas/30.7.html), [imagem](../telas/30.7.webp)

- Toca em "Enviar código" → 30.8 Senha · código

### 30.8 · Senha · código

Tela. [html](../telas/30.8.html), [imagem](../telas/30.8.webp)

Decisão: O código está certo?

- Sim: digita o código (termina na etiqueta "Código confirmado") → 30.9 Crie a nova senha
- Problema. Digita o código. Não → 30.8b Código errado

### 30.8b · Código errado

Tela. [html](../telas/30.8b.html), [imagem](../telas/30.8b.webp). Estado de 30.8 (82% igual). O que é novo no texto: "Código errado. Confira o e-mail e digite de novo.", "Reenviar código".

- Volta. Toca em "Reenviar código" → 30.8 Senha · código

### 30.9 · Crie a nova senha

Tela. [html](../telas/30.9.html), [imagem](../telas/30.9.webp)

- Toca em "Salvar senha" → 30.10 Senha nova criada

### 30.10 · Senha nova criada

Tela. [html](../telas/30.10.html), [imagem](../telas/30.10.webp)

- Toca em "Voltar às configurações" → 27.4 iGreen Pay (fluxo 27)

## Regras

### Do desenho original, ninguém confirmou

- **D30.1** A senha de entrada tem 8 ou mais caracteres, com letras e números, e não pode ser a data de nascimento. Tela 30.9.

### Suposição, a validar

- **S30.1** Ligar a digital pede a senha antes. Telas 30.3, 30.4, 30.4b.
- **S30.2** O código da troca de senha vale 10 minutos. Telas 30.7, 30.8, 30.8b.

### Em aberto, é do time técnico

- **T30.1** Trocar a senha desconecta os outros aparelhos? Tela 30.10.

## Cuidados

- A folha da digital (30.5, 30.5b) é do sistema: use a nativa. O desenho só mostra o Android; no iPhone é Face ID ou Touch ID, e os textos mudam.
- A digital entra no app. Pix e pagamentos continuam pedindo o PIN.
- As regras da senha se marcam enquanto a pessoa digita.

## Animações com descrição própria

- **Código errado** (30.8 → 30.8b): As caixas ficam vermelhas, balançam, e o reenviar fica à mão.
- **Digital não reconhecida** (30.5 → 30.5b): O sensor responde na folha do Android, e dá para tentar de novo ali.

Tempos e curvas: [animacoes.md](../sistema/animacoes.md).
