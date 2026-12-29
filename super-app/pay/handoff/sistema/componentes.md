# Componentes

Nomes do shadcn/ui. Medidas em px, que no React Native são os mesmos números sem unidade. Cor, texto, espaço e raio aparecem pelo nome do token. "Ver" aponta a tela que mostra o componente. Se este arquivo e o html de uma tela discordarem, vale o html.

## Estrutura

**Screen** · fundo `background`; por cima, só nos primeiros 460 px, a luz do tema (`backgroundGlow` sobre o degradê `backgroundFrom` → `backgroundVia` → `backgroundTo`), que some entre 38% e 100% da altura. Conteúdo com 16 de margem lateral, títulos com 20. O miolo rola; cabeçalho, rodapé e teclado ficam.

**Header** · altura 52, margem lateral 16, espaço 10. Voltar (IconButton `inverse`), nome da tela em `xl` `extrabold` `snug`, ação à direita. Sem ação, um vazio de 44 mantém o nome no lugar. Ver 2.2.

**Footer** · botões colados embaixo: 12 em cima, 16 dos lados, 30 embaixo, 10 entre eles. Sempre um embaixo do outro, nunca lado a lado. O principal vem primeiro. Ver 40.1.

**Card** · `cardGlow` sobre `card`, borda `border`, raio `3xl`, 2 em cima e embaixo, 16 dos lados. Dentro, linhas separadas por `borderSubtle`. Dentro de sheet ou de Alert é o **card sólido**: `cardSolidGlow` sobre `cardSolid`, raio 25, sombra `md`.

**Sheet** · fundo `popover`, raio `4xl` em cima, borda de cima `input`, sombra `sheet`, puxador 40 x 5 `handle` a 10 do topo, véu `overlay`. Dentro da sheet a tecla usa `keyOnSheet` no lugar de `key`. Fecha arrastando, no véu ou no voltar do Android, menos enquanto confere o PIN. Ver 2.3c.
- **Sheet de alerta** (AlertDialog, título `headingSm` centralizado): um fio de luz na borda de cima e um véu de cor que some em 230 px. Vermelho `226, 96, 82` para bloqueado, atrasado ou que apaga; âmbar `222, 152, 74` para parar e olhar; verde `92, 190, 134` para ligar algo. Ícone de 38 num círculo de 84. Ver 4.8 (vermelho), 2.4b (âmbar), 16.4 (verde). As cores estão em `alertGlow`. Um erro de valor dentro da sheet usa só a luz vermelha, sem o círculo: 8.3.
- **Sheet comum**: título `3xl` ou `2xl` à esquerda, como no html de cada uma.

## Ações

**Button** · altura 54, raio `full`, texto `lg` `extrabold`, largura toda.

| Variante | Fundo | Texto | Detalhe |
|---|---|---|---|
| `default` | `primary` | `primaryForeground` | sombra `button` |
| `secondary` | `secondary` | `foreground` | altura 52, borda `borderStrong` |
| `destructive` | `destructive` | `destructiveForeground` | só para apagar, cancelar ou bloquear |
| `link` | nenhum | `link` ou `destructiveText` | `base` `bold` |
| desligado | `secondary` | `subtleForeground` | sem sombra e sem toque |

Apertado: escala 0,97 e volta.

**IconButton** · 44 x 44, raio `full`. `inverse` (só o Voltar): fundo `inverse`, ícone 19, sombra `sm`. `muted` (Ajuda, Fechar, Mais): fundo `muted`, borda `borderStrong`. `ghost`: sem fundo.

**Chip** · altura 36, 14 dos lados, raio `full`, fundo `muted`, borda `borderStrong`, texto `md` `extrabold`. Atalho de valor (8.2) e ação curta com ícone ("Editar", 8.1). O atalho preenche o valor e não fica marcado.

**Shortcut** · círculo de vidro 64 com ícone 26 e o nome embaixo em `md` `semibold`, 10 de espaço. Ver 15.1.

## Entrada de dados

**Input** · altura 54, raio `xl`, fundo `card`, borda `input`, 16 dos lados, texto `base`. Rótulo em cima em `sm` `bold` `mutedForeground`, a 6. Em foco: contorno `ring` de 2 por dentro. Com erro: contorno `destructiveRing` de 2 e a mensagem embaixo com ícone, em `destructiveText`. Ver 6.5, 6.5b.

**AmountInput** · "R$" em `base`, valor em `displayXl` na tela ou `displayLg` na sheet, `extrabold` `tightest`, centavos em `lg` `subtleForeground`, cursor de 2 em `progress`. O teclado é o Keypad do app, não o do sistema. Ver 2.3.

**Keypad** · 3 colunas, tecla de 54 com raio `lg`, fundo `key`, número `headingMd` `semibold`, 6 entre linhas e 10 entre colunas, 16 dos lados. As teclas de apagar e de vírgula não têm fundo. Ver 2.5.

**PinDots** · 6 pontos: 14 com 14 de espaço na sheet, 16 com 16 em tela própria. Vazio: borda 1,5 `inputStrong`. Cheio: `foreground`. Errado: `destructiveText`. A senha do cartão usa 4. Ver 2.5 (sheet), 19.4 (tela), 31.1b (errado).

**InputOTP** · 6 quadros de 48 x 58, raio `lg`, 8 de espaço, número `headingMd` `extrabold`. O atual tem contorno `ring` e cursor; com erro, todos têm `destructiveRing`. Ver 7.3, 7.3b.

**Switch** · trilho 48 x 28, botão 22 a 3 da borda, anda 20. Desligado: trilho 18% branco. Ligado: `primary`. A linha inteira é o alvo do toque. Ver 1.4.

**RadioItem e Checkbox** · marca de 24 à direita da linha: borda 1,5 `inputStrong`; escolhida, `primary` com visto branco 15. A linha escolhida ganha contorno `ring` de 2 e **o fundo não muda de cor**. O Checkbox é quadrado, raio 7. Ver 2.3c, 1.3.

**Tabs** · trilho de 44, raio `full`, fundo `secondary`, 3 de folga. A escolhida é uma pílula `inverse` com texto `inverseForeground` `extrabold` e sombra `xs`, que desliza. Ver 2.2.

## Mostrar

**ListItem** · altura mínima 64 (68 com contato), 12 entre as partes. Círculo 40 `secondary` com ícone 19, título `base` `bold`, apoio `sm` `mutedForeground`, valor ou `chevron-right` 18 à direita. O texto quebra ou corta; o valor nunca. Ver 2.1.

**Alert** (aviso preso ao card) · moldura com 5 de folga em volta do card sólido, raio `5xl`, sombra `highlight`. O recado fica embaixo do card, dentro da moldura, `sm` `bold`, com ícone num círculo de 24.
- `success`: `successSurface`, `successBorder`, `successText`
- `warning`: `warningSurface`, `warningBorder`, `warningText`
- `muted`: `card`, `border`, `mutedForeground`

O aviso nunca fica solto na tela: sempre pertence a um card. Ver 40.1, 40.7, 40.3.

**Badge** · altura 24, 10 dos lados, raio `full`, `xs` `extrabold`. `success`: `successMuted` e `successMutedForeground`. `warning`: `warningMuted` e `warning`. `destructive`: `destructiveMuted` e `destructiveText`. Ver 6.2.

**Toast** · a 16 dos lados e 30 de baixo (110 se houver rodapé), altura mínima 58, raio `2xl`, fundo `toast`, borda `borderStrong`, sombra `lg`, visto branco 18 num círculo `primary` de 32. Quando não deu certo: ícone `circle-alert` num círculo `track`. Não cobre botão. O tempo na tela não está no desenho: 4 s é sugestão. Ver 15.5b.

**Progress** · altura 8, raio `full`, trilho 12% branco, cheia em `foreground` no cartão ou `progress` no limite do Pix. **Steps**: traços de 4 com 4 de espaço e "1 de 3" ao lado. Ver 15.1, 4.2.

**Timeline** · círculo 28, fio de 2 que liga ao próximo. Feito: `primary` com visto. Agora: contorno `ring` de 2 com ponto de 10, pulsando. Depois: contorno de 2 com 22% de branco e texto `mutedForeground`. Ver 1.9, 40.3.

**Skeleton** · blocos no lugar exato do conteúdo, brilho de 7% a 15% branco correndo da direita para a esquerda em 1,4 s, sem parar. Ver 2.1c.

**StatusScreen** · círculo de vidro 124 com outro de 84 dentro, ícone 36; título `headingLg` `extrabold` `tighter` centralizado; explicação `base`; card com os dados; botões no rodapé. O de dentro é `primary` quando deu certo, `warning` quando algo falhou e `track` quando é espera, falta de conexão, permissão negada ou um não que não é falha. O círculo de fora tem um halo na cor de `glow`. Ver 2.6, 2.5b, 2.1d.

**Receipt** · bilhete com dois recortes redondos de 12 nas laterais e linha tracejada entre eles. Compartilhar gera imagem ou PDF do bilhete, não da tela. Ver 2.7.

**BankCard** · 350 x 221, raio 21, degradê a 118 graus de `bankCard1` a `bankCard4`. Em pé: 156 x 247, raio 12, degradê a 158 graus de `bankCardPortrait1` a `3`, com `card-pattern-portrait.png` por cima. **iGreen Pay é sempre verde e o Premium é sempre escuro.** Número completo só depois do PIN. Ver 3.1, 1.2, 16.8.

**Chart** · 312 x 152 dentro do card, linha 2,5, mês passado tracejado, hoje marcado com ponto. Cores `chart1` a `chart10`, uma por categoria, sempre a mesma. Ver 21.1.

**Avatar** · 40 na lista, 56 em contatos, 80 no perfil. Sem foto: iniciais. As fotos do pacote são de exemplo.

## Estados que toda tela com dados tem

Carregando (Skeleton), sem conexão (StatusScreen com "Tentar de novo"), vazia (explica e oferece a primeira ação) e com conteúdo. Ver 2.1c, 2.1d, 6.8d.
