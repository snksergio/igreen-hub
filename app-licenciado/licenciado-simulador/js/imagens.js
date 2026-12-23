/* As imagens da Sol e os objetos.
   bb e bo: onde ficam a boca e os olhos na imagem (esquerda, topo, largura e altura, em %).
   poses: a imagem inteira. bocas e olhos: os recortes que mexem quando ela fala e pisca. */
const ART = {
  "bb": [35.0, 43.5, 30.5, 20.0],
  "bo": [33.0, 28.5, 35.5, 12.0],
  "poses": {
    "acena": "img/sol/poses/acena.webp",
    "pensa": "img/sol/poses/pensa.webp",
    "feliz": "img/sol/poses/feliz.webp",
    "guia": "img/sol/poses/guia.webp",
    "cracha": "img/sol/poses/cracha.webp",
    "lista": "img/sol/poses/lista.webp",
    "green": "img/sol/poses/green.webp",
    "telecom": "img/sol/poses/telecom.webp",
    "seguros": "img/sol/poses/seguros.webp",
    "livre": "img/sol/poses/livre.webp",
    "placas": "img/sol/poses/placas.webp",
    "eletro": "img/sol/poses/eletroposto.webp",
    "r0": "img/sol/poses/nivel-0-inicio.webp",
    "r1": "img/sol/poses/nivel-1-senior.webp",
    "r2": "img/sol/poses/nivel-2-gestor.webp",
    "r3": "img/sol/poses/nivel-3-executivo.webp",
    "r4": "img/sol/poses/nivel-4-diretor.webp",
    "r5": "img/sol/poses/nivel-5-acionista.webp",
    "r6": "img/sol/poses/nivel-6-royal.webp",
    "r7": "img/sol/poses/nivel-7-embaixador.webp"
  },
  "bocas": {
    "fala": ["", "img/sol/bocas/fala-2.webp", "img/sol/bocas/fala-3.webp"],
    "lista": ["", "img/sol/bocas/lista-2.webp", "img/sol/bocas/lista-3.webp"],
    "acena": ["img/sol/bocas/acena-1.webp", "img/sol/bocas/acena-1.webp", ""],
    "feliz": ["img/sol/bocas/feliz-1.webp", "img/sol/bocas/feliz-1.webp", ""],
    "guia": ["img/sol/bocas/guia-1.webp", "img/sol/bocas/guia-2.webp", "img/sol/bocas/guia-3.webp"],
    "cracha": ["", "img/sol/bocas/cracha-2.webp", "img/sol/bocas/cracha-3.webp"],
    "green": ["img/sol/bocas/green-1.webp", "img/sol/bocas/green-1.webp", ""],
    "telecom": ["img/sol/bocas/telecom-1.webp", "img/sol/bocas/telecom-1.webp", ""],
    "seguros": ["", "img/sol/bocas/seguros-2.webp", "img/sol/bocas/seguros-3.webp"],
    "livre": ["", "img/sol/bocas/livre-2.webp", "img/sol/bocas/livre-3.webp"],
    "placas": ["", "img/sol/bocas/placas-2.webp", "img/sol/bocas/placas-3.webp"],
    "eletro": ["", "img/sol/bocas/eletroposto-2.webp", "img/sol/bocas/eletroposto-3.webp"],
    "r0": ["", "img/sol/bocas/nivel-0-inicio-2.webp", "img/sol/bocas/nivel-0-inicio-3.webp"],
    "r1": ["", "img/sol/bocas/nivel-1-senior-2.webp", "img/sol/bocas/nivel-1-senior-3.webp"],
    "r2": ["", "img/sol/bocas/nivel-2-gestor-2.webp", "img/sol/bocas/nivel-2-gestor-3.webp"],
    "r3": ["", "img/sol/bocas/nivel-3-executivo-2.webp", "img/sol/bocas/nivel-3-executivo-3.webp"],
    "r4": ["", "img/sol/bocas/nivel-4-diretor-2.webp", "img/sol/bocas/nivel-4-diretor-3.webp"],
    "r5": ["", "img/sol/bocas/nivel-5-acionista-2.webp", "img/sol/bocas/nivel-5-acionista-3.webp"],
    "r6": ["", "img/sol/bocas/nivel-6-royal-2.webp", "img/sol/bocas/nivel-6-royal-3.webp"],
    "r7": ["", "img/sol/bocas/nivel-7-embaixador-2.webp", "img/sol/bocas/nivel-7-embaixador-3.webp"]
  },
  "olhos": {
    "fala": "img/sol/olhos/fala.webp",
    "lista": "img/sol/olhos/lista.webp",
    "acena": "img/sol/olhos/acena.webp",
    "guia": "img/sol/olhos/guia.webp",
    "cracha": "img/sol/olhos/cracha.webp",
    "green": "img/sol/olhos/green.webp",
    "telecom": "img/sol/olhos/telecom.webp",
    "seguros": "img/sol/olhos/seguros.webp",
    "livre": "img/sol/olhos/livre.webp",
    "placas": "img/sol/olhos/placas.webp",
    "eletro": "img/sol/olhos/eletroposto.webp",
    "r0": "img/sol/olhos/nivel-0-inicio.webp",
    "r1": "img/sol/olhos/nivel-1-senior.webp",
    "r2": "img/sol/olhos/nivel-2-gestor.webp",
    "r3": "img/sol/olhos/nivel-3-executivo.webp",
    "r4": "img/sol/olhos/nivel-4-diretor.webp",
    "r5": "img/sol/olhos/nivel-5-acionista.webp",
    "r6": "img/sol/olhos/nivel-6-royal.webp",
    "r7": "img/sol/olhos/nivel-7-embaixador.webp"
  }
};

const O3 = {
  "lampada": "img/objetos/lampada.webp",
  "celular": "img/objetos/celular.webp",
  "escudo": "img/objetos/escudo.webp",
  "raio": "img/objetos/raio.webp",
  "painel": "img/objetos/painel.webp",
  "plugue": "img/objetos/plugue.webp",
  "capelo": "img/objetos/capelo.webp",
  "cracha": "img/objetos/cracha.webp",
  "estrela": "img/objetos/estrela.webp",
  "chat": "img/objetos/chat.webp",
  "rede": "img/objetos/rede.webp",
  "calendario": "img/objetos/calendario.webp",
  "moedas": "img/objetos/moedas.webp",
  "trofeu": "img/objetos/trofeu.webp",
  "dinheiro": "img/objetos/dinheiro.webp",
  "folha": "img/objetos/folha.webp",
  "carro": "img/objetos/carro.webp",
  "gota": "img/objetos/gota.webp",
  "presente": "img/objetos/presente.webp",
  "cartao": "img/objetos/cartao.webp",
  "sol": "img/objetos/sol.webp",
  "sino": "img/objetos/sino.webp",
  "casa": "img/objetos/casa.webp",
  "moeda": "img/objetos/moeda.webp",
  "moeda-venda": "img/objetos/moeda-venda.webp"
};

/* Busca tudo logo no começo, para a Sol trocar de pose sem esperar */
const CARREGADAS = [...new Set([...Object.values(O3), ...Object.values(ART.poses), ...Object.values(ART.bocas).flat(), ...Object.values(ART.olhos)])]
  .filter(Boolean).map(src => { const i = new Image(); i.src = src; return i; });
