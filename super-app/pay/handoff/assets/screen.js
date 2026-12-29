// Só para abrir as telas no navegador: desenha os ícones de data-icon e troca o tema (?theme=premium ou ?theme=champagne)
document.documentElement.dataset.theme = new URLSearchParams(location.search).get('theme') || 'default';
const ICONS = {
 "arrow-left": [
  "0 0 24 24",
  1,
  "<path d=\"m12 19-7-7 7-7\"><\/path><path d=\"M19 12H5\"><\/path>"
 ],
 "circle-question-mark": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"10\"><\/circle><path d=\"M9.09 9a3 3 0 0 1 5.83 1c0 2-3 3-3 3\"><\/path><path d=\"M12 17h.01\"><\/path>"
 ],
 "credit-card": [
  "0 0 24 24",
  1,
  "<rect width=\"20\" height=\"14\" x=\"2\" y=\"5\" rx=\"2\"><\/rect><path d=\"M2 10h20\"><\/path>"
 ],
 "zap": [
  "0 0 24 24",
  1,
  "<path d=\"M4 14a1 1 0 0 1-.78-1.63l9.9-10.2a.5.5 0 0 1 .86.46l-1.92 6.02A1 1 0 0 0 13 10h7a1 1 0 0 1 .78 1.63l-9.9 10.2a.5.5 0 0 1-.86-.46l1.92-6.02A1 1 0 0 0 11 14z\"><\/path>"
 ],
 "sliders-horizontal": [
  "0 0 24 24",
  1,
  "<path d=\"M10 5H3\"><\/path><path d=\"M12 19H3\"><\/path><path d=\"M14 3v4\"><\/path><path d=\"M16 17v4\"><\/path><path d=\"M21 12h-9\"><\/path><path d=\"M21 19h-5\"><\/path><path d=\"M21 5h-7\"><\/path><path d=\"M8 10v4\"><\/path><path d=\"M8 12H3\"><\/path>"
 ],
 "pix": [
  "0 0 24 24",
  1,
  "<path d=\"M12 3 21 12 12 21 3 12Z\"><\/path><path d=\"M12 8.5 15.5 12 12 15.5 8.5 12Z\"><\/path>"
 ],
 "coins": [
  "0 0 24 24",
  1,
  "<circle cx=\"8\" cy=\"8\" r=\"6\"><\/circle><path d=\"M18.09 10.37A6 6 0 1 1 10.34 18\"><\/path><path d=\"M7 6h1v4\"><\/path><path d=\"m16.71 13.88.7.71-2.82 2.82\"><\/path>"
 ],
 "gem": [
  "0 0 24 24",
  1,
  "<path d=\"M6 3h12l4 6-10 13L2 9Z\"><\/path><path d=\"M11 3 8 9l4 13 4-13-3-6\"><\/path><path d=\"M2 9h20\"><\/path>"
 ],
 "headset": [
  "0 0 24 24",
  1,
  "<path d=\"M3 11h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-5Zm0 0a9 9 0 1 1 18 0m0 0v5a2 2 0 0 1-2 2h-1a2 2 0 0 1-2-2v-3a2 2 0 0 1 2-2h3Z\"><\/path><path d=\"M21 16v2a4 4 0 0 1-4 4h-5\"><\/path>"
 ],
 "x": [
  "0 0 24 24",
  1,
  "<path d=\"M18 6 6 18\"><\/path><path d=\"m6 6 12 12\"><\/path>"
 ],
 "card-chip": [
  "0 0 26 20",
  0,
  "<defs><linearGradient id=\"chipMini\" x1=\"0\" y1=\"0\" x2=\"1\" y2=\"1\"><stop offset=\"0\" stop-color=\"#E2E4E3\"/><stop offset=\"0.38\" stop-color=\"#ABAFAD\"/><stop offset=\"0.62\" stop-color=\"#D2D5D3\"/><stop offset=\"1\" stop-color=\"#868B89\"/><\/linearGradient><\/defs><rect width=\"26\" height=\"20\" rx=\"4\" fill=\"url(#chipMini)\"/><rect x=\"0.5\" y=\"0.5\" width=\"25\" height=\"19\" rx=\"3.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.28)\" stroke-width=\"1\"/><g stroke=\"rgba(50,54,52,0.55)\" stroke-width=\"0.6\" fill=\"none\"><path d=\"M0 7h8M0 13h8M18 7h8M18 13h8M8 10h10\"/><rect x=\"8\" y=\"0.4\" width=\"10\" height=\"19.2\" rx=\"1.5\"/><\/g>"
 ],
 "check": [
  "0 0 24 24",
  1,
  "<path d=\"M20 6 9 17l-5-5\"><\/path>"
 ],
 "user": [
  "0 0 24 24",
  1,
  "<path d=\"M19 21v-2a4 4 0 0 0-4-4H9a4 4 0 0 0-4 4v2\"><\/path><circle cx=\"12\" cy=\"7\" r=\"4\"><\/circle>"
 ],
 "chevron-down": [
  "0 0 24 24",
  1,
  "<path d=\"m6 9 6 6 6-6\"><\/path>"
 ],
 "globe": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"10\"><\/circle><path d=\"M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20\"><\/path><path d=\"M2 12h20\"><\/path>"
 ],
 "landmark": [
  "0 0 24 24",
  1,
  "<line x1=\"3\" x2=\"21\" y1=\"22\" y2=\"22\"><\/line><line x1=\"6\" x2=\"6\" y1=\"18\" y2=\"11\"><\/line><line x1=\"10\" x2=\"10\" y1=\"18\" y2=\"11\"><\/line><line x1=\"14\" x2=\"14\" y1=\"18\" y2=\"11\"><\/line><line x1=\"18\" x2=\"18\" y1=\"18\" y2=\"11\"><\/line><polygon points=\"12 2 20 7 4 7\"><\/polygon>"
 ],
 "house": [
  "0 0 24 24",
  1,
  "<path d=\"M15 21v-8a1 1 0 0 0-1-1h-4a1 1 0 0 0-1 1v8\"><\/path><path d=\"M3 10a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2z\"><\/path>"
 ],
 "plus": [
  "0 0 24 24",
  1,
  "<path d=\"M5 12h14\"><\/path><path d=\"M12 5v14\"><\/path>"
 ],
 "truck": [
  "0 0 24 24",
  1,
  "<path d=\"M14 18V6a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2v11a1 1 0 0 0 1 1h2\"><\/path><path d=\"M15 18H9\"><\/path><path d=\"M19 18h2a1 1 0 0 0 1-1v-3.65a1 1 0 0 0-.22-.624l-3.48-4.35A1 1 0 0 0 17.52 8H14\"><\/path><circle cx=\"17\" cy=\"18\" r=\"2\"><\/circle><circle cx=\"7\" cy=\"18\" r=\"2\"><\/circle>"
 ],
 "circle-alert": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"10\"><\/circle><line x1=\"12\" x2=\"12\" y1=\"8\" y2=\"12\"><\/line><line x1=\"12\" x2=\"12.01\" y1=\"16\" y2=\"16\"><\/line>"
 ],
 "info": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"10\"><\/circle><path d=\"M12 16v-4\"><\/path><path d=\"M12 8h.01\"><\/path>"
 ],
 "delete": [
  "0 0 24 24",
  1,
  "<path d=\"M10 5a2 2 0 0 0-1.344.519l-6.328 5.74a1 1 0 0 0 0 1.481l6.328 5.741A2 2 0 0 0 10 19h10a2 2 0 0 0 2-2V7a2 2 0 0 0-2-2z\"><\/path><path d=\"m12 9 6 6\"><\/path><path d=\"m18 9-6 6\"><\/path>"
 ],
 "lock": [
  "0 0 24 24",
  1,
  "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"><\/rect><path d=\"M7 11V7a5 5 0 0 1 10 0v4\"><\/path>"
 ],
 "sun": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"4\"><\/circle><path d=\"M12 2v2\"><\/path><path d=\"M12 20v2\"><\/path><path d=\"m4.93 4.93 1.41 1.41\"><\/path><path d=\"m17.66 17.66 1.41 1.41\"><\/path><path d=\"M2 12h2\"><\/path><path d=\"M20 12h2\"><\/path><path d=\"m6.34 17.66-1.41 1.41\"><\/path><path d=\"m19.07 4.93-1.41 1.41\"><\/path>"
 ],
 "glasses": [
  "0 0 24 24",
  1,
  "<circle cx=\"6\" cy=\"15\" r=\"4\"><\/circle><circle cx=\"18\" cy=\"15\" r=\"4\"><\/circle><path d=\"M14 15a2 2 0 0 0-2-2 2 2 0 0 0-2 2\"><\/path><path d=\"M2.5 13 5 7c.7-1.3 1.4-2 3-2\"><\/path><path d=\"M21.5 13 19 7c-.7-1.3-1.5-2-3-2\"><\/path>"
 ],
 "scan-face": [
  "0 0 24 24",
  1,
  "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"><\/path><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"><\/path><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"><\/path><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"><\/path><path d=\"M8 14s1.5 2 4 2 4-2 4-2\"><\/path><path d=\"M9 9h.01\"><\/path><path d=\"M15 9h.01\"><\/path>"
 ],
 "camera-off": [
  "0 0 24 24",
  1,
  "<line x1=\"2\" x2=\"22\" y1=\"2\" y2=\"22\"><\/line><path d=\"M7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16\"><\/path><path d=\"M9.5 4h5L17 7h3a2 2 0 0 1 2 2v7.5\"><\/path><path d=\"M14.121 15.121A3 3 0 1 1 9.88 10.88\"><\/path>"
 ],
 "igreen-symbol": [
  "0 0 1187 1666",
  0,
  "\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M599.933 799.886C490.601 893.489 401.13 1000.15 373.033 1153.95H373.141C376.592 1153.95 379.346 1154.08 381.631 1154.2C385.429 1154.4 387.943 1154.52 390.253 1153.83C410.777 1147.38 431.39 1141.19 452.003 1135C500.336 1120.48 548.675 1105.95 595.92 1088.11C837.075 997.161 913.555 772.333 836.128 526.042C834.917 526.283 833.672 526.436 832.418 526.589C829.62 526.937 826.808 527.285 824.401 528.584C796.983 543.603 769.516 558.53 742.048 573.457C667.512 613.964 592.971 654.48 519.333 696.761C442.014 741.134 384.126 805.194 356.029 895.039C354.935 898.552 352.186 901.502 350.673 903.129C350.277 903.548 349.97 903.88 349.794 904.111C341.734 896.404 334.186 888.089 326.74 879.892C310.678 862.198 295.123 845.067 276.063 835.841C215.099 806.248 152.627 779.937 89.4901 753.351C64.3405 742.755 39.0845 732.123 13.7786 721.216C-17.7002 831.638 5.22211 927.123 77.7914 1010.33C143.707 1086.01 226.099 1118.2 327.297 1112.78C308.388 1022.17 262.437 952.906 205.501 889.618C256.29 916.972 284.417 963.937 313.495 1012.5C326.994 1035.05 340.703 1057.94 356.976 1079.37C403.562 949.03 481.203 854.542 599.933 799.886ZM475.496 1267.69C449.244 1267.69 427.963 1289.98 427.963 1317.48C427.963 1344.98 449.244 1367.27 475.496 1367.27H872.676C898.928 1367.27 920.209 1344.98 920.209 1317.48C920.209 1289.98 898.928 1267.69 872.676 1267.69H475.496ZM473.387 1440.02C473.387 1412.52 494.668 1390.23 520.919 1390.23H825.138C851.395 1390.23 872.676 1412.52 872.676 1440.02C872.676 1467.52 851.395 1489.81 825.138 1489.81H520.919C494.668 1489.81 473.387 1467.52 473.387 1440.02ZM554.665 1510.56C531.362 1510.56 512.468 1530.35 512.468 1554.76C512.468 1574.85 524.142 1592.9 541.942 1600.36L580.736 1616.62C587.927 1619.63 594.289 1624.47 599.249 1630.7C636.544 1677.58 705.29 1677.58 742.585 1630.7C747.546 1624.47 753.907 1619.63 761.099 1616.62L799.892 1600.36C817.693 1592.9 829.366 1574.85 829.366 1554.76C829.366 1530.35 810.472 1510.56 787.169 1510.56H554.665Z\" fill=\"currentColor\"/>\n<path fill-rule=\"evenodd\" clip-rule=\"evenodd\" d=\"M1155.31 236.022C1165.56 226.036 1175.83 216.033 1186.14 206.026H1186.03C1183.98 203.21 1182.24 200.699 1180.67 198.422C1177.78 194.245 1175.43 190.86 1172.7 187.847C1170.69 185.591 1168.7 183.318 1166.7 181.044C1158.7 171.919 1150.69 162.779 1141.8 154.705C1032.05 54.9451 902.105 7.61434 758.925 0.963847C602.939 -6.24149 453.94 26.1253 327.692 125.996C150.542 266.214 84.508 458.309 108.955 686.977C111.704 713.027 125.989 725.663 148.428 732.204C214.776 751.6 279.119 775.543 334.571 823.429C336.274 821.373 337.978 819.333 339.677 817.292C370.718 780.084 399.919 745.075 381.557 690.639C378.847 682.559 378.051 673.814 377.256 665.054C376.841 660.472 376.426 655.89 375.737 651.401C341.977 434.254 486.958 246.927 697.122 234.956C814.27 228.194 915.013 266.99 1002.11 348.128C1008.78 354.335 1025.71 359.989 1029.73 356.22C1072.13 317.063 1113.57 276.691 1155.31 236.022ZM497.977 1159.96C493.818 1161.5 488.979 1163.3 483.043 1165.38C488.726 1168.08 493.271 1170.39 497.108 1172.35C503.846 1175.79 508.415 1178.12 513.205 1179.46C735.647 1241.87 944.541 1207.39 1139.05 1079.81C1152.49 1071.05 1164.97 1048 1165.19 1031.48C1166.34 936.566 1166.02 841.593 1165.69 746.604C1165.55 702.273 1165.4 657.936 1165.4 613.599C1165.4 593.758 1157.99 586.777 1138.73 587.11C1079.57 588.22 1020.31 588.772 961.155 586.89C934.064 586 926.867 595.977 927.292 623.024C927.981 665.034 927.873 707.044 927.771 749.054C927.663 791.064 927.556 833.073 928.244 875.083C928.771 910.22 918.719 932.501 885.383 946.579C856.496 958.771 826.441 974.956 804.749 997.564C723.686 1081.92 624.528 1126.92 515.846 1153.97C510.515 1155.31 505.305 1157.24 497.977 1159.96Z\" fill=\"currentColor\"/>\n"
 ],
 "user-x": [
  "0 0 24 24",
  1,
  "<path d=\"M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2\"><\/path><circle cx=\"9\" cy=\"7\" r=\"4\"><\/circle><line x1=\"17\" x2=\"22\" y1=\"8\" y2=\"13\"><\/line><line x1=\"22\" x2=\"17\" y1=\"8\" y2=\"13\"><\/line>"
 ],
 "ban": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"10\"><\/circle><path d=\"m4.9 4.9 14.2 14.2\"><\/path>"
 ],
 "calendar": [
  "0 0 24 24",
  1,
  "<path d=\"M8 2v4\"><\/path><path d=\"M16 2v4\"><\/path><rect width=\"18\" height=\"18\" x=\"3\" y=\"4\" rx=\"2\"><\/rect><path d=\"M3 10h18\"><\/path>"
 ],
 "circle-x": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"10\"><\/circle><path d=\"m15 9-6 6\"><\/path><path d=\"m9 9 6 6\"><\/path>"
 ],
 "check-large": [
  "0 0 24 24",
  1,
  "<path class=\"ok-v\" d=\"M5 12.5l4.5 4.5L19 7.5\"><\/path>"
 ],
 "eye": [
  "0 0 24 24",
  1,
  "<path d=\"M2.062 12.348a1 1 0 0 1 0-.696 10.75 10.75 0 0 1 19.876 0 1 1 0 0 1 0 .696 10.75 10.75 0 0 1-19.876 0\"><\/path><circle cx=\"12\" cy=\"12\" r=\"3\"><\/circle>"
 ],
 "search": [
  "0 0 24 24",
  1,
  "<circle cx=\"11\" cy=\"11\" r=\"8\"><\/circle><path d=\"m21 21-4.3-4.3\"><\/path>"
 ],
 "scan-line": [
  "0 0 24 24",
  1,
  "<path d=\"M3 7V5a2 2 0 0 1 2-2h2\"><\/path><path d=\"M17 3h2a2 2 0 0 1 2 2v2\"><\/path><path d=\"M21 17v2a2 2 0 0 1-2 2h-2\"><\/path><path d=\"M7 21H5a2 2 0 0 1-2-2v-2\"><\/path><path d=\"M7 12h10\"><\/path>"
 ],
 "copy": [
  "0 0 24 24",
  1,
  "<rect width=\"14\" height=\"14\" x=\"8\" y=\"8\" rx=\"2\"><\/rect><path d=\"M4 16c-1.1 0-2-.9-2-2V4c0-1.1.9-2 2-2h10c1.1 0 2 .9 2 2\"><\/path>"
 ],
 "arrow-down-left": [
  "0 0 24 24",
  1,
  "<path d=\"M17 7 7 17\"><\/path><path d=\"M17 17H7V7\"><\/path>"
 ],
 "key-round": [
  "0 0 24 24",
  1,
  "<path d=\"M2.586 17.414A2 2 0 0 0 2 18.828V21a1 1 0 0 0 1 1h3a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h1a1 1 0 0 0 1-1v-1a1 1 0 0 1 1-1h.172a2 2 0 0 0 1.414-.586l.814-.814a6.5 6.5 0 1 0-4-4z\"><\/path><circle cx=\"16.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"><\/circle>"
 ],
 "gauge": [
  "0 0 24 24",
  1,
  "<path d=\"m12 14 4-4\"><\/path><path d=\"M3.34 19a10 10 0 1 1 17.32 0\"><\/path>"
 ],
 "repeat": [
  "0 0 24 24",
  1,
  "<path d=\"m17 2 4 4-4 4\"><\/path><path d=\"M3 11v-1a4 4 0 0 1 4-4h14\"><\/path><path d=\"m7 22-4-4 4-4\"><\/path><path d=\"M21 13v1a4 4 0 0 1-4 4H3\"><\/path>"
 ],
 "chevron-right": [
  "0 0 24 24",
  1,
  "<path d=\"m9 18 6-6-6-6\"><\/path>"
 ],
 "shield-check": [
  "0 0 24 24",
  1,
  "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"><\/path><path d=\"m9 12 2 2 4-4\"><\/path>"
 ],
 "qr-code-thumb": [
  "0 0 21 21",
  0,
  "<path d=\"M0 0h1v1h-1zM1 0h1v1h-1zM2 0h1v1h-1zM3 0h1v1h-1zM4 0h1v1h-1zM5 0h1v1h-1zM6 0h1v1h-1zM10 0h1v1h-1zM11 0h1v1h-1zM12 0h1v1h-1zM14 0h1v1h-1zM15 0h1v1h-1zM16 0h1v1h-1zM17 0h1v1h-1zM18 0h1v1h-1zM19 0h1v1h-1zM20 0h1v1h-1zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM12 1h1v1h-1zM14 1h1v1h-1zM20 1h1v1h-1zM0 2h1v1h-1zM2 2h1v1h-1zM3 2h1v1h-1zM4 2h1v1h-1zM6 2h1v1h-1zM8 2h1v1h-1zM11 2h1v1h-1zM14 2h1v1h-1zM16 2h1v1h-1zM17 2h1v1h-1zM18 2h1v1h-1zM20 2h1v1h-1zM0 3h1v1h-1zM2 3h1v1h-1zM3 3h1v1h-1zM4 3h1v1h-1zM6 3h1v1h-1zM8 3h1v1h-1zM10 3h1v1h-1zM14 3h1v1h-1zM16 3h1v1h-1zM17 3h1v1h-1zM18 3h1v1h-1zM20 3h1v1h-1zM0 4h1v1h-1zM2 4h1v1h-1zM3 4h1v1h-1zM4 4h1v1h-1zM6 4h1v1h-1zM8 4h1v1h-1zM9 4h1v1h-1zM12 4h1v1h-1zM14 4h1v1h-1zM16 4h1v1h-1zM17 4h1v1h-1zM18 4h1v1h-1zM20 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h1v1h-1zM11 5h1v1h-1zM14 5h1v1h-1zM20 5h1v1h-1zM0 6h1v1h-1zM1 6h1v1h-1zM2 6h1v1h-1zM3 6h1v1h-1zM4 6h1v1h-1zM5 6h1v1h-1zM6 6h1v1h-1zM9 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM15 6h1v1h-1zM16 6h1v1h-1zM17 6h1v1h-1zM18 6h1v1h-1zM19 6h1v1h-1zM20 6h1v1h-1zM8 7h1v1h-1zM10 7h1v1h-1zM11 7h1v1h-1zM0 8h1v1h-1zM1 8h1v1h-1zM2 8h1v1h-1zM4 8h1v1h-1zM7 8h1v1h-1zM9 8h1v1h-1zM12 8h1v1h-1zM13 8h1v1h-1zM14 8h1v1h-1zM15 8h1v1h-1zM16 8h1v1h-1zM17 8h1v1h-1zM0 9h1v1h-1zM1 9h1v1h-1zM3 9h1v1h-1zM5 9h1v1h-1zM6 9h1v1h-1zM7 9h1v1h-1zM8 9h1v1h-1zM10 9h1v1h-1zM11 9h1v1h-1zM20 9h1v1h-1zM0 10h1v1h-1zM1 10h1v1h-1zM2 10h1v1h-1zM3 10h1v1h-1zM6 10h1v1h-1zM8 10h1v1h-1zM9 10h1v1h-1zM11 10h1v1h-1zM12 10h1v1h-1zM14 10h1v1h-1zM18 10h1v1h-1zM0 11h1v1h-1zM1 11h1v1h-1zM2 11h1v1h-1zM7 11h1v1h-1zM9 11h1v1h-1zM10 11h1v1h-1zM11 11h1v1h-1zM12 11h1v1h-1zM16 11h1v1h-1zM18 11h1v1h-1zM19 11h1v1h-1zM0 12h1v1h-1zM1 12h1v1h-1zM2 12h1v1h-1zM3 12h1v1h-1zM5 12h1v1h-1zM6 12h1v1h-1zM7 12h1v1h-1zM9 12h1v1h-1zM10 12h1v1h-1zM11 12h1v1h-1zM13 12h1v1h-1zM14 12h1v1h-1zM16 12h1v1h-1zM18 12h1v1h-1zM9 13h1v1h-1zM10 13h1v1h-1zM11 13h1v1h-1zM13 13h1v1h-1zM14 13h1v1h-1zM15 13h1v1h-1zM16 13h1v1h-1zM17 13h1v1h-1zM19 13h1v1h-1zM20 13h1v1h-1zM0 14h1v1h-1zM1 14h1v1h-1zM2 14h1v1h-1zM3 14h1v1h-1zM4 14h1v1h-1zM5 14h1v1h-1zM6 14h1v1h-1zM11 14h1v1h-1zM12 14h1v1h-1zM18 14h1v1h-1zM0 15h1v1h-1zM6 15h1v1h-1zM8 15h1v1h-1zM17 15h1v1h-1zM18 15h1v1h-1zM0 16h1v1h-1zM2 16h1v1h-1zM3 16h1v1h-1zM4 16h1v1h-1zM6 16h1v1h-1zM9 16h1v1h-1zM13 16h1v1h-1zM16 16h1v1h-1zM17 16h1v1h-1zM0 17h1v1h-1zM2 17h1v1h-1zM3 17h1v1h-1zM4 17h1v1h-1zM6 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM11 17h1v1h-1zM13 17h1v1h-1zM14 17h1v1h-1zM17 17h1v1h-1zM18 17h1v1h-1zM19 17h1v1h-1zM0 18h1v1h-1zM2 18h1v1h-1zM3 18h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM8 18h1v1h-1zM10 18h1v1h-1zM13 18h1v1h-1zM15 18h1v1h-1zM16 18h1v1h-1zM17 18h1v1h-1zM20 18h1v1h-1zM0 19h1v1h-1zM6 19h1v1h-1zM8 19h1v1h-1zM10 19h1v1h-1zM11 19h1v1h-1zM13 19h1v1h-1zM14 19h1v1h-1zM15 19h1v1h-1zM17 19h1v1h-1zM20 19h1v1h-1zM0 20h1v1h-1zM1 20h1v1h-1zM2 20h1v1h-1zM3 20h1v1h-1zM4 20h1v1h-1zM5 20h1v1h-1zM6 20h1v1h-1zM8 20h1v1h-1zM9 20h1v1h-1zM10 20h1v1h-1zM11 20h1v1h-1zM12 20h1v1h-1zM15 20h1v1h-1zM17 20h1v1h-1zM18 20h1v1h-1zM19 20h1v1h-1z\" fill=\"#111513\"><\/path>"
 ],
 "star": [
  "0 0 24 24",
  1,
  "<path d=\"M11.525 2.295a.53.53 0 0 1 .95 0l2.31 4.679a2.123 2.123 0 0 0 1.595 1.16l5.166.756a.53.53 0 0 1 .294.904l-3.736 3.638a2.123 2.123 0 0 0-.611 1.878l.882 5.14a.53.53 0 0 1-.771.56l-4.618-2.428a2.122 2.122 0 0 0-1.973 0L6.396 21.01a.53.53 0 0 1-.77-.56l.881-5.139a2.122 2.122 0 0 0-.611-1.879L2.16 9.795a.53.53 0 0 1 .294-.906l5.165-.755a2.122 2.122 0 0 0 1.597-1.16z\"><\/path>"
 ],
 "wallet": [
  "0 0 24 24",
  1,
  "<path d=\"M19 7V4a1 1 0 0 0-1-1H5a2 2 0 0 0 0 4h15a1 1 0 0 1 1 1v4h-3a2 2 0 0 0 0 4h3a1 1 0 0 0 1-1v-2a1 1 0 0 0-1-1\"><\/path><path d=\"M3 5v14a2 2 0 0 0 2 2h15a1 1 0 0 0 1-1v-4\"><\/path>"
 ],
 "message-circle": [
  "0 0 24 24",
  1,
  "<path d=\"M7.9 20A9 9 0 1 0 4 16.1L2 22Z\"><\/path>"
 ],
 "download": [
  "0 0 24 24",
  1,
  "<path d=\"M12 15V3\"><\/path><path d=\"M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4\"><\/path><path d=\"m7 10 5 5 5-5\"><\/path>"
 ],
 "receipt-outline": [
  "0 0 358 388",
  0,
  "<path d=\"M24 0H334A24 24 0 0 1 358 24V192A12 12 0 0 0 358 216V364A24 24 0 0 1 334 388H24A24 24 0 0 1 0 364V216A12 12 0 0 0 0 192V24A24 24 0 0 1 24 0Z\" fill=\"#141616\" stroke=\"rgba(255,255,255,0.12)\" stroke-width=\"1\"><\/path><line x1=\"20\" y1=\"204\" x2=\"338\" y2=\"204\" stroke=\"rgba(255,255,255,0.22)\" stroke-width=\"1.5\" stroke-dasharray=\"6 6\"><\/line>"
 ],
 "share-2": [
  "0 0 24 24",
  1,
  "<circle cx=\"18\" cy=\"5\" r=\"3\"><\/circle><circle cx=\"6\" cy=\"12\" r=\"3\"><\/circle><circle cx=\"18\" cy=\"19\" r=\"3\"><\/circle><line x1=\"8.59\" x2=\"15.42\" y1=\"13.51\" y2=\"17.49\"><\/line><line x1=\"15.41\" x2=\"8.59\" y1=\"6.51\" y2=\"10.49\"><\/line>"
 ],
 "nfc": [
  "0 0 24 24",
  1,
  "<path d=\"M6 8.32a7.43 7.43 0 0 1 0 7.36\"><\/path><path d=\"M9.46 6.21a11.76 11.76 0 0 1 0 11.58\"><\/path><path d=\"M12.91 4.1a15.91 15.91 0 0 1 .01 15.8\"><\/path><path d=\"M16.37 2a20.16 20.16 0 0 1 0 20\"><\/path>"
 ],
 "flashlight": [
  "0 0 24 24",
  1,
  "<path d=\"M18 6c0 2-2 2-2 4v10a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2V10c0-2-2-2-2-4V2h12z\"><\/path><line x1=\"6\" x2=\"18\" y1=\"6\" y2=\"6\"><\/line><line x1=\"12\" x2=\"12\" y1=\"12\" y2=\"12\"><\/line>"
 ],
 "chevron-left": [
  "0 0 24 24",
  1,
  "<path d=\"m15 18-6-6 6-6\"><\/path>"
 ],
 "minus": [
  "0 0 24 24",
  1,
  "<path d=\"M5 12h14\"><\/path>"
 ],
 "bell": [
  "0 0 24 24",
  1,
  "<path d=\"M10.268 21a2 2 0 0 0 3.464 0\"><\/path><path d=\"M3.262 15.326A1 1 0 0 0 4 17h16a1 1 0 0 0 .74-1.673C19.41 13.956 18 12.499 18 8A6 6 0 0 0 6 8c0 4.499-1.411 5.956-2.738 7.326\"><\/path>"
 ],
 "qr-code-sample-3": [
  "0 0 29 29",
  0,
  "<path d=\"M0 0h7v1h-7zM8 0h1v1h-1zM10 0h1v1h-1zM13 0h4v1h-4zM18 0h3v1h-3zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM11 1h2v1h-2zM14 1h1v1h-1zM16 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h1v1h-1zM11 2h2v1h-2zM14 2h2v1h-2zM17 2h1v1h-1zM19 2h2v1h-2zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM8 3h1v1h-1zM11 3h1v1h-1zM13 3h4v1h-4zM18 3h3v1h-3zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h3v1h-3zM12 4h2v1h-2zM16 4h1v1h-1zM18 4h3v1h-3zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM11 5h5v1h-5zM19 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM9 7h1v1h-1zM12 7h1v1h-1zM15 7h1v1h-1zM17 7h2v1h-2zM20 7h1v1h-1zM0 8h1v1h-1zM5 8h3v1h-3zM9 8h3v1h-3zM13 8h2v1h-2zM17 8h3v1h-3zM21 8h1v1h-1zM23 8h4v1h-4zM28 8h1v1h-1zM1 9h3v1h-3zM7 9h3v1h-3zM12 9h2v1h-2zM15 9h3v1h-3zM21 9h3v1h-3zM25 9h1v1h-1zM27 9h2v1h-2zM3 10h7v1h-7zM12 10h2v1h-2zM16 10h2v1h-2zM20 10h1v1h-1zM22 10h1v1h-1zM26 10h3v1h-3zM0 11h1v1h-1zM2 11h1v1h-1zM5 11h1v1h-1zM7 11h1v1h-1zM9 11h1v1h-1zM11 11h1v1h-1zM13 11h1v1h-1zM16 11h1v1h-1zM18 11h4v1h-4zM25 11h4v1h-4zM0 12h1v1h-1zM3 12h1v1h-1zM5 12h6v1h-6zM12 12h3v1h-3zM18 12h1v1h-1zM21 12h1v1h-1zM25 12h3v1h-3zM1 13h1v1h-1zM4 13h2v1h-2zM11 13h2v1h-2zM14 13h3v1h-3zM18 13h3v1h-3zM22 13h6v1h-6zM0 14h2v1h-2zM4 14h1v1h-1zM6 14h1v1h-1zM8 14h3v1h-3zM14 14h3v1h-3zM18 14h3v1h-3zM24 14h1v1h-1zM27 14h2v1h-2zM0 15h1v1h-1zM2 15h1v1h-1zM7 15h2v1h-2zM10 15h1v1h-1zM12 15h3v1h-3zM16 15h1v1h-1zM19 15h2v1h-2zM22 15h1v1h-1zM24 15h1v1h-1zM27 15h1v1h-1zM3 16h1v1h-1zM6 16h1v1h-1zM8 16h1v1h-1zM13 16h1v1h-1zM17 16h1v1h-1zM19 16h1v1h-1zM21 16h2v1h-2zM26 16h2v1h-2zM1 17h1v1h-1zM4 17h1v1h-1zM8 17h4v1h-4zM14 17h3v1h-3zM18 17h1v1h-1zM22 17h1v1h-1zM24 17h1v1h-1zM26 17h1v1h-1zM1 18h1v1h-1zM4 18h1v1h-1zM6 18h1v1h-1zM8 18h5v1h-5zM16 18h1v1h-1zM18 18h6v1h-6zM27 18h2v1h-2zM0 19h4v1h-4zM5 19h1v1h-1zM7 19h1v1h-1zM9 19h1v1h-1zM14 19h1v1h-1zM17 19h2v1h-2zM22 19h2v1h-2zM25 19h1v1h-1zM27 19h2v1h-2zM0 20h1v1h-1zM3 20h2v1h-2zM6 20h3v1h-3zM11 20h5v1h-5zM17 20h2v1h-2zM20 20h1v1h-1zM22 20h1v1h-1zM24 20h1v1h-1zM28 20h1v1h-1zM9 21h1v1h-1zM11 21h4v1h-4zM16 21h1v1h-1zM18 21h1v1h-1zM22 21h1v1h-1zM24 21h1v1h-1zM27 21h2v1h-2zM0 22h7v1h-7zM8 22h1v1h-1zM11 22h1v1h-1zM17 22h7v1h-7zM26 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM8 23h1v1h-1zM12 23h2v1h-2zM22 23h2v1h-2zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM9 24h2v1h-2zM13 24h4v1h-4zM18 24h1v1h-1zM22 24h1v1h-1zM25 24h1v1h-1zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM9 25h2v1h-2zM13 25h1v1h-1zM15 25h1v1h-1zM17 25h1v1h-1zM21 25h1v1h-1zM23 25h1v1h-1zM25 25h2v1h-2zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM11 26h1v1h-1zM15 26h1v1h-1zM22 26h1v1h-1zM24 26h1v1h-1zM26 26h3v1h-3zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h2v1h-2zM12 27h1v1h-1zM17 27h3v1h-3zM21 27h1v1h-1zM23 27h1v1h-1zM25 27h1v1h-1zM28 27h1v1h-1zM0 28h7v1h-7zM8 28h4v1h-4zM15 28h5v1h-5zM22 28h1v1h-1zM25 28h1v1h-1z\" fill=\"#111513\"><\/path>"
 ],
 "image": [
  "0 0 24 24",
  1,
  "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\" ry=\"2\"><\/rect><circle cx=\"9\" cy=\"9\" r=\"2\"><\/circle><path d=\"m21 15-3.086-3.086a2 2 0 0 0-2.828 0L6 21\"><\/path>"
 ],
 "qr-code-sample-4": [
  "0 0 29 29",
  0,
  "<path d=\"M0 0h7v1h-7zM8 0h2v1h-2zM14 0h1v1h-1zM16 0h1v1h-1zM18 0h3v1h-3zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h3v1h-3zM13 1h4v1h-4zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h3v1h-3zM15 2h2v1h-2zM18 2h2v1h-2zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h1v1h-1zM11 3h1v1h-1zM14 3h4v1h-4zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM8 4h4v1h-4zM13 4h4v1h-4zM18 4h2v1h-2zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h1v1h-1zM10 5h2v1h-2zM13 5h1v1h-1zM15 5h1v1h-1zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h1v1h-1zM10 7h3v1h-3zM15 7h1v1h-1zM18 7h2v1h-2zM1 8h1v1h-1zM6 8h1v1h-1zM8 8h1v1h-1zM10 8h1v1h-1zM12 8h2v1h-2zM16 8h1v1h-1zM18 8h4v1h-4zM28 8h1v1h-1zM1 9h2v1h-2zM4 9h2v1h-2zM8 9h1v1h-1zM16 9h3v1h-3zM24 9h5v1h-5zM0 10h2v1h-2zM3 10h2v1h-2zM6 10h1v1h-1zM9 10h1v1h-1zM12 10h2v1h-2zM15 10h2v1h-2zM18 10h1v1h-1zM20 10h2v1h-2zM24 10h1v1h-1zM27 10h2v1h-2zM0 11h1v1h-1zM3 11h1v1h-1zM5 11h1v1h-1zM7 11h2v1h-2zM14 11h1v1h-1zM16 11h1v1h-1zM20 11h1v1h-1zM24 11h3v1h-3zM28 11h1v1h-1zM0 12h3v1h-3zM4 12h8v1h-8zM14 12h3v1h-3zM18 12h3v1h-3zM22 12h1v1h-1zM25 12h3v1h-3zM0 13h3v1h-3zM4 13h2v1h-2zM8 13h2v1h-2zM12 13h2v1h-2zM17 13h1v1h-1zM21 13h3v1h-3zM26 13h2v1h-2zM2 14h2v1h-2zM6 14h1v1h-1zM8 14h2v1h-2zM14 14h3v1h-3zM19 14h3v1h-3zM26 14h1v1h-1zM28 14h1v1h-1zM1 15h3v1h-3zM5 15h1v1h-1zM10 15h2v1h-2zM15 15h2v1h-2zM19 15h1v1h-1zM22 15h2v1h-2zM26 15h1v1h-1zM0 16h1v1h-1zM3 16h4v1h-4zM11 16h2v1h-2zM14 16h6v1h-6zM21 16h2v1h-2zM25 16h2v1h-2zM28 16h1v1h-1zM2 17h1v1h-1zM5 17h1v1h-1zM8 17h1v1h-1zM10 17h1v1h-1zM13 17h3v1h-3zM21 17h2v1h-2zM0 18h1v1h-1zM3 18h1v1h-1zM6 18h3v1h-3zM11 18h2v1h-2zM14 18h2v1h-2zM17 18h6v1h-6zM25 18h2v1h-2zM1 19h1v1h-1zM3 19h2v1h-2zM8 19h1v1h-1zM12 19h4v1h-4zM17 19h2v1h-2zM22 19h3v1h-3zM2 20h2v1h-2zM5 20h4v1h-4zM10 20h4v1h-4zM17 20h2v1h-2zM20 20h1v1h-1zM22 20h1v1h-1zM27 20h1v1h-1zM8 21h11v1h-11zM22 21h4v1h-4zM0 22h7v1h-7zM9 22h2v1h-2zM12 22h1v1h-1zM16 22h1v1h-1zM18 22h7v1h-7zM26 22h3v1h-3zM0 23h1v1h-1zM6 23h1v1h-1zM9 23h1v1h-1zM12 23h1v1h-1zM21 23h1v1h-1zM23 23h3v1h-3zM27 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h1v1h-1zM11 24h1v1h-1zM14 24h3v1h-3zM18 24h5v1h-5zM25 24h2v1h-2zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h1v1h-1zM10 25h2v1h-2zM13 25h2v1h-2zM18 25h1v1h-1zM21 25h2v1h-2zM24 25h1v1h-1zM26 25h1v1h-1zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM9 26h2v1h-2zM12 26h1v1h-1zM16 26h1v1h-1zM20 26h1v1h-1zM22 26h1v1h-1zM25 26h1v1h-1zM27 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM12 27h2v1h-2zM17 27h1v1h-1zM19 27h2v1h-2zM23 27h2v1h-2zM0 28h7v1h-7zM11 28h3v1h-3zM15 28h2v1h-2zM18 28h1v1h-1zM20 28h1v1h-1zM24 28h1v1h-1z\" fill=\"#111513\"><\/path>"
 ],
 "barcode": [
  "0 0 24 24",
  1,
  "<path d=\"M3 5v14\"><\/path><path d=\"M8 5v14\"><\/path><path d=\"M12 5v14\"><\/path><path d=\"M17 5v14\"><\/path><path d=\"M21 5v14\"><\/path>"
 ],
 "qr-code-sample-1": [
  "0 0 29 29",
  0,
  "<path d=\"M0 0h7v1h-7zM8 0h1v1h-1zM11 0h1v1h-1zM13 0h4v1h-4zM18 0h1v1h-1zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM9 1h1v1h-1zM14 1h1v1h-1zM18 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM9 2h1v1h-1zM11 2h3v1h-3zM15 2h3v1h-3zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM9 3h1v1h-1zM14 3h2v1h-2zM18 3h3v1h-3zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h1v1h-1zM11 4h1v1h-1zM18 4h1v1h-1zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM8 5h3v1h-3zM13 5h1v1h-1zM17 5h4v1h-4zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h1v1h-1zM10 7h1v1h-1zM13 7h4v1h-4zM18 7h2v1h-2zM1 8h2v1h-2zM6 8h4v1h-4zM12 8h1v1h-1zM14 8h1v1h-1zM16 8h5v1h-5zM22 8h2v1h-2zM0 9h2v1h-2zM3 9h1v1h-1zM5 9h1v1h-1zM7 9h6v1h-6zM19 9h4v1h-4zM24 9h1v1h-1zM26 9h1v1h-1zM1 10h1v1h-1zM4 10h4v1h-4zM9 10h1v1h-1zM11 10h2v1h-2zM14 10h1v1h-1zM16 10h4v1h-4zM21 10h2v1h-2zM24 10h1v1h-1zM26 10h2v1h-2zM1 11h1v1h-1zM3 11h1v1h-1zM5 11h1v1h-1zM8 11h1v1h-1zM10 11h1v1h-1zM13 11h1v1h-1zM15 11h1v1h-1zM17 11h1v1h-1zM19 11h4v1h-4zM26 11h1v1h-1zM0 12h1v1h-1zM3 12h1v1h-1zM6 12h1v1h-1zM8 12h11v1h-11zM25 12h2v1h-2zM28 12h1v1h-1zM0 13h4v1h-4zM7 13h4v1h-4zM12 13h6v1h-6zM20 13h1v1h-1zM22 13h3v1h-3zM26 13h1v1h-1zM1 14h2v1h-2zM5 14h2v1h-2zM9 14h2v1h-2zM15 14h6v1h-6zM24 14h1v1h-1zM26 14h2v1h-2zM0 15h1v1h-1zM2 15h2v1h-2zM5 15h1v1h-1zM8 15h2v1h-2zM11 15h4v1h-4zM16 15h1v1h-1zM19 15h2v1h-2zM27 15h1v1h-1zM1 16h1v1h-1zM3 16h1v1h-1zM6 16h2v1h-2zM10 16h1v1h-1zM12 16h1v1h-1zM15 16h1v1h-1zM20 16h2v1h-2zM23 16h2v1h-2zM27 16h1v1h-1zM0 17h1v1h-1zM5 17h1v1h-1zM7 17h1v1h-1zM9 17h3v1h-3zM13 17h6v1h-6zM20 17h4v1h-4zM26 17h3v1h-3zM5 18h2v1h-2zM8 18h2v1h-2zM13 18h1v1h-1zM16 18h1v1h-1zM18 18h7v1h-7zM27 18h1v1h-1zM0 19h1v1h-1zM2 19h1v1h-1zM4 19h2v1h-2zM7 19h1v1h-1zM10 19h1v1h-1zM12 19h3v1h-3zM16 19h1v1h-1zM18 19h1v1h-1zM22 19h1v1h-1zM24 19h2v1h-2zM0 20h1v1h-1zM2 20h1v1h-1zM4 20h3v1h-3zM8 20h2v1h-2zM13 20h4v1h-4zM18 20h1v1h-1zM20 20h1v1h-1zM22 20h3v1h-3zM26 20h1v1h-1zM9 21h3v1h-3zM13 21h1v1h-1zM17 21h2v1h-2zM22 21h3v1h-3zM27 21h1v1h-1zM0 22h7v1h-7zM8 22h1v1h-1zM10 22h1v1h-1zM12 22h2v1h-2zM15 22h1v1h-1zM18 22h5v1h-5zM28 22h1v1h-1zM0 23h1v1h-1zM6 23h1v1h-1zM10 23h1v1h-1zM12 23h2v1h-2zM15 23h3v1h-3zM19 23h2v1h-2zM22 23h5v1h-5zM28 23h1v1h-1zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h1v1h-1zM11 24h2v1h-2zM15 24h2v1h-2zM20 24h1v1h-1zM23 24h1v1h-1zM26 24h1v1h-1zM28 24h1v1h-1zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h2v1h-2zM12 25h3v1h-3zM16 25h1v1h-1zM21 25h2v1h-2zM24 25h1v1h-1zM28 25h1v1h-1zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM10 26h1v1h-1zM12 26h4v1h-4zM17 26h1v1h-1zM21 26h2v1h-2zM24 26h1v1h-1zM27 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h1v1h-1zM11 27h6v1h-6zM18 27h2v1h-2zM21 27h1v1h-1zM23 27h2v1h-2zM28 27h1v1h-1zM0 28h7v1h-7zM8 28h2v1h-2zM14 28h1v1h-1zM16 28h1v1h-1zM18 28h2v1h-2zM22 28h1v1h-1zM26 28h1v1h-1zM28 28h1v1h-1z\" fill=\"#111513\"><\/path>"
 ],
 "clock-4": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"10\"><\/circle><path d=\"M12 6v6l4 2\"><\/path>"
 ],
 "id-card": [
  "0 0 24 24",
  1,
  "<path d=\"M16 10h2\"><\/path><path d=\"M16 14h2\"><\/path><path d=\"M6.17 15a3 3 0 0 1 5.66 0\"><\/path><circle cx=\"9\" cy=\"11\" r=\"2\"><\/circle><rect x=\"2\" y=\"5\" width=\"20\" height=\"14\" rx=\"2\"><\/rect>"
 ],
 "hash": [
  "0 0 24 24",
  1,
  "<line x1=\"4\" x2=\"20\" y1=\"9\" y2=\"9\"><\/line><line x1=\"4\" x2=\"20\" y1=\"15\" y2=\"15\"><\/line><line x1=\"10\" x2=\"8\" y1=\"3\" y2=\"21\"><\/line><line x1=\"16\" x2=\"14\" y1=\"3\" y2=\"21\"><\/line>"
 ],
 "arrow-left-right": [
  "0 0 24 24",
  1,
  "<path d=\"M8 3 4 7l4 4\"><\/path><path d=\"M4 7h16\"><\/path><path d=\"m16 21 4-4-4-4\"><\/path><path d=\"M20 17H4\"><\/path>"
 ],
 "mail": [
  "0 0 24 24",
  1,
  "<rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"><\/rect><path d=\"m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7\"><\/path>"
 ],
 "smartphone": [
  "0 0 24 24",
  1,
  "<rect width=\"14\" height=\"20\" x=\"5\" y=\"2\" rx=\"2\" ry=\"2\"><\/rect><path d=\"M12 18h.01\"><\/path>"
 ],
 "moon": [
  "0 0 24 24",
  1,
  "<path d=\"M12 3a6 6 0 0 0 9 9 9 9 0 1 1-9-9Z\"><\/path>"
 ],
 "qr-code-sample-2": [
  "0 0 29 29",
  0,
  "<path d=\"M0 0h7v1h-7zM8 0h2v1h-2zM12 0h2v1h-2zM20 0h1v1h-1zM22 0h7v1h-7zM0 1h1v1h-1zM6 1h1v1h-1zM8 1h7v1h-7zM18 1h1v1h-1zM20 1h1v1h-1zM22 1h1v1h-1zM28 1h1v1h-1zM0 2h1v1h-1zM2 2h3v1h-3zM6 2h1v1h-1zM8 2h2v1h-2zM11 2h1v1h-1zM14 2h1v1h-1zM17 2h4v1h-4zM22 2h1v1h-1zM24 2h3v1h-3zM28 2h1v1h-1zM0 3h1v1h-1zM2 3h3v1h-3zM6 3h1v1h-1zM11 3h1v1h-1zM14 3h1v1h-1zM17 3h1v1h-1zM19 3h2v1h-2zM22 3h1v1h-1zM24 3h3v1h-3zM28 3h1v1h-1zM0 4h1v1h-1zM2 4h3v1h-3zM6 4h1v1h-1zM9 4h4v1h-4zM14 4h3v1h-3zM18 4h2v1h-2zM22 4h1v1h-1zM24 4h3v1h-3zM28 4h1v1h-1zM0 5h1v1h-1zM6 5h1v1h-1zM11 5h6v1h-6zM18 5h3v1h-3zM22 5h1v1h-1zM28 5h1v1h-1zM0 6h7v1h-7zM8 6h1v1h-1zM10 6h1v1h-1zM12 6h1v1h-1zM14 6h1v1h-1zM16 6h1v1h-1zM18 6h1v1h-1zM20 6h1v1h-1zM22 6h7v1h-7zM8 7h4v1h-4zM13 7h3v1h-3zM19 7h2v1h-2zM0 8h1v1h-1zM3 8h2v1h-2zM6 8h1v1h-1zM11 8h4v1h-4zM16 8h1v1h-1zM19 8h1v1h-1zM22 8h2v1h-2zM26 8h2v1h-2zM2 9h3v1h-3zM8 9h2v1h-2zM12 9h2v1h-2zM18 9h1v1h-1zM20 9h2v1h-2zM25 9h1v1h-1zM27 9h1v1h-1zM2 10h3v1h-3zM6 10h1v1h-1zM10 10h3v1h-3zM14 10h2v1h-2zM21 10h5v1h-5zM28 10h1v1h-1zM0 11h1v1h-1zM2 11h1v1h-1zM5 11h1v1h-1zM7 11h1v1h-1zM12 11h2v1h-2zM15 11h1v1h-1zM17 11h2v1h-2zM20 11h3v1h-3zM25 11h1v1h-1zM0 12h1v1h-1zM5 12h4v1h-4zM10 12h2v1h-2zM13 12h1v1h-1zM16 12h3v1h-3zM20 12h1v1h-1zM24 12h2v1h-2zM27 12h1v1h-1zM3 13h2v1h-2zM7 13h1v1h-1zM9 13h2v1h-2zM13 13h1v1h-1zM15 13h1v1h-1zM17 13h2v1h-2zM21 13h1v1h-1zM23 13h2v1h-2zM4 14h1v1h-1zM6 14h1v1h-1zM11 14h2v1h-2zM14 14h1v1h-1zM16 14h3v1h-3zM22 14h2v1h-2zM25 14h1v1h-1zM28 14h1v1h-1zM0 15h1v1h-1zM2 15h2v1h-2zM5 15h1v1h-1zM7 15h1v1h-1zM9 15h2v1h-2zM12 15h1v1h-1zM17 15h1v1h-1zM21 15h1v1h-1zM23 15h1v1h-1zM25 15h1v1h-1zM27 15h2v1h-2zM2 16h3v1h-3zM6 16h3v1h-3zM15 16h1v1h-1zM17 16h1v1h-1zM23 16h2v1h-2zM28 16h1v1h-1zM0 17h2v1h-2zM3 17h2v1h-2zM9 17h2v1h-2zM14 17h1v1h-1zM16 17h5v1h-5zM22 17h2v1h-2zM25 17h2v1h-2zM28 17h1v1h-1zM0 18h2v1h-2zM5 18h2v1h-2zM8 18h1v1h-1zM10 18h3v1h-3zM15 18h1v1h-1zM18 18h6v1h-6zM25 18h1v1h-1zM4 19h2v1h-2zM11 19h4v1h-4zM18 19h1v1h-1zM22 19h5v1h-5zM28 19h1v1h-1zM0 20h2v1h-2zM3 20h6v1h-6zM11 20h3v1h-3zM15 20h2v1h-2zM18 20h1v1h-1zM20 20h1v1h-1zM22 20h3v1h-3zM27 20h1v1h-1zM11 21h3v1h-3zM15 21h2v1h-2zM18 21h1v1h-1zM22 21h1v1h-1zM25 21h1v1h-1zM27 21h1v1h-1zM0 22h7v1h-7zM8 22h7v1h-7zM16 22h1v1h-1zM18 22h5v1h-5zM25 22h3v1h-3zM0 23h1v1h-1zM6 23h1v1h-1zM10 23h1v1h-1zM12 23h1v1h-1zM14 23h1v1h-1zM16 23h1v1h-1zM20 23h2v1h-2zM25 23h2v1h-2zM0 24h1v1h-1zM2 24h3v1h-3zM6 24h1v1h-1zM8 24h1v1h-1zM10 24h3v1h-3zM16 24h1v1h-1zM19 24h1v1h-1zM21 24h2v1h-2zM24 24h1v1h-1zM26 24h1v1h-1zM28 24h1v1h-1zM0 25h1v1h-1zM2 25h3v1h-3zM6 25h1v1h-1zM8 25h4v1h-4zM13 25h1v1h-1zM19 25h1v1h-1zM21 25h4v1h-4zM26 25h3v1h-3zM0 26h1v1h-1zM2 26h3v1h-3zM6 26h1v1h-1zM8 26h1v1h-1zM13 26h2v1h-2zM16 26h1v1h-1zM18 26h2v1h-2zM21 26h3v1h-3zM28 26h1v1h-1zM0 27h1v1h-1zM6 27h1v1h-1zM8 27h7v1h-7zM16 27h3v1h-3zM21 27h1v1h-1zM25 27h2v1h-2zM0 28h7v1h-7zM8 28h1v1h-1zM10 28h2v1h-2zM13 28h1v1h-1zM19 28h2v1h-2zM23 28h1v1h-1zM25 28h3v1h-3z\" fill=\"#111513\"><\/path>"
 ],
 "keyboard": [
  "0 0 24 24",
  1,
  "<path d=\"M10 8h.01\"><\/path><path d=\"M12 12h.01\"><\/path><path d=\"M14 8h.01\"><\/path><path d=\"M16 12h.01\"><\/path><path d=\"M18 8h.01\"><\/path><path d=\"M6 8h.01\"><\/path><path d=\"M7 16h10\"><\/path><path d=\"M8 12h.01\"><\/path><rect width=\"20\" height=\"16\" x=\"2\" y=\"4\" rx=\"2\"><\/rect>"
 ],
 "arrow-up-right": [
  "0 0 24 24",
  1,
  "<path d=\"M7 7h10v10\"><\/path><path d=\"M7 17 17 7\"><\/path>"
 ],
 "gift": [
  "0 0 24 24",
  1,
  "<rect x=\"3\" y=\"8\" width=\"18\" height=\"4\" rx=\"1\"><\/rect><path d=\"M12 8v13\"><\/path><path d=\"M19 12v7a2 2 0 0 1-2 2H7a2 2 0 0 1-2-2v-7\"><\/path><path d=\"M7.5 8a2.5 2.5 0 0 1 0-5A4.8 8 0 0 1 12 8a4.8 8 0 0 1 4.5-5 2.5 2.5 0 0 1 0 5\"><\/path>"
 ],
 "ev-charger": [
  "0 0 24 24",
  1,
  "<path d=\"M3 22V5a2 2 0 0 1 2-2h8a2 2 0 0 1 2 2v17\"><\/path><path d=\"M2 22h14\"><\/path><path d=\"M15 9h2a2 2 0 0 1 2 2v6a1.5 1.5 0 0 0 3 0V9l-3-3\"><\/path><path d=\"m10 8-2.5 4H10l-2.5 4\"><\/path>"
 ],
 "file-lines": [
  "0 0 24 24",
  1,
  "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"><\/path><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"><\/path><path d=\"M16 13H8\"><\/path><path d=\"M16 17H8\"><\/path>"
 ],
 "wifi-off": [
  "0 0 24 24",
  1,
  "<path d=\"M12 20h.01\"><\/path><path d=\"M8.5 16.429a5 5 0 0 1 7 0\"><\/path><path d=\"M5 12.859a10 10 0 0 1 5.17-2.69\"><\/path><path d=\"M19 12.859a10 10 0 0 0-2.007-1.523\"><\/path><path d=\"M2 8.82a15 15 0 0 1 4.177-2.643\"><\/path><path d=\"M22 8.82a15 15 0 0 0-11.288-3.764\"><\/path><path d=\"m2 2 20 20\"><\/path>"
 ],
 "trash": [
  "0 0 24 24",
  1,
  "<path d=\"M3 6h18\"><\/path><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"><\/path><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"><\/path>"
 ],
 "search-x": [
  "0 0 24 24",
  1,
  "<path d=\"m13.5 8.5-5 5\"><\/path><path d=\"m8.5 8.5 5 5\"><\/path><circle cx=\"11\" cy=\"11\" r=\"8\"><\/circle><path d=\"m21 21-4.3-4.3\"><\/path>"
 ],
 "circle-dollar-sign": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"10\"><\/circle><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"><\/path><path d=\"M12 18V6\"><\/path>"
 ],
 "receipt-text": [
  "0 0 24 24",
  1,
  "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"><\/path><path d=\"M14 8H8\"><\/path><path d=\"M16 12H8\"><\/path><path d=\"M13 16H8\"><\/path>"
 ],
 "ellipsis": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"12\" r=\"1\"><\/circle><circle cx=\"19\" cy=\"12\" r=\"1\"><\/circle><circle cx=\"5\" cy=\"12\" r=\"1\"><\/circle>"
 ],
 "shopping-cart": [
  "0 0 24 24",
  1,
  "<circle cx=\"8\" cy=\"21\" r=\"1\"><\/circle><circle cx=\"19\" cy=\"21\" r=\"1\"><\/circle><path d=\"M2.05 2.05h2l2.66 12.42a2 2 0 0 0 2 1.58h9.78a2 2 0 0 0 1.95-1.57l1.65-7.43H5.12\"><\/path>"
 ],
 "utensils": [
  "0 0 24 24",
  1,
  "<path d=\"M3 2v7c0 1.1.9 2 2 2h4a2 2 0 0 0 2-2V2\"><\/path><path d=\"M7 2v20\"><\/path><path d=\"M21 15V2a5 5 0 0 0-5 5v6c0 1.1.9 2 2 2h3Zm0 0v7\"><\/path>"
 ],
 "pill": [
  "0 0 24 24",
  1,
  "<path d=\"m10.5 20.5 10-10a4.95 4.95 0 1 0-7-7l-10 10a4.95 4.95 0 1 0 7 7Z\"><\/path><path d=\"m8.5 8.5 7 7\"><\/path>"
 ],
 "car": [
  "0 0 24 24",
  1,
  "<path d=\"M19 17h2c.6 0 1-.4 1-1v-3c0-.9-.7-1.7-1.5-1.9C18.7 10.6 16 10 16 10s-1.3-1.4-2.2-2.3c-.5-.4-1.1-.7-1.8-.7H5c-.6 0-1.1.4-1.4.9l-1.4 2.9A3.7 3.7 0 0 0 2 12v4c0 .6.4 1 1 1h2\"><\/path><circle cx=\"7\" cy=\"17\" r=\"2\"><\/circle><path d=\"M9 17h6\"><\/path><circle cx=\"17\" cy=\"17\" r=\"2\"><\/circle>"
 ],
 "trending-up": [
  "0 0 24 24",
  1,
  "<path d=\"M16 7h6v6\"><\/path><path d=\"m22 7-8.5 8.5-5-5L2 17\"><\/path>"
 ],
 "lock-open": [
  "0 0 24 24",
  1,
  "<rect width=\"18\" height=\"11\" x=\"3\" y=\"11\" rx=\"2\" ry=\"2\"><\/rect><path d=\"M7 11V7a5 5 0 0 1 9.9-1\"><\/path>"
 ],
 "triangle-alert": [
  "0 0 24 24",
  1,
  "<path d=\"m21.73 18-8-14a2 2 0 0 0-3.48 0l-8 14A2 2 0 0 0 4 21h16a2 2 0 0 0 1.73-3\"><\/path><path d=\"M12 9v4\"><\/path><path d=\"M12 17h.01\"><\/path>"
 ],
 "eye-off": [
  "0 0 24 24",
  1,
  "<path d=\"M10.733 5.076a10.744 10.744 0 0 1 11.205 6.575 1 1 0 0 1 0 .696 10.747 10.747 0 0 1-1.444 2.49\"><\/path><path d=\"M14.084 14.158a3 3 0 0 1-4.242-4.242\"><\/path><path d=\"M17.479 17.499a10.75 10.75 0 0 1-15.417-5.151 1 1 0 0 1 0-.696 10.75 10.75 0 0 1 4.446-5.143\"><\/path><path d=\"m2 2 20 20\"><\/path>"
 ],
 "shopping-bag": [
  "0 0 24 24",
  1,
  "<path d=\"M6 2 3 6v14a2 2 0 0 0 2 2h14a2 2 0 0 0 2-2V6l-3-4Z\"><\/path><path d=\"M3 6h18\"><\/path><path d=\"M16 10a4 4 0 0 1-8 0\"><\/path>"
 ],
 "rotate-ccw": [
  "0 0 24 24",
  1,
  "<path d=\"M3 12a9 9 0 1 0 9-9 9.75 9.75 0 0 0-6.74 2.74L3 8\"><\/path><path d=\"M3 3v5h5\"><\/path>"
 ],
 "dumbbell": [
  "0 0 24 24",
  1,
  "<path d=\"M14.4 14.4 9.6 9.6\"><\/path><path d=\"M18.657 21.485a2 2 0 1 1-2.829-2.828l-1.767 1.768a2 2 0 1 1-2.829-2.829l6.364-6.364a2 2 0 1 1 2.829 2.829l-1.768 1.767a2 2 0 1 1 2.828 2.829z\"><\/path><path d=\"m21.5 21.5-1.4-1.4\"><\/path><path d=\"M3.9 3.9 2.5 2.5\"><\/path><path d=\"M6.404 12.768a2 2 0 1 1-2.829-2.829l1.768-1.767a2 2 0 1 1-2.828-2.829l2.828-2.828a2 2 0 1 1 2.829 2.828l1.767-1.768a2 2 0 1 1 2.829 2.829z\"><\/path>"
 ],
 "paw-print": [
  "0 0 24 24",
  1,
  "<circle cx=\"11\" cy=\"4\" r=\"2\"><\/circle><circle cx=\"18\" cy=\"8\" r=\"2\"><\/circle><circle cx=\"20\" cy=\"16\" r=\"2\"><\/circle><path d=\"M9 10a5 5 0 0 1 5 5v3.5a3.5 3.5 0 0 1-6.84 1.045Q6.52 17.48 4.46 16.84A3.5 3.5 0 0 1 5.5 10Z\"><\/path>"
 ],
 "arrow-right-left": [
  "0 0 24 24",
  1,
  "<path d=\"m16 3 4 4-4 4\"><\/path><path d=\"M20 7H4\"><\/path><path d=\"m8 21-4-4 4-4\"><\/path><path d=\"M4 17h16\"><\/path>"
 ],
 "tag": [
  "0 0 24 24",
  1,
  "<path d=\"M12.586 2.586A2 2 0 0 0 11.172 2H4a2 2 0 0 0-2 2v7.172a2 2 0 0 0 .586 1.414l8.704 8.704a2.426 2.426 0 0 0 3.42 0l6.58-6.58a2.426 2.426 0 0 0 0-3.42z\"><\/path><circle cx=\"7.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"><\/circle>"
 ],
 "tv": [
  "0 0 24 24",
  1,
  "<rect width=\"20\" height=\"15\" x=\"2\" y=\"7\" rx=\"2\" ry=\"2\"><\/rect><polyline points=\"17 2 12 7 7 2\"><\/polyline>"
 ],
 "bakery": [
  "0 0 24 24",
  1,
  "<path d=\"M4 15a3 3 0 0 1-1.1-5.8A4.5 4.5 0 0 1 8 5.5a5 5 0 0 1 8 0 4.5 4.5 0 0 1 5.1 3.7A3 3 0 0 1 20 15Z\"><\/path><path d=\"M5 15v4a1 1 0 0 0 1 1h12a1 1 0 0 0 1-1v-4\"><\/path>"
 ],
 "book-open": [
  "0 0 24 24",
  1,
  "<path d=\"M12 7v14\"><\/path><path d=\"M3 18a1 1 0 0 1-1-1V4a1 1 0 0 1 1-1h5a4 4 0 0 1 4 4 4 4 0 0 1 4-4h5a1 1 0 0 1 1 1v13a1 1 0 0 1-1 1h-6a3 3 0 0 0-3 3 3 3 0 0 0-3-3z\"><\/path>"
 ],
 "square-parking": [
  "0 0 24 24",
  1,
  "<rect width=\"18\" height=\"18\" x=\"3\" y=\"3\" rx=\"2\"><\/rect><path d=\"M9 17V7h4a3 3 0 0 1 0 6H9\"><\/path>"
 ],
 "shirt": [
  "0 0 24 24",
  1,
  "<path d=\"M20.38 3.46 16 2a4 4 0 0 1-8 0L3.62 3.46a2 2 0 0 0-1.34 2.23l.58 3.47a1 1 0 0 0 .99.84H6v10c0 1.1.9 2 2 2h8a2 2 0 0 0 2-2V10h2.15a1 1 0 0 0 .99-.84l.58-3.47a2 2 0 0 0-1.34-2.23z\"><\/path>"
 ],
 "percent": [
  "0 0 24 24",
  1,
  "<line x1=\"19\" x2=\"5\" y1=\"5\" y2=\"19\"><\/line><circle cx=\"6.5\" cy=\"6.5\" r=\"2.5\"><\/circle><circle cx=\"17.5\" cy=\"17.5\" r=\"2.5\"><\/circle>"
 ],
 "trash-2": [
  "0 0 24 24",
  1,
  "<path d=\"M3 6h18\"><\/path><path d=\"M19 6v14c0 1-1 2-2 2H7c-1 0-2-1-2-2V6\"><\/path><path d=\"M8 6V4c0-1 1-2 2-2h4c1 0 2 1 2 2v2\"><\/path><path d=\"M10 11v6M14 11v6\"><\/path>"
 ],
 "palette": [
  "0 0 24 24",
  1,
  "<circle cx=\"13.5\" cy=\"6.5\" r=\".5\" fill=\"currentColor\"><\/circle><circle cx=\"17.5\" cy=\"10.5\" r=\".5\" fill=\"currentColor\"><\/circle><circle cx=\"8.5\" cy=\"7.5\" r=\".5\" fill=\"currentColor\"><\/circle><circle cx=\"6.5\" cy=\"12.5\" r=\".5\" fill=\"currentColor\"><\/circle><path d=\"M12 2C6.5 2 2 6.5 2 12s4.5 10 10 10c.926 0 1.648-.746 1.648-1.688 0-.437-.18-.835-.437-1.125-.29-.289-.438-.652-.438-1.125a1.64 1.64 0 0 1 1.668-1.668h1.996c3.051 0 5.555-2.503 5.555-5.554C21.965 6.012 17.461 2 12 2z\"><\/path>"
 ],
 "chart-line": [
  "0 0 24 24",
  1,
  "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"><\/path><path d=\"m19 9-5 5-4-4-3 3\"><\/path>"
 ],
 "plane": [
  "0 0 24 24",
  1,
  "<path d=\"M17.8 19.2 16 11l3.5-3.5C21 6 21.5 4 21 3c-1-.5-3 0-4.5 1.5L13 8 4.8 6.2c-.5-.1-.9.1-1.1.5l-.3.5c-.2.5-.1 1 .3 1.3L9 12l-2 3H4l-1 1 3 2 2 3 1-1v-3l3-2 3.5 5.3c.3.4.8.5 1.3.3l.5-.2c.4-.3.6-.7.5-1.2z\"><\/path>"
 ],
 "heart": [
  "0 0 24 24",
  1,
  "<path d=\"M19 14c1.49-1.46 3-3.21 3-5.5A5.5 5.5 0 0 0 16.5 3c-1.76 0-3 .5-4.5 2-1.5-1.5-2.74-2-4.5-2A5.5 5.5 0 0 0 2 8.5c0 2.3 1.5 4.05 3 5.5l7 7Z\"><\/path>"
 ],
 "coffee": [
  "0 0 24 24",
  1,
  "<path d=\"M10 2v2\"><\/path><path d=\"M14 2v2\"><\/path><path d=\"M16 8a1 1 0 0 1 1 1v8a4 4 0 0 1-4 4H7a4 4 0 0 1-4-4V9a1 1 0 0 1 1-1h14a4 4 0 1 1 0 8h-1\"><\/path><path d=\"M6 2v2\"><\/path>"
 ],
 "gamepad-2": [
  "0 0 24 24",
  1,
  "<line x1=\"6\" x2=\"10\" y1=\"11\" y2=\"11\"><\/line><line x1=\"8\" x2=\"8\" y1=\"9\" y2=\"13\"><\/line><line x1=\"15\" x2=\"15.01\" y1=\"12\" y2=\"12\"><\/line><line x1=\"18\" x2=\"18.01\" y1=\"10\" y2=\"10\"><\/line><path d=\"M17.32 5H6.68a4 4 0 0 0-3.978 3.59c-.006.052-.01.101-.017.152C2.604 9.416 2 14.456 2 16a3 3 0 0 0 3 3c1 0 1.5-.5 2-1l1.414-1.414A2 2 0 0 1 9.828 16h4.344a2 2 0 0 1 1.414.586L17 18c.5.5 1 1 2 1a3 3 0 0 0 3-3c0-1.545-.604-6.584-.685-7.258-.007-.05-.011-.1-.017-.151A4 4 0 0 0 17.32 5z\"><\/path>"
 ],
 "music": [
  "0 0 24 24",
  1,
  "<path d=\"M9 18V5l12-2v13\"><\/path><circle cx=\"6\" cy=\"18\" r=\"3\"><\/circle><circle cx=\"18\" cy=\"16\" r=\"3\"><\/circle>"
 ],
 "baby": [
  "0 0 24 24",
  1,
  "<path d=\"M9 12h.01\"><\/path><path d=\"M15 12h.01\"><\/path><path d=\"M10 16c.5.3 1.2.5 2 .5s1.5-.2 2-.5\"><\/path><path d=\"M19 6.3a9 9 0 0 1 1.8 3.9 2 2 0 0 1 0 3.6 9 9 0 0 1-17.6 0 2 2 0 0 1 0-3.6A9 9 0 0 1 12 3c2 0 3.5 1.1 3.5 2.5s-.9 2.5-2 2.5c-.8 0-1.5-.4-1.5-1\"><\/path>"
 ],
 "wrench": [
  "0 0 24 24",
  1,
  "<path d=\"M14.7 6.3a1 1 0 0 0 0 1.4l1.6 1.6a1 1 0 0 0 1.4 0l3.77-3.77a6 6 0 0 1-7.94 7.94l-6.91 6.91a2.12 2.12 0 0 1-3-3l6.91-6.91a6 6 0 0 1 7.94-7.94l-3.76 3.76z\"><\/path>"
 ],
 "flag-brazil-square": [
  "0 0 26 26",
  0,
  "<rect width=\"26\" height=\"26\" fill=\"#009C3B\"><\/rect><path d=\"M13 3.6 23.4 13 13 22.4 2.6 13Z\" fill=\"#FFDF00\"><\/path><circle cx=\"13\" cy=\"13\" r=\"5.4\" fill=\"#002776\"><\/circle><path d=\"M7.9 11.6C10.9 10.7 14.9 11.1 18.1 13.4\" fill=\"none\" stroke=\"#FFFFFF\" stroke-width=\"1.1\"><\/path><circle cx=\"13\" cy=\"13\" r=\"12.5\" fill=\"none\" stroke=\"rgba(0,0,0,0.14)\"><\/circle>"
 ],
 "arrow-down-to-line": [
  "0 0 24 24",
  1,
  "<path d=\"M12 17V3\"><\/path><path d=\"m6 11 6 6 6-6\"><\/path><path d=\"M19 21H5\"><\/path>"
 ],
 "ellipsis-bold": [
  "0 0 24 24",
  1,
  "<circle cx=\"5\" cy=\"12\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"><\/circle><circle cx=\"12\" cy=\"12\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"><\/circle><circle cx=\"19\" cy=\"12\" r=\"1.9\" fill=\"currentColor\" stroke=\"none\"><\/circle>"
 ],
 "receipt": [
  "0 0 24 24",
  1,
  "<path d=\"M4 2v20l2-1 2 1 2-1 2 1 2-1 2 1 2-1 2 1V2l-2 1-2-1-2 1-2-1-2 1-2-1-2 1Z\"><\/path><path d=\"M16 8h-6a2 2 0 1 0 0 4h4a2 2 0 1 1 0 4H8\"><\/path><path d=\"M12 17.5v-11\"><\/path>"
 ],
 "chart-column": [
  "0 0 24 24",
  1,
  "<path d=\"M3 3v16a2 2 0 0 0 2 2h16\"><\/path><path d=\"M18 17V9\"><\/path><path d=\"M13 17V5\"><\/path><path d=\"M8 17v-3\"><\/path>"
 ],
 "settings": [
  "0 0 24 24",
  1,
  "<path d=\"M12.22 2h-.44a2 2 0 0 0-2 2v.18a2 2 0 0 1-1 1.73l-.43.25a2 2 0 0 1-2 0l-.15-.08a2 2 0 0 0-2.73.73l-.22.38a2 2 0 0 0 .73 2.73l.15.1a2 2 0 0 1 1 1.72v.51a2 2 0 0 1-1 1.74l-.15.09a2 2 0 0 0-.73 2.73l.22.38a2 2 0 0 0 2.73.73l.15-.08a2 2 0 0 1 2 0l.43.25a2 2 0 0 1 1 1.73V20a2 2 0 0 0 2 2h.44a2 2 0 0 0 2-2v-.18a2 2 0 0 1 1-1.73l.43-.25a2 2 0 0 1 2 0l.15.08a2 2 0 0 0 2.73-.73l.22-.39a2 2 0 0 0-.73-2.73l-.15-.08a2 2 0 0 1-1-1.74v-.5a2 2 0 0 1 1-1.74l.15-.09a2 2 0 0 0 .73-2.73l-.22-.38a2 2 0 0 0-2.73-.73l-.15.08a2 2 0 0 1-2 0l-.43-.25a2 2 0 0 1-1-1.73V4a2 2 0 0 0-2-2z\"><\/path><circle cx=\"12\" cy=\"12\" r=\"3\"><\/circle>"
 ],
 "list": [
  "0 0 24 24",
  1,
  "<path d=\"M3 12h.01\"><\/path><path d=\"M3 18h.01\"><\/path><path d=\"M3 6h.01\"><\/path><path d=\"M8 12h13\"><\/path><path d=\"M8 18h13\"><\/path><path d=\"M8 6h13\"><\/path>"
 ],
 "ellipsis-vertical-bold": [
  "0 0 24 24",
  1,
  "<circle cx=\"12\" cy=\"5\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"><\/circle><circle cx=\"12\" cy=\"12\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"><\/circle><circle cx=\"12\" cy=\"19\" r=\"1.8\" fill=\"currentColor\" stroke=\"none\"><\/circle>"
 ],
 "pen": [
  "0 0 24 24",
  1,
  "<path d=\"M21.174 6.812a1 1 0 0 0-3.986-3.987L3.842 16.174a2 2 0 0 0-.5.83l-1.321 4.352a.5.5 0 0 0 .623.622l4.353-1.32a2 2 0 0 0 .83-.497z\"><\/path>"
 ],
 "shield": [
  "0 0 24 24",
  1,
  "<path d=\"M20 13c0 5-3.5 7.5-7.66 8.95a1 1 0 0 1-.67-.01C7.5 20.5 4 18 4 13V6a1 1 0 0 1 1-1c2 0 4.5-1.2 6.24-2.72a1.17 1.17 0 0 1 1.52 0C14.51 3.81 17 5 19 5a1 1 0 0 1 1 1z\"><\/path>"
 ],
 "handshake": [
  "0 0 24 24",
  1,
  "<path d=\"m11 17 2 2a1 1 0 1 0 3-3\"><\/path><path d=\"m14 14 2.5 2.5a1 1 0 1 0 3-3l-3.88-3.88a3 3 0 0 0-4.24 0l-.88.88a1 1 0 1 1-3-3l2.81-2.81a5.79 5.79 0 0 1 7.06-.87l.47.28a2 2 0 0 0 1.42.25L21 4\"><\/path><path d=\"m21 3 1 11h-2\"><\/path><path d=\"M3 3 2 14l6.5 6.5a1 1 0 1 0 3-3\"><\/path><path d=\"M3 4h8\"><\/path>"
 ],
 "log-out": [
  "0 0 24 24",
  1,
  "<path d=\"M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4\"><\/path><polyline points=\"16 17 21 12 16 7\"><\/polyline><line x1=\"21\" x2=\"9\" y1=\"12\" y2=\"12\"><\/line>"
 ],
 "flag-brazil": [
  "0 0 20 20",
  0,
  "<circle cx=\"10\" cy=\"10\" r=\"10\" fill=\"#009C3B\"/><path d=\"M10 3.2 17.6 10 10 16.8 2.4 10z\" fill=\"#FFDF00\"/><circle cx=\"10\" cy=\"10\" r=\"3.9\" fill=\"#002776\"/>"
 ],
 "sparkles": [
  "0 0 24 24",
  1,
  "<path d=\"M9.937 15.5A2 2 0 0 0 8.5 14.063l-6.135-1.582a.5.5 0 0 1 0-.962L8.5 9.936A2 2 0 0 0 9.937 8.5l1.582-6.135a.5.5 0 0 1 .963 0L14.063 8.5A2 2 0 0 0 15.5 9.937l6.135 1.581a.5.5 0 0 1 0 .964L15.5 14.063a2 2 0 0 0-1.437 1.437l-1.582 6.135a.5.5 0 0 1-.963 0z\"><\/path><path d=\"M20 3v4\"><\/path><path d=\"M22 5h-4\"><\/path><path d=\"M4 17v2\"><\/path><path d=\"M5 18H3\"><\/path>"
 ],
 "user-pen": [
  "0 0 24 24",
  1,
  "<path d=\"M11.5 15H7a4 4 0 0 0-4 4v2\"><\/path><path d=\"M21.378 16.626a1 1 0 0 0-3.004-3.004l-4.01 4.012a2 2 0 0 0-.506.854l-.837 2.87a.5.5 0 0 0 .62.62l2.87-.837a2 2 0 0 0 .854-.506z\"><\/path><circle cx=\"10\" cy=\"7\" r=\"4\"><\/circle>"
 ],
 "map-pin": [
  "0 0 24 24",
  1,
  "<path d=\"M20 10c0 4.993-5.539 10.193-7.399 11.799a1 1 0 0 1-1.202 0C9.539 20.193 4 14.993 4 10a8 8 0 0 1 16 0\"><\/path><circle cx=\"12\" cy=\"10\" r=\"3\"><\/circle>"
 ],
 "fingerprint-pattern": [
  "0 0 24 24",
  1,
  "<path d=\"M12 10a2 2 0 0 0-2 2c0 1.02-.1 2.51-.26 4\"><\/path><path d=\"M14 13.12c0 2.38 0 6.38-1 8.88\"><\/path><path d=\"M17.29 21.02c.12-.6.43-2.3.5-3.02\"><\/path><path d=\"M2 12a10 10 0 0 1 18-6\"><\/path><path d=\"M2 16h.01\"><\/path><path d=\"M21.8 16c.2-2 .131-5.354 0-6\"><\/path><path d=\"M5 19.5C5.5 18 6 15 6 12a6 6 0 0 1 .34-2\"><\/path><path d=\"M8.65 22c.21-.66.45-1.32.57-2\"><\/path><path d=\"M9 6.8a6 6 0 0 1 9 5.2v2\"><\/path>"
 ],
 "rectangle-ellipsis": [
  "0 0 24 24",
  1,
  "<rect width=\"20\" height=\"12\" x=\"2\" y=\"6\" rx=\"2\"><\/rect><path d=\"M12 12h.01\"><\/path><path d=\"M17 12h.01\"><\/path><path d=\"M7 12h.01\"><\/path>"
 ],
 "refresh-cw": [
  "0 0 24 24",
  1,
  "<path d=\"M3 12a9 9 0 0 1 9-9 9.75 9.75 0 0 1 6.74 2.74L21 8\"><\/path><path d=\"M21 3v5h-5\"><\/path><path d=\"M21 12a9 9 0 0 1-9 9 9.75 9.75 0 0 1-6.74-2.74L3 16\"><\/path><path d=\"M8 16H3v5\"><\/path>"
 ],
 "camera": [
  "0 0 24 24",
  1,
  "<path d=\"M14.5 4h-5L7 7H4a2 2 0 0 0-2 2v9a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2V9a2 2 0 0 0-2-2h-3l-2.5-3z\"><\/path><circle cx=\"12\" cy=\"13\" r=\"3\"><\/circle>"
 ],
 "file-check": [
  "0 0 24 24",
  1,
  "<path d=\"M15 2H6a2 2 0 0 0-2 2v16a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2V7Z\"><\/path><path d=\"M14 2v4a2 2 0 0 0 2 2h4\"><\/path><path d=\"m9 15 2 2 4-4\"><\/path>"
 ],
 "chevron-up": [
  "0 0 24 24",
  1,
  "<path d=\"m18 15-6-6-6 6\"><\/path>"
 ],
 "phone": [
  "0 0 24 24",
  1,
  "<path d=\"M13.832 16.568a1 1 0 0 0 1.213-.303l.355-.465A2 2 0 0 1 17 15h3a2 2 0 0 1 2 2v3a2 2 0 0 1-2 2A18 18 0 0 1 2 4a2 2 0 0 1 2-2h3a2 2 0 0 1 2 2v3a2 2 0 0 1-.8 1.6l-.468.351a1 1 0 0 0-.292 1.233 14 14 0 0 0 6.392 6.384\"><\/path>"
 ],
 "megaphone": [
  "0 0 24 24",
  1,
  "<path d=\"m3 11 18-5v12L3 14v-3z\"><\/path><path d=\"M11.6 16.8a3 3 0 1 1-5.8-1.6\"><\/path>"
 ],
 "send": [
  "0 0 24 24",
  1,
  "<path d=\"M14.536 21.686a.5.5 0 0 0 .937-.024l6.5-19a.496.496 0 0 0-.635-.635l-19 6.5a.5.5 0 0 0-.024.937l7.93 3.18a2 2 0 0 1 1.112 1.11z\"><\/path><path d=\"m21.854 2.147-10.94 10.939\"><\/path>"
 ],
 "ticket": [
  "0 0 24 24",
  1,
  "<path d=\"M2 9a3 3 0 0 1 0 6v2a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-2a3 3 0 0 1 0-6V7a2 2 0 0 0-2-2H4a2 2 0 0 0-2 2Z\"><\/path><path d=\"M13 5v2\"><\/path><path d=\"M13 17v2\"><\/path><path d=\"M13 11v2\"><\/path>"
 ],
 "paperclip": [
  "0 0 24 24",
  1,
  "<path d=\"m16 6-8.414 8.586a2 2 0 0 0 2.829 2.829l8.414-8.586a4 4 0 1 0-5.657-5.657l-8.379 8.551a6 6 0 1 0 8.485 8.485l8.379-8.551\"><\/path>"
 ],
 "house-plug": [
  "0 0 24 24",
  1,
  "<path d=\"M10 12V8.964\"><\/path><path d=\"M14 12V8.964\"><\/path><path d=\"M15 12a1 1 0 0 1 1 1v2a2 2 0 0 1-2 2h-4a2 2 0 0 1-2-2v-2a1 1 0 0 1 1-1z\"><\/path><path d=\"M8.5 21H5a2 2 0 0 1-2-2v-9a2 2 0 0 1 .709-1.528l7-5.999a2 2 0 0 1 2.582 0l7 5.999A2 2 0 0 1 21 10v9a2 2 0 0 1-2 2h-5a2 2 0 0 1-2-2v-2\"><\/path>"
 ],
 "receipt-outline-short": [
  "0 0 358 308",
  0,
  "<path d=\"M24 0H334A24 24 0 0 1 358 24V152A12 12 0 0 0 358 176V284A24 24 0 0 1 334 308H24A24 24 0 0 1 0 284V176A12 12 0 0 0 0 152V24A24 24 0 0 1 24 0Z\" fill=\"#141616\" stroke=\"rgba(255,255,255,0.12)\" stroke-width=\"1\"><\/path><line x1=\"20\" y1=\"164\" x2=\"338\" y2=\"164\" stroke=\"rgba(255,255,255,0.22)\" stroke-width=\"1.5\" stroke-dasharray=\"6 6\"><\/line>"
 ]
};
for (const e of document.querySelectorAll('svg[data-icon]')) {
  const [box, line, body] = ICONS[e.dataset.icon]; if (e.childElementCount) continue;
  e.setAttribute('viewBox', box); e.setAttribute('aria-hidden', 'true'); e.innerHTML = body;
  if (line) for (const [k, v] of [['fill', 'none'], ['stroke', 'currentColor'], ['stroke-linecap', 'round'], ['stroke-linejoin', 'round']]) if (!e.hasAttribute(k)) e.setAttribute(k, v);
}
