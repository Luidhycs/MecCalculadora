/* Persistência: valores editados no painel Admin ficam salvos neste navegador (localStorage).
   Ao abrir o site, os valores salvos substituem os de data.js. */

const STORAGE_KEY = "strokemaster_data_v2";

/* Valores originais de data.js, guardados antes de qualquer edição (usados em "Restaurar"). */
const DEFAULTS = {
  prices: structuredClone(PRICES),
  perf: PERF_ITEMS.map(({ id, name, price }) => ({ id, name, price })),
};

const newId = name =>
  `${String(name).toLowerCase().normalize("NFD").replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "") || "item"}-${Date.now().toString(36)}`;

const isValidData = data =>
  Boolean(data && data.prices && Array.isArray(data.perf) &&
    Object.keys(PRICES).every(key => data.prices[key] &&
      Array.isArray(data.prices[key].services) && Array.isArray(data.prices[key].products)));

/* Limpa os dados: nomes vazios saem, preços negativos ou inválidos viram 0. */
function sanitizeData(data) {
  const money = value => Math.max(0, Number(value) || 0);
  const items = list => list
    .map(item => ({ id: item.id || newId(item.name), name: String(item.name).trim(), price: money(item.price) }))
    .filter(item => item.name);
  const prices = {};
  Object.keys(PRICES).forEach(key => {
    const table = data.prices[key];
    prices[key] = {
      label: PRICES[key].label,
      tuningPercent: money(table.tuningPercent),
      tuningFixedFee: money(table.tuningFixedFee),
      services: items(table.services),
      products: items(table.products),
    };
  });
  const perf = data.perf.map(part => ({ id: part.id, name: String(part.name).trim() || part.id, price: money(part.price) }));
  return { prices, perf };
}

/* Aplica os dados nas tabelas em uso (PRICES e PERF_ITEMS são alterados no lugar). */
function applyData(data) {
  Object.keys(PRICES).forEach(key => Object.assign(PRICES[key], data.prices[key]));
  data.perf.forEach(saved => {
    const part = PERF_ITEMS.find(item => item.id === saved.id);
    if (part) { part.name = saved.name; part.price = saved.price; }
  });
}

function loadSavedData() {
  try {
    const saved = JSON.parse(localStorage.getItem(STORAGE_KEY));
    if (isValidData(saved)) applyData(sanitizeData(saved));
  } catch (_) { /* sem dados salvos ou navegador sem localStorage */ }
}

function saveData(data) {
  try { localStorage.setItem(STORAGE_KEY, JSON.stringify(data)); return true; }
  catch (_) { return false; }
}

loadSavedData();
