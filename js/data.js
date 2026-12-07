/* Dados da calculadora. Para mudar um preço, edite apenas este arquivo. */

/* Preços por tipo de cliente. A tunagem usa (base + taxa fixa) × (1 + percentual). */
const PRICES = {
  cliente: {
    label: "Cliente Normal",
    tuningPercent: 25,
    tuningFixedFee: 400,
    services: [
      { id: "reparo-interno", name: "Reparo interno", price: 2000 },
      { id: "reparo-externo-sul", name: "Reparo externo no Sul", price: 1500 },
      { id: "reparo-externo-norte", name: "Reparo externo no Norte", price: 1900 },
      { id: "troca-pneu", name: "Troca de Pneu (cada)", price: 1100 },
      { id: "reboque-sul", name: "Atendimento no Sul", price: 1100 },
      { id: "reboque-norte", name: "Atendimento no Norte", price: 1500 },
      { id: "taxa-carro-explodido", name: "Taxa de Carro explodido", price: 400 },
      { id: "reparo-helicoptero", name: "Reparo de Helicóptero", price: 5000 },
    ],
    products: [
      { id: "kit-avancado", name: "Kit Avançado", price: 3000 },
      { id: "kit-basico", name: "Kit Básico", price: 1000 },
      { id: "chave-inglesa", name: "Chave Inglesa", price: 2500 },
      { id: "pneu", name: "Pneu (cada)", price: 1000 },
    ],
  },
  parceria: {
    label: "Cliente Parceria",
    tuningPercent: 25,
    tuningFixedFee: 400,
    services: [
      { id: "reparo-interno", name: "Reparo interno", price: 2000 },
      { id: "reparo-externo-sul", name: "Reparo externo no Sul", price: 1250 },
      { id: "reparo-externo-norte", name: "Reparo externo no Norte", price: 1700 },
      { id: "troca-pneu", name: "Troca de Pneu (cada)", price: 1100 },
      { id: "reboque-sul", name: "Atendimento no Sul", price: 1000 },
      { id: "reboque-norte", name: "Atendimento no Norte", price: 1400 },
      { id: "taxa-carro-explodido", name: "Taxa de Carro explodido", price: 400 },
      { id: "reparo-helicoptero", name: "Reparo de Helicóptero", price: 4500 },
    ],
    products: [
      { id: "kit-avancado", name: "Kit Avançado", price: 2800 },
      { id: "kit-basico", name: "Kit Básico", price: 1000 },
      { id: "chave-inglesa", name: "Chave Inglesa", price: 2300 },
      { id: "pneu", name: "Pneu (cada)", price: 1000 },
    ],
  },
};

/* Catálogo de performance: categoria → [nome, preço]. */
const PERF_CATALOG = {
  "Motor": [
    ["Motor Elite", 75000],
    ["Motor de competição", 65000],
    ["Motor esportivo", 55000],
    ["Motor preparado", 45000],
    ["Motor de rua", 35000],
  ],
  "Transmissão": [
    ["Transmissão Elite", 85000],
    ["Transmissão de competição", 75000],
    ["Transmissão de corrida", 65000],
    ["Transmissão esportiva", 55000],
    ["Transmissão de rua", 45000],
  ],
  "Suspensão": [
    ["Suspensão Elite", 65000],
    ["Suspensão de competição", 5000],
    ["Suspensão esportiva", 45000],
    ["Suspensão de rua", 35000],
    ["Suspensão rebaixada", 25000],
  ],
  "Freios": [
    ["Freios Elite", 75000],
    ["Freios de competição", 65000],
    ["Freios de corrida", 55000],
    ["Freios esportivos", 45000],
    ["Freios de rua", 35000],
  ],
  "Turbo e Coilover": [
    ["Turbo", 25000],
    ["Coilover", 50000],
  ],
  "Blindagem": [
    ["Blindagem 100%", 100000],
    ["Blindagem 80%", 85000],
    ["Blindagem 60%", 70000],
    ["Blindagem 40%", 55000],
    ["Blindagem 20%", 40000],
  ],
};

/* Ordem em que as categorias aparecem (Suspensão e Blindagem ficam no fim: pedidos menos comuns). */
const CATEGORY_ORDER = ["Motor", "Transmissão", "Freios", "Turbo e Coilover", "Suspensão", "Blindagem"];

/* Categorias em que dá para marcar mais de uma peça. Nas demais, só uma por vez. */
const MULTI_CATEGORIES = new Set(["Turbo e Coilover"]);

/* [categoria, [{ id, name, price }]] na ordem de exibição. */
const PERF_BY_CATEGORY = CATEGORY_ORDER.map(category => [
  category,
  PERF_CATALOG[category].map(([name, price]) => ({ id: name, name, price })),
]);

/* Lista plana de todas as peças. */
const PERF_ITEMS = PERF_BY_CATEGORY.flatMap(([, parts]) => parts);
