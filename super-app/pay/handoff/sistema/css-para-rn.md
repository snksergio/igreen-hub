# Do html para o React Native

O html de `telas/` é CSS de navegador, porque é a forma exata de guardar o desenho. Esta tabela diz o que cada recurso vira. Onde há versão mínima, confira a do app antes de escolher; os requisitos são da documentação oficial do React Native e do Reanimated, lida em dezembro de 2026.

| No html | No React Native |
|---|---|
| `var(--spacing-4)`, `var(--card)` | O token de mesmo nome em `tokens.ts`: `spacing['4']`, `colors[tema].card` |
| `display: flex` sem direção | `flexDirection: 'row'`. No React Native o padrão é coluna |
| `display: grid` com N colunas | Linha com `flex: 1` em cada filho e `gap` |
| `position: absolute; inset: 0` | O mesmo, `inset` existe |
| `box-shadow` | `boxShadow` com o mesmo texto. Pede New Architecture; por fora, Android 9; por dentro (`inset`), Android 10. Sem isso: `elevation` no Android e `shadow*` no iOS, e o contorno `ring` vira `borderWidth: 2` com 2 a menos de folga |
| `linear-gradient` | O componente de degradê que o app já usa. Sem ele, `backgroundImage`, documentado a partir da 0.87; da 0.78 à 0.86 o nome é `experimental_backgroundImage` |
| `radial-gradient` (a luz do fundo e dos cards) | A mesma `backgroundImage`. Sem ela: no fundo, a imagem `background-default.webp`, `-premium` ou `-champagne`; nos cards, um degradê linear a 135 graus com as mesmas três cores |
| `mask-image` no fundo | A imagem de fundo já vem apagada embaixo. Se desenhar em código, ponha por cima um degradê de transparente a `background`, de 38% a 100% dos 460 px |
| `backdrop-filter: blur` | Só a cor translúcida. Atrás há um degradê liso e o desfoque não aparece. A exceção é o card do saldo (23.1) |
| Cartão em pé com textura | Degradê `bankCardPortrait` e `card-pattern-portrait.png` por cima |
| `noise.svg`, `mix-blend-mode` | Pode ficar de fora: é uma granulação quase invisível, só em 23.1, 23.1b, 23.6 e no cartão em pé |
| `letter-spacing: var(--tracking-tight)` | `letterSpacing: tracking.tight * tamanho`. O html usa `em` e o React Native usa pontos |
| `font-weight` | O peso certo da Manrope. Se o app carrega um arquivo por peso, cada peso é uma família |
| `line-height` | O mesmo número. No Android, `includeFontPadding: false` para o texto não descer |
| `font-variant-numeric: tabular-nums` | `fontVariant: ['tabular-nums']` em todo valor, data e código |
| `text-wrap: balance` | Título de até duas linhas: quebre como na imagem. No Android, `textBreakStrategy="balanced"` |
| `text-overflow: ellipsis` | `numberOfLines={1}` |
| `-webkit-line-clamp: 2` | `numberOfLines={2}` |
| `:has(input:checked)`, `input + label` | Estado do componente. O html usa CSS para a tela reagir sem código |
| `::before`, `::after` | Uma `View` a mais |
| `details` e `summary` | Estado aberto ou fechado, com a altura animada |
| `overflow-x: auto` | `ScrollView horizontal`, com a margem de 16 dentro do `contentContainerStyle` |
| `scroll-snap` | `snapToInterval` |
| `border: 1px solid` | `borderWidth: 1`. Linha entre itens também é 1, não `hairlineWidth` |
| `border: 1.5px dashed` | `borderStyle: 'dashed'` com `borderWidth` nos quatro lados. A linha tracejada do comprovante é um svg |
| `transform: perspective(…) rotateX(…)` | `transform: [{ perspective }, { rotateX }]`, nessa ordem |
| `animation`, `transition` | `animacoes.md` traz os tempos. Não traduza o CSS da tela linha por linha |
| `outline` | `boxShadow` com `spread` ou uma `View` em volta |
| `cursor`, `user-select`, `:hover` | Não existem no celular |

O Reanimated 4 só funciona com a New Architecture e precisa do pacote `react-native-worklets` na versão compatível. Se o app está na arquitetura antiga, continue no Reanimated que ele já tem.

## Lista longa e teclado

- Extrato, faturas, favoritos e contatos são listas de verdade (`FlatList` ou a que o app usa), não um `ScrollView` com tudo dentro.
- O Keypad do Pay é do app. Só busca, nome, e-mail, motivo e conversa abrem o teclado do aparelho; nesses, o rodapé sobe junto.
- O QR Code é gerado a partir do código do Pix. Os `qr-code-sample-*` são só desenho.
