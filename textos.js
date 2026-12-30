// TEXTOS DE LA GUÍA EN LOS TRES IDIOMAS (es = español, pt = portugués, en = inglés)
// Para cambiar un texto: editalo entre las comillas y guardá. No borres comillas, comas ni corchetes.
// Cualquier texto nuevo tiene que ir en los tres idiomas.

// Textos generales: encabezado, botones, leyenda y nombres del mapa
const UI = {
  "es": {
    "w": "Bienvenidos a",
    "off": "Esta guía queda guardada en tu celular y funciona sin señal.",
    "dur": "3,3 km · 1 h 30",
    "fit": "⤢ ver todo",
    "next": "Seguir ›",
    "back": "Volver al muelle ↻",
    "here": "Estás acá",
    "wc": "Baños públicos",
    "act": "Actividades en el muelle",
    "lcar": "Camino para autos",
    "lfoot": "A pie",
    "lake": "Lago Lácar",
    "secc": "Seccional",
    "cobro": "Cobro de acceso",
    "cab": "Cabalgatas"
  },
  "pt": {
    "w": "Bem-vindos a",
    "off": "Este guia fica salvo no seu celular e funciona sem sinal.",
    "dur": "3,3 km · 1 h 30",
    "fit": "⤢ ver tudo",
    "next": "Seguir ›",
    "back": "Voltar ao cais ↻",
    "here": "Você está aqui",
    "wc": "Banheiros públicos",
    "act": "Atividades no cais",
    "lcar": "Caminho para carros",
    "lfoot": "A pé",
    "lake": "Lago Lácar",
    "secc": "Posto guarda-parque",
    "cobro": "Cobrança de acesso",
    "cab": "Cavalgadas"
  },
  "en": {
    "w": "Welcome to",
    "off": "This guide stays saved on your phone and works without signal.",
    "dur": "3.3 km · 1 h 30",
    "fit": "⤢ see all",
    "next": "Next ›",
    "back": "Back to the pier ↻",
    "here": "You are here",
    "wc": "Public restrooms",
    "act": "Things to do at the pier",
    "lcar": "Road for cars",
    "lfoot": "On foot",
    "lake": "Lake Lácar",
    "secc": "Ranger station",
    "cobro": "Entrance fee",
    "cab": "Horseback rides"
  }
};

// Lista de la caja "Actividades en el muelle" (parada 1)
const AC = {
  "es": [
    "Paseos y salidas de pesca en lancha",
    "Dulces, licores y escabeches regionales",
    "Cosmética natural",
    "Piedras preciosas",
    "Plantas y hierbas secas",
    "Tortas fritas",
    "Kayak y sombrillas"
  ],
  "pt": [
    "Passeios e saídas de pesca de lancha",
    "Doces, licores e conservas regionais",
    "Cosméticos naturais",
    "Pedras preciosas",
    "Plantas e ervas secas",
    "Tortas fritas",
    "Caiaque e guarda-sóis"
  ],
  "en": [
    "Boat rides and fishing trips",
    "Regional sweets, liqueurs and pickles",
    "Natural cosmetics",
    "Precious stones",
    "Dried plants and herbs",
    "Tortas fritas (fried bread)",
    "Kayaks and beach umbrellas"
  ]
};

// Avisos de cuidado de las cajas de abajo: [título, texto]
const SG = {
  "es": {
    "fuego": [
      "No hagas fuego",
      "Es una zona muy seca y hay mucho riesgo de incendio. Si hacés fuego en un lugar no permitido, Parques Nacionales te puede multar."
    ],
    "basura": [
      "Llevate tu basura",
      "En Quila Quina no hay recolección de residuos. Por favor, llevala a San Martín de los Andes."
    ],
    "fauna": [
      "No alimentes a la fauna",
      "Cuidemos a los animales del lugar."
    ]
  },
  "pt": {
    "fuego": [
      "Não faça fogo",
      "É uma zona muito seca e há risco de incêndio. Se fizer fogo em um local não permitido, o Parque Nacional pode multar você."
    ],
    "basura": [
      "Leve seu lixo",
      "Em Quila Quina não há coleta de lixo. Leve-o para San Martín de los Andes."
    ],
    "fauna": [
      "Não alimente a fauna",
      "Cuidemos dos animais do lugar."
    ]
  },
  "en": {
    "fuego": [
      "No fires",
      "This area is very dry and there is a high risk of wildfire. Lighting a fire where it is not allowed can get you fined by the National Parks."
    ],
    "basura": [
      "Take your trash with you",
      "There is no garbage collection in Quila Quina. Please take it to San Martín de los Andes."
    ],
    "fauna": [
      "Do not feed wildlife",
      "Let us take care of the local animals."
    ]
  }
};

// Cajas de publicidad de lanchas: [título, texto]. "msg" es el mensaje que se precarga en WhatsApp
const AD = {
  "es": {
    "bahia": [
      "Paseos en lancha por la bahía",
      "Salidas: consultar en el primer puesto del muelle."
    ],
    "lago": [
      "Salidas en lancha por el Lácar",
      "Volvé al muelle y salí al lago."
    ],
    "msg": "Hola! Vi la guía de Quila Quina y quiero consultar por paseos en lancha."
  },
  "pt": {
    "bahia": [
      "Passeios de lancha pela baía",
      "Saídas: consulte na primeira barraca do cais."
    ],
    "lago": [
      "Saídas de lancha pelo Lácar",
      "Volte ao cais e saia pelo lago."
    ],
    "msg": "Olá! Vi o guia de Quila Quina e quero consultar sobre passeios de lancha."
  },
  "en": {
    "bahia": [
      "Boat trips around the bay",
      "Departures: ask at the first stall on the pier."
    ],
    "lago": [
      "Boat trips on Lake Lácar",
      "Head back to the pier and set out on the lake."
    ],
    "msg": "Hi! I saw the Quila Quina guide and would like to ask about boat trips."
  }
};

// Paradas, en orden del 1 al 8.
// n = nombre en la tarjeta · m = nombre en el mapa (la | parte el renglón)
// d = distancia y tiempo · c = pills (las que empiezan con "H:" llevan caballito)
// x = texto de la tarjeta · v = recuadro destacado [título, texto]
const TX = {
  "es": [
    {
      "n": "Muelle",
      "m": "Muelle",
      "d": "Inicio del recorrido · vuelta completa 1 h 30",
      "c": [],
      "x": "En auto se puede hacer la vuelta completa. Atrás tuyo, en los puestos del muelle, vas a encontrar:",
      "k": [
        "Salidas en lancha y pesca",
        "Artesanías",
        "Dulces, licores y escabeches",
        "Cosmética natural",
        "Piedras preciosas",
        "Plantas y hierbas secas",
        "Tortas fritas",
        "Kayak y sombrillas",
        "Stickers de Quila Quina"
      ]
    },
    {
      "n": "Escuela 33",
      "m": "Escuela 33",
      "d": "600 m · 15 min",
      "c": [],
      "x": "Escuela rural de la comunidad de Quila Quina."
    },
    {
      "n": "La Puntilla",
      "m": "La Puntilla",
      "d": "250 m · 7 min",
      "c": [
        "Sombra de árboles",
        "Salvavidas",
        "Agua fría"
      ],
      "x": "La punta de Quila Quina y uno de sus lugares más conocidos: playa de arena con vista abierta al lago, en una bahía reparada del viento.",
      "v": [
        "Venta ambulante",
        "Vecinos de la comunidad de Quila Quina recorren la playa con pan, tortas fritas, comidas caseras y ensalada de frutas."
      ]
    },
    {
      "n": "Desembocadura",
      "m": "Desembocadura",
      "d": "550 m · 15 min",
      "c": [],
      "x": "Playa para todos: desde La Puntilla hasta acá es todo playa. Acá el Arroyo Grande llega al lago. Podés seguir por la playa o por el cipresal. También se practica kitesurf y windsurf."
    },
    {
      "n": "Cipresal",
      "m": "Cipresal",
      "d": "190 m · 5 min",
      "c": [],
      "x": "Un tramo tranquilo entre cipreses, árboles nativos de la zona, junto al arroyo. Es uno de los lugares más importantes de Quila Quina. Ideal para caminar despacio y escuchar el agua."
    },
    {
      "n": "Cascada \"Arroyo Grande\"",
      "m": "Cascada \"Arroyo Grande\"",
      "d": "500 m · 14 min",
      "c": [
        "Artesanías locales",
        "Ingreso con aporte"
      ],
      "x": "Llegás al rápido del Arroyo Grande. Hasta acá también se puede llegar en auto, después de 17 km de camino de ripio. La comunidad cobra un pequeño aporte para el mantenimiento del lugar."
    },
    {
      "n": "Virgen y agua mineral",
      "m": "Virgen y agua mineral",
      "d": "730 m · 20 min",
      "c": [],
      "x": "Un tramo solo para caminar, lejos de los autos. Acá vas a encontrar un espacio con la Virgen y una vertiente de agua mineral natural, sin gas, que se puede tomar. Es un sendero simple, pero tiene leves subidas y bajadas."
    },
    {
      "n": "Capilla y cabalgatas",
      "m": "Capilla y|cabalgatas",
      "d": "320 m · 9 min",
      "c": [
        "H:Cabalgatas con guías locales"
      ],
      "x": "Una capilla pequeña, siempre cerrada, para ver por fuera. Hay dos salidas de cabalgatas con guías locales de Quila Quina: una al lado de la capilla y otra al final de los puestos de artesanos, camino a La Puntilla. Desde acá, el muelle queda a 150 m (4 min)."
    }
  ],
  "pt": [
    {
      "n": "Cais",
      "m": "Cais",
      "d": "Início do circuito · volta completa 1 h 30",
      "c": [],
      "x": "De carro dá para fazer a volta completa. Atrás de você, nas barracas do cais, você vai encontrar:",
      "k": [
        "Passeios de lancha e pesca",
        "Artesanato",
        "Doces, licores e conservas",
        "Cosméticos naturais",
        "Pedras preciosas",
        "Plantas e ervas secas",
        "Tortas fritas",
        "Caiaque e guarda-sóis",
        "Adesivos de Quila Quina"
      ]
    },
    {
      "n": "Escola 33",
      "m": "Escola 33",
      "d": "600 m · 15 min",
      "c": [],
      "x": "Escola rural da comunidade de Quila Quina."
    },
    {
      "n": "La Puntilla",
      "m": "La Puntilla",
      "d": "250 m · 7 min",
      "c": [
        "Sombra de árvores",
        "Salva-vidas",
        "Água fria"
      ],
      "x": "A ponta de Quila Quina e um dos lugares mais conhecidos: praia de areia com vista aberta para o lago, numa baía protegida do vento.",
      "v": [
        "Vendedores ambulantes",
        "Moradores da comunidade de Quila Quina percorrem a praia vendendo pão, tortas fritas, comida caseira e salada de frutas."
      ]
    },
    {
      "n": "Foz do arroio",
      "m": "Foz do arroio",
      "d": "550 m · 15 min",
      "c": [],
      "x": "Praia para todos: de La Puntilla até aqui é tudo praia. Aqui o Arroyo Grande chega ao lago. Dá para seguir pela praia ou pelo ciprestal. Também se pratica kitesurf e windsurf."
    },
    {
      "n": "Ciprestal",
      "m": "Ciprestal",
      "d": "190 m · 5 min",
      "c": [],
      "x": "Um trecho tranquilo entre ciprestes, árvores nativas da região, junto ao arroio. É um dos lugares mais importantes de Quila Quina. Ideal para caminhar devagar e ouvir a água."
    },
    {
      "n": "Cachoeira \"Arroyo Grande\"",
      "m": "Cachoeira \"Arroyo Grande\"",
      "d": "500 m · 14 min",
      "c": [
        "Artesanato local",
        "Entrada com contribuição"
      ],
      "x": "Você chega às corredeiras do Arroyo Grande. Até aqui também dá para chegar de carro, depois de 17 km de estrada de cascalho. A comunidade cobra uma pequena contribuição para a manutenção do lugar."
    },
    {
      "n": "Virgem e água mineral",
      "m": "Virgem e água mineral",
      "d": "730 m · 20 min",
      "c": [],
      "x": "Um trecho só para caminhar, longe dos carros. Aqui você vai encontrar um espaço com a Virgem e uma nascente de água mineral natural, sem gás, que pode ser bebida. É uma trilha simples, mas tem leves subidas e descidas."
    },
    {
      "n": "Capela e cavalgadas",
      "m": "Capela e|cavalgadas",
      "d": "320 m · 9 min",
      "c": [
        "H:Cavalgadas com guias locais"
      ],
      "x": "Uma capela pequena, sempre fechada, para ver por fora. Há duas saídas de cavalgada com guias locais de Quila Quina: uma ao lado da capela e outra no fim das barracas de artesanato, a caminho de La Puntilla. Daqui, o cais fica a 150 m (4 min)."
    }
  ],
  "en": [
    {
      "n": "Pier",
      "m": "Pier",
      "d": "Starting point · full loop 1 h 30",
      "c": [],
      "x": "You can also do the full loop by car. Right behind you, at the pier stalls, you will find:",
      "k": [
        "Boat trips and fishing",
        "Crafts",
        "Sweets, liqueurs and pickles",
        "Natural cosmetics",
        "Precious stones",
        "Dried plants and herbs",
        "Tortas fritas (fried bread)",
        "Kayaks and beach umbrellas",
        "Quila Quina stickers"
      ]
    },
    {
      "n": "School 33",
      "m": "School 33",
      "d": "600 m · 15 min",
      "c": [],
      "x": "Rural school of the Quila Quina community."
    },
    {
      "n": "La Puntilla",
      "m": "La Puntilla",
      "d": "250 m · 7 min",
      "c": [
        "Tree shade",
        "Lifeguards",
        "Cold water"
      ],
      "x": "The tip of Quila Quina and one of its best-known spots: a sandy beach with open views of the lake, in a bay sheltered from the wind.",
      "v": [
        "Street vendors",
        "Neighbors from the Quila Quina community walk the beach selling bread, tortas fritas, homemade meals and fruit salad."
      ]
    },
    {
      "n": "Stream mouth",
      "m": "Stream mouth",
      "d": "550 m · 15 min",
      "c": [],
      "x": "A beach for everyone: from La Puntilla to here it is all beach. This is where Arroyo Grande meets the lake. You can continue along the beach or through the cypress grove. Kitesurfing and windsurfing are also practiced here."
    },
    {
      "n": "Cypress grove",
      "m": "Cypress grove",
      "d": "190 m · 5 min",
      "c": [],
      "x": "A quiet stretch among cypress trees, native to the area, along the stream. It is one of the most important places in Quila Quina. Perfect for walking slowly and listening to the water."
    },
    {
      "n": "Waterfall \"Arroyo Grande\"",
      "m": "Waterfall \"Arroyo Grande\"",
      "d": "500 m · 14 min",
      "c": [
        "Local crafts",
        "Small contribution"
      ],
      "x": "You reach the Arroyo Grande rapids. You can also get here by car, after 17 km of gravel road. The community charges a small contribution to maintain the place."
    },
    {
      "n": "Virgin & mineral water",
      "m": "Virgin & mineral water",
      "d": "730 m · 20 min",
      "c": [],
      "x": "A walking-only stretch, away from cars. Here you will find a spot with the Virgin and a natural mineral-water spring, not carbonated, that you can drink. It is an easy trail, but it has some gentle ups and downs."
    },
    {
      "n": "Chapel & horseback rides",
      "m": "Chapel &|horseback rides",
      "d": "320 m · 9 min",
      "c": [
        "H:Horseback rides with local guides"
      ],
      "x": "A small chapel, always closed, to see from the outside. There are two horseback-ride departures with local Quila Quina guides: one next to the chapel and one at the end of the craft stalls, on the way to La Puntilla. From here, the pier is 150 m (4 min) away."
    }
  ]
};
