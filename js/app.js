/* Eventos e inicialização. */

const MAX_MANUAL_DIGITS = 9;

/* Performance: em categorias de escolha única, marcar uma peça troca a anterior. */
function selectPart(id) {
  const [category, parts] = PERF_BY_CATEGORY.find(([, list]) => list.some(part => part.id === id));
  if (!MULTI_CATEGORIES.has(category)) {
    parts.forEach(part => delete state.cart[cartKey("perf", part.id)]);
  }
  state.cart[cartKey("perf", id)] = 1;
}

function changeQuantity(kind, id, delta) {
  const key = cartKey(kind, id);
  const next = (state.cart[key] || 0) + delta;
  if (next > 0) state.cart[key] = next;
  else delete state.cart[key];
}

function handleClick(event) {
  const clientButton = event.target.closest("#seg button");
  if (clientButton) { state.type = clientButton.dataset.t; return render(); }

  const tabButton = event.target.closest("#mseg button");
  if (tabButton) { state.tab = tabButton.dataset.m; return render(); }

  const target = event.target.closest("[data-a]");
  if (!target || target.dataset.a === "set") return;
  const { a: action, k: kind, id, c: category } = target.dataset;

  if (action === "cat") state.category = category;
  else if (action === "zero") delete state.cart[cartKey("perf", id)];
  else if (kind === "perf" && action === "add") selectPart(id);
  else changeQuantity(kind, id, action === "add" ? 1 : -1);
  render();
}

/* Enter/Espaço ativam cartões e linhas (acessibilidade por teclado). */
function handleKeydown(event) {
  const classes = event.target.classList;
  const isCard = classes.contains("tile") || classes.contains("prow");
  if (isCard && (event.key === "Enter" || event.key === " ")) {
    event.preventDefault();
    event.target.click();
  }
}

/* Quantidade digitada: atualiza o resumo na hora; redesenha tudo ao sair do campo. */
function handleQuantityInput(event) {
  const { a: action, k: kind, id } = event.target.dataset;
  if (action !== "set" || kind === "perf") return; // peças de performance são sempre 1
  const qty = Math.max(0, Math.floor(Number(event.target.value)) || 0);
  if (qty) state.cart[cartKey(kind, id)] = qty;
  else delete state.cart[cartKey(kind, id)];
  renderReceipt();
}

function handleAestheticInput(event) {
  const digits = event.target.value.replace(/\D/g, "").slice(0, MAX_MANUAL_DIGITS);
  state.aesthetic = Number(digits) || 0;
  event.target.value = digits ? `R$ ${Number(digits).toLocaleString("pt-BR")}` : "";
  render(); // atualiza resumo e o selo da aba
}

function clearAll() {
  state.cart = {};
  state.aesthetic = 0;
  $("#aesthetic").value = "";
  render();
}

function init() {
  document.addEventListener("click", handleClick);
  document.addEventListener("keydown", handleKeydown);
  document.addEventListener("input", handleQuantityInput);
  document.addEventListener("change", event => { if (event.target.dataset.a === "set") render(); });

  $("#aesthetic").addEventListener("input", handleAestheticInput);
  $("#aclear").onclick = () => { state.aesthetic = 0; $("#aesthetic").value = ""; render(); };
  $("#copy").onclick = $("#copy2").onclick = copyQuote;
  $("#clear").onclick = clearAll;

  // Resumo como "folha" no celular
  $("#rsBtn").onclick = () => document.body.classList.add("rs");
  $("#rsX").onclick = $("#scrim").onclick = () => document.body.classList.remove("rs");

  document.querySelectorAll("[data-ic]").forEach(el => { el.innerHTML = svgIcon(el.dataset.ic); });
  render();
}

init();
