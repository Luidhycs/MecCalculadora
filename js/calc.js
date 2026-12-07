/* Cálculos: itens do carrinho, tunagem e total geral.
   Tunagem = (base + taxa fixa) × (1 + percentual). */

const table = () => PRICES[state.type];
const cartKey = (kind, id) => `${kind}:${id}`;
const quantityOf = (kind, id) => state.cart[cartKey(kind, id)] || 0;
const catalogOf = kind => (kind === "perf" ? PERF_ITEMS : table()[kind]);
const sumOf = items => items.reduce((total, item) => total + item.sub, 0);

/* Itens de um tipo ("services" | "products" | "perf") com quantidade > 0. */
function selectedItems(kind) {
  return catalogOf(kind)
    .filter(item => quantityOf(kind, item.id) > 0)
    .map(item => {
      const qty = quantityOf(kind, item.id);
      return { ...item, qty, sub: item.price * qty };
    });
}

/* Peças de performance só contam no modo "perf". */
const selectedParts = () => (state.mode === "perf" ? selectedItems("perf") : []);

function calcTuning(base, fixedFee, percent) {
  const subtotal = base + fixedFee;
  const surcharge = (subtotal * percent) / 100;
  return { base, subtotal, surcharge, total: subtotal + surcharge };
}

/* Detalhe da tunagem, ou null quando não há base (sem base, não cobra a taxa fixa). */
function getTuning() {
  const base = state.mode === "perf" ? sumOf(selectedItems("perf")) : state.tuning;
  return base ? calcTuning(base, table().tuningFixedFee, table().tuningPercent) : null;
}

function grandTotal() {
  const tuning = getTuning();
  return sumOf(selectedItems("services")) + sumOf(selectedItems("products")) + (tuning ? tuning.total : 0);
}
