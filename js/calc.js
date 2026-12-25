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

/* Peças de performance marcadas (contam em qualquer aba aberta). */
const selectedParts = () => selectedItems("perf");

function calcTuning(base, fixedFee, percent) {
  const subtotal = base + fixedFee;
  const surcharge = (subtotal * percent) / 100;
  return { base, subtotal, surcharge, total: subtotal + surcharge };
}

/* Tudo o que a tela precisa, calculado uma única vez por atualização.
   tuning é null quando não há base (sem peças e sem estética, não cobra a taxa fixa). */
function summarize() {
  const services = selectedItems("services");
  const products = selectedItems("products");
  const parts = selectedParts();
  const purchases = sumOf(services) + sumOf(products);
  const base = sumOf(parts) + state.aesthetic; // performance + estética
  const tuning = base ? calcTuning(base, table().tuningFixedFee, table().tuningPercent) : null;
  return { services, products, parts, purchases, tuning, total: purchases + (tuning ? tuning.total : 0) };
}

const getTuning = () => summarize().tuning;
const grandTotal = () => summarize().total;
