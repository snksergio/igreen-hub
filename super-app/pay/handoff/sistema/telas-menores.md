# Telas menores e letra grande

O desenho é 390 x 844. As 558 telas foram testadas também em 360 x 800, 375 x 667, 360 x 640, 320 x 568 e em 390 x 844 com a letra em 130%: nada corta, nada fica por cima, todo botão continua alcançável. Exemplos em `telas/pequenas/`. O html de qualquer tela se ajusta sozinho se a janela do navegador tiver o tamanho do aparelho.

## As regras, na ordem em que se aplicam

1. **O miolo rola; o resto fica.** Cabeçalho, botões do rodapé e teclado não saem do lugar. Quando não cabe, quem rola é o conteúdo entre eles.
2. **A área segura é do aparelho.** Os 48 de cima e os 30 a 34 de baixo vêm do sistema. Em aparelho sem entalhe, ficam perto de 24 e 16.
3. **O teclado cede altura antes de esconder conteúdo.** Tecla de 54; em tela de até 740 de altura, 48; de até 660, 44, com 4 entre as linhas. Nunca menos que 44.
4. **Cartão e gráfico encolhem inteiros**, com tudo que há dentro. São desenhos, não layout.

   | Largura | Cartão (350 x 221) | Gráfico (312 x 152) |
   |---|---|---|
   | 390 ou mais | 100% | 100% |
   | 375 a 389 | 95,7% | 95% |
   | 345 a 374 | 91,4% | 90% |
   | 320 a 344 | 80% | 77,5% |

   O texto do eixo do gráfico continua em 12. O comprovante não encolhe: o bilhete acompanha a largura da tela, com os recortes na mesma altura.
5. **Título comprido quebra em duas linhas** em vez de cortar com reticências.
6. **Abaixo de 360 de largura** a margem do cabeçalho passa de 16 para 12, e a troca físico/virtual (15.1) perde os ícones e fica só com o texto.
7. **Leitura de QR Code:** a moldura sobe junto com o texto quando a altura é de até 740 (5.1).
8. **Sheet:** no máximo a altura da tela menos 24. Se passar, rola por dentro.

## Letra grande

- As regras 1, 5 e 8 valem para qualquer aparelho quando a pessoa aumenta a letra.
- Texto corrido, títulos e linhas de lista crescem com o sistema. A altura das linhas é mínima, não fixa.
- Limite o crescimento a 130% (`maxFontSizeMultiplier={1.3}`) no que mora em espaço fixo: teclado, PIN, código, abas, etiquetas e números sobre o cartão.
- O valor digitado encolhe para caber: `adjustsFontSizeToFit` com `minimumFontScale={0.6}` e uma linha.

## Alvo de toque

Links, filtros, corações e "Trocar" têm menos de 44 de altura no desenho. Mantenha o desenho e complete com `hitSlop` até 44 x 44, sem encostar no alvo do lado.
