// Tokens do iGreen Pay para React Native. Mesmos valores e mesmos nomes de tokens.css, em camelCase.
// Se o app já tem um arquivo de tema, leve estes valores para dentro dele em vez de criar um segundo tema.
export type ThemeName = 'default' | 'premium' | 'champagne'; // iGreen Pay, Premium, Champanhe

const base = {
  // Superfícies
  background: '#060907', // O fundo do app
  backgroundFrom: '#143023', // Começo do degradê do fundo, no canto de cima
  backgroundVia: '#0A1711', // Meio do degradê do fundo
  backgroundTo: '#050806', // Fim do degradê do fundo
  foreground: '#F2F4F3', // Texto principal e ícones
  foregroundStrong: '#FFFFFF', // Texto sobre foto, cartão ou cor forte
  card: 'rgba(255, 255, 255, 0.06)', // Fundo de card e de campo
  cardSolid: '#141816', // Card de dentro do aviso, sem transparência
  popover: '#0F1713', // Fundo da sheet
  toast: '#1A2720', // Fundo do aviso que aparece embaixo
  overlay: 'rgba(0, 0, 0, 0.62)', // Véu escuro atrás da sheet
  inverse: '#FFFFFF', // Aba escolhida e botão Voltar
  inverseForeground: '#111513', // Texto e ícone sobre o inverse
  // Ações
  primary: '#338449', // Botão principal, ligado, confirmado
  primaryForeground: '#FFFFFF', // Texto sobre o primary
  secondary: 'rgba(255, 255, 255, 0.08)', // Botão secundário e círculo dos ícones
  secondaryForeground: '#CDD3CF', // Ícone e texto de apoio sobre o secondary
  muted: 'rgba(255, 255, 255, 0.10)', // Botão redondo de ícone e marcador neutro
  mutedForeground: '#A2AAA5', // Texto de apoio e rótulo
  subtleForeground: '#848C87', // Botão desligado e texto que ainda não foi preenchido
  link: '#5CD394', // Link e ação em texto
  progress: '#5CD394', // Barra que enche e passo já feito
  track: 'rgba(255, 255, 255, 0.14)', // Trilho da barra e do interruptor desligado
  key: 'rgba(255, 255, 255, 0.09)', // Tecla do teclado numérico
  handle: 'rgba(255, 255, 255, 0.24)', // Puxador da sheet
  // Avisos
  destructive: '#A9403A', // Botão que apaga, cancela ou bloqueia
  destructiveForeground: '#FFFFFF', // Texto sobre o destructive
  destructiveText: '#FF9A90', // Mensagem de erro e ação perigosa em texto
  destructiveRing: '#F26D63', // Contorno do campo com erro
  destructiveMuted: '#4D1F1F', // Fundo da etiqueta de erro
  successText: '#9BE6BC', // Texto do aviso verde
  successMuted: '#1B4D2E', // Fundo da etiqueta de concluído
  successMutedForeground: '#7BE0A6', // Texto da etiqueta de concluído
  successBorder: 'rgba(92, 211, 148, 0.30)', // Borda do aviso verde
  warning: '#F5C451', // Círculo de atenção e texto da etiqueta pendente
  warningForeground: '#2B2208', // Ícone sobre o warning
  warningText: '#F7D27A', // Texto do aviso amarelo
  warningMuted: '#4A3A12', // Fundo da etiqueta pendente
  warningBorder: 'rgba(245, 196, 81, 0.32)', // Borda do aviso amarelo
  // Linhas
  border: 'rgba(255, 255, 255, 0.10)', // Borda do card
  borderSubtle: 'rgba(255, 255, 255, 0.08)', // Linha entre os itens de uma lista
  borderStrong: 'rgba(255, 255, 255, 0.16)', // Borda do botão secundário e do botão redondo
  input: 'rgba(255, 255, 255, 0.12)', // Borda do campo
  inputStrong: 'rgba(255, 255, 255, 0.34)', // Borda do rádio e da caixa de marcar
  ring: '#5CD394', // Contorno do que está escolhido ou em foco
  // Categorias e gráficos
  chart1: '#1E9E58', // Mercado
  chart2: '#338CED', // Transporte
  chart3: '#A88300',
  chart4: '#8A75E8',
  chart5: '#00808A',
  chart6: '#5660D4',
  chart7: '#A64EC0',
  chart8: '#DB6428',
  chart9: '#C84F8E',
  chart10: '#9A5F3C',
  // O cartão do banco
  bankCard1: '#1F6B46',
  bankCard2: '#0F432C',
  bankCard3: '#185A3A',
  bankCard4: '#0A301E',
  bankCardPortrait1: '#2B8054',
  bankCardPortrait2: '#145237',
  bankCardPortrait3: '#0C3823',
  bankCardAction: '#FFFFFF',
  bankCardActionForeground: '#0F3D27',
};
export type ThemeColors = typeof base;

// Cada tema troca só o que muda
export const colors: Record<ThemeName, ThemeColors> = {
  default: base,
  premium: {
    ...base,
    background: '#070808',
    backgroundFrom: '#222323',
    backgroundVia: '#0F1010',
    backgroundTo: '#060606',
    popover: '#151616',
    toast: '#232625',
    bankCard1: '#353736',
    bankCard2: '#222423',
    bankCard3: '#2C2E2D',
    bankCard4: '#1D1E1E',
    bankCardPortrait1: '#222524',
    bankCardPortrait2: '#0D0E0E',
    bankCardPortrait3: '#060707',
    bankCardAction: '#338449',
    bankCardActionForeground: '#FFFFFF',
  },
  champagne: {
    ...base,
    background: '#0A0906',
    backgroundFrom: '#2A2519',
    backgroundVia: '#14110B',
    backgroundTo: '#080705',
    popover: '#191610',
    toast: '#2A261C',
    bankCard1: '#CDB689',
    bankCard2: '#957E53',
    bankCard3: '#B39B6E',
    bankCard4: '#665537',
    bankCardPortrait1: '#222524',
    bankCardPortrait2: '#0D0E0E',
    bankCardPortrait3: '#060707',
    bankCardAction: '#338449',
    bankCardActionForeground: '#FFFFFF',
  },
};

// Superfícies de mais de uma camada, na sintaxe de CSS. Como desenhar cada uma está em css-para-rn.md
export const surfaces: Record<ThemeName, Record<'backgroundGlow' | 'cardGlow' | 'cardSolidGlow' | 'successSurface' | 'warningSurface' | 'destructiveSurface', string>> = {
  default: {
    backgroundGlow: 'radial-gradient(115% 95% at 0% 0%, rgba(119, 211, 162, 0.228) 0%, rgba(119, 211, 162, 0.072) 34%, rgba(119, 211, 162, 0) 64%)',
    cardGlow: 'radial-gradient(130% 100% at 0% 0%, rgba(119, 211, 162, 0.11) 0%, rgba(119, 211, 162, 0.033) 30%, rgba(119, 211, 162, 0) 58%)',
    cardSolidGlow: 'radial-gradient(130% 100% at 0% 0%, rgba(119, 211, 162, 0.099) 0%, rgba(119, 211, 162, 0.022) 32%, rgba(119, 211, 162, 0) 58%)',
    successSurface: 'linear-gradient(180deg, rgba(92,211,148,0.17) 0%, rgba(92,211,148,0.10) 100%)',
    warningSurface: 'linear-gradient(180deg, rgba(245,196,81,0.17) 0%, rgba(245,196,81,0.10) 100%)',
    destructiveSurface: 'linear-gradient(180deg, rgba(255,120,104,0.18) 0%, rgba(255,120,104,0.10) 100%)',
  },
  premium: {
    backgroundGlow: 'radial-gradient(115% 95% at 0% 0%, rgba(255, 255, 255, 0.19) 0%, rgba(255, 255, 255, 0.06) 34%, rgba(255, 255, 255, 0) 64%)',
    cardGlow: 'radial-gradient(130% 100% at 0% 0%, rgba(255, 255, 255, 0.1) 0%, rgba(255, 255, 255, 0.03) 30%, rgba(255, 255, 255, 0) 58%)',
    cardSolidGlow: 'radial-gradient(130% 100% at 0% 0%, rgba(255, 255, 255, 0.09) 0%, rgba(255, 255, 255, 0.02) 32%, rgba(255, 255, 255, 0) 58%)',
    successSurface: 'linear-gradient(180deg, rgba(92,211,148,0.17) 0%, rgba(92,211,148,0.10) 100%)',
    warningSurface: 'linear-gradient(180deg, rgba(245,196,81,0.17) 0%, rgba(245,196,81,0.10) 100%)',
    destructiveSurface: 'linear-gradient(180deg, rgba(255,120,104,0.18) 0%, rgba(255,120,104,0.10) 100%)',
  },
  champagne: {
    backgroundGlow: 'radial-gradient(115% 95% at 0% 0%, rgba(235, 214, 168, 0.19) 0%, rgba(235, 214, 168, 0.06) 34%, rgba(235, 214, 168, 0) 64%)',
    cardGlow: 'radial-gradient(130% 100% at 0% 0%, rgba(235, 214, 168, 0.1) 0%, rgba(235, 214, 168, 0.03) 30%, rgba(235, 214, 168, 0) 58%)',
    cardSolidGlow: 'radial-gradient(130% 100% at 0% 0%, rgba(235, 214, 168, 0.09) 0%, rgba(235, 214, 168, 0.02) 32%, rgba(235, 214, 168, 0) 58%)',
    successSurface: 'linear-gradient(180deg, rgba(92,211,148,0.17) 0%, rgba(92,211,148,0.10) 100%)',
    warningSurface: 'linear-gradient(180deg, rgba(245,196,81,0.17) 0%, rgba(245,196,81,0.10) 100%)',
    destructiveSurface: 'linear-gradient(180deg, rgba(255,120,104,0.18) 0%, rgba(255,120,104,0.10) 100%)',
  },
};

// A luz de cada tema, em r, g, b: serve para o halo atrás do círculo de resultado
export const glow: Record<ThemeName, string> = { default: '119, 211, 162', premium: '255, 255, 255', champagne: '235, 214, 168' };
// Sheet de alerta: a cor da luz, em r, g, b, e a cor do ícone. Fio de cima 0.8, brilho 0.15, véu de 0.09 a 0 em 230 px
export const alertGlow = {
  destructive: { rgb: '226, 96, 82', icon: '#F0A198' },
  warning: { rgb: '222, 152, 74', icon: '#E9C08A' },
  success: { rgb: '92, 190, 134', icon: '#9AD9B6' },
} as const;
export const keyOnSheet = 'rgba(255, 255, 255, 0.06)'; // Tecla do teclado dentro de uma sheet, no lugar de key

export const fontFamily = 'Manrope';
export const fontSize = {
  '2xs': 11, // Rótulo pequeno em maiúsculas
  xs: 12, // Etiqueta e nota
  sm: 13, // Apoio de linha e aviso
  md: 14, // Texto secundário
  base: 15, // Título de linha e texto corrido
  lg: 16, // Botão
  xl: 17, // Nome da tela, no topo
  '2xl': 18, // Título de seção
  '3xl': 20, // Título de sheet pequena
  headingSm: 22, // Título de sheet
  headingMd: 24, // Número do teclado
  headingLg: 26, // Título de status
  displaySm: 32, // Valor em comprovante
  displayMd: 36, // Valor em destaque
  displayLg: 40, // Valor digitado
  displayXl: 44, // Valor na conferência
} as const;
export const fontWeight = {
  normal: '400', // Texto corrido e apoio
  medium: '500', // Raro: data da fatura
  semibold: '600', // Rótulo e número do teclado
  bold: '700', // Título de linha
  extrabold: '800', // Título e botão
} as const;
export const lineHeight = {
  '4': 16,
  '5': 20,
  '6': 24,
  '7': 28,
  '8': 32,
  '3.5': 14,
  '4.5': 18,
  '5.5': 22,
  '6.5': 26,
  '7.5': 30,
  '9.5': 38,
  '10.5': 42,
  '11.5': 46,
  '12.5': 50,
} as const;
// No React Native o espaço entre letras é em pontos: letterSpacing = tracking * fontSize
export const tracking = {
  tightest: -0.035, // Valores grandes
  tighter: -0.03, // Título de status
  tight: -0.02, // Título de sheet
  snug: -0.01, // Nome da tela
  wide: 0.02, // Sigla no círculo
  wider: 0.04, // Bandeira do cartão
  widest: 0.08, // Rótulo em maiúsculas
} as const;
export const spacing = {
  '1': 4,
  '2': 8,
  '3': 12,
  '4': 16,
  '5': 20,
  '6': 24,
  '7': 28,
  '8': 32,
  '10': 40,
  '0.5': 2,
  '1.5': 6,
  '2.5': 10,
  '3.5': 14,
  '4.5': 18,
  '5.5': 22,
  '6.5': 26,
  '7.5': 30,
} as const;
export const radius = {
  xs: 6, // Miniatura de cartão
  sm: 8, // Logo pequeno
  md: 14, // Bloco pequeno
  lg: 16, // Tecla
  xl: 18, // Campo
  '2xl': 20, // Card pequeno
  '3xl': 24, // Card
  '4xl': 28, // Topo da sheet
  '5xl': 30, // Aviso (o card de dentro usa 5xl − 5 px)
  full: 9999,
} as const;
export const shadow = {
  xs: '0 2px 6px rgba(0,0,0,0.35)', // Aba escolhida
  sm: '0 6px 16px -6px rgba(0,0,0,0.45)', // Botão Voltar
  md: '0 6px 16px -8px rgba(0,0,0,0.7)', // Card de dentro do aviso
  lg: '0 18px 40px -12px rgba(0,0,0,0.9)', // Aviso que aparece embaixo
  sheet: '0 -20px 50px rgba(0,0,0,0.6)', // Sheet
  button: 'inset 0 1px 0 rgba(255,255,255,0.22), 0 8px 18px -8px rgba(0,0,0,0.6)', // Botão principal
  highlight: 'inset 0 1px 0 rgba(255,255,255,0.06)', // Fio de luz no topo do card
  ring: 'inset 0 0 0 2px #5CD394', // Escolhido ou em foco
  ringDestructive: 'inset 0 0 0 2px #F26D63', // Campo com erro
} as const;
export const easing = {
  out: [0.22, 1, 0.36, 1], // Tudo que chega
  inOut: [0.65, 0, 0.35, 1], // O que se desenha ou troca de lugar
  in: [0.5, 0, 0.9, 0.4], // O que sai
  spring: [0.34, 1.4, 0.5, 1], // Passa um pouco do ponto e volta: interruptor, toast e círculo de resultado
} as const; // argumentos de um cubic-bezier
export const duration = {
  fast: 200, // Troca de cor e de estado no toque
  normal: 320, // Círculo, ícone, alerta
  slow: 460, // Aba, card novo, sheet sobre sheet
  slower: 520, // Sheet que sobe
  fill: 860, // Barra que enche e valor que corre
} as const; // ms
