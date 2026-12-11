/* Renderização: cartões de serviços/produtos, categorias de performance e resumo.
   Convenção dos atributos: data-a = ação, data-k = tipo do item, data-id = id do item. */

const itemAttrs = (kind, id) => `data-k="${kind}" data-id="${escapeHtml(id)}"`;

/* ---------- Serviços e produtos ---------- */

function tileHtml(kind, item) {
  const qty = quantityOf(kind, item.id);
  const attrs = itemAttrs(kind, item.id);
  // O controle de quantidade fica sempre visível: no PC clica-se no campo para digitar direto.
  return `<div class="tile${qty ? " on" : ""}" data-a="add" ${attrs}>
            <div class="nm">${escapeHtml(item.name)}</div>
            <div class="pill">${brl(item.price)}</div>
            <div class="step">
              <button type="button" data-a="sub" ${attrs} aria-label="Menos">−</button>
              <input class="qi" type="number" min="0" inputmode="numeric" value="${qty}" data-a="set" ${attrs} aria-label="Quantidade">
              <button type="button" data-a="add" ${attrs} aria-label="Mais">+</button>
            </div>
          </div>`;
}

function renderCatalog() {
  ["services", "products"].forEach(kind => {
    $("#" + kind).innerHTML = table()[kind].map(item => tileHtml(kind, item)).join("");
  });
  renderPerformance();
  document.querySelectorAll("#seg button").forEach(button =>
    button.classList.toggle("on", button.dataset.t === state.type));
  $("#thint").textContent =
    `Conta: (base + ${brl(table().tuningFixedFee)}) + ${table().tuningPercent}%.`;
}

/* ---------- Tunagens: performance e estética ---------- */

function categoryButtonHtml([category, parts]) {
  const selected = parts.filter(part => quantityOf("perf", part.id) > 0).length;
  const active = category === state.category ? " on" : "";
  const badge = selected ? `<u>${selected}</u>` : "";
  return `<button type="button" class="cat${active}" data-a="cat" data-c="${escapeHtml(category)}">
            ${badge}<i>${svgIcon(CATEGORY_ICON[category])}</i>${escapeHtml(category)}
          </button>`;
}

function partRowHtml(part, multi) {
  const selected = quantityOf("perf", part.id) > 0;
  return `<div class="prow${selected ? " on" : ""}" role="button" tabindex="0"
               data-a="${selected ? "zero" : "add"}" ${itemAttrs("perf", part.id)}>
            <span class="cb${multi ? "" : " rd"}">${selected ? "✓" : ""}</span>
            <span class="nm">${escapeHtml(part.name)}</span>
            <span class="pr">${brl(part.price)}</span>
          </div>`;
}

function renderPerformance() {
  const performanceTab = state.tab === "perf";
  $("#perfBox").classList.toggle("hidden", !performanceTab);
  $("#aestheticBox").classList.toggle("hidden", performanceTab);
  document.querySelectorAll("#mseg button").forEach(button =>
    button.classList.toggle("on", button.dataset.m === state.tab));

  const selectedCount = PERF_ITEMS.filter(part => quantityOf("perf", part.id) > 0).length;
  $("#pcount").textContent = `${selectedCount} de ${PERF_ITEMS.length} peças selecionadas`;
  $("#tb-perf").textContent = selectedCount || "";
  $("#tb-aesthetic").textContent = state.aesthetic ? brl(state.aesthetic) : "";
  $("#cats").innerHTML = PERF_BY_CATEGORY.map(categoryButtonHtml).join("");

  const multi = MULTI_CATEGORIES.has(state.category);
  const parts = PERF_BY_CATEGORY.find(([category]) => category === state.category)[1];
  const hint = multi ? "pode marcar os dois" : "escolha uma opção";
  $("#plist").innerHTML =
    `<div class="ch">${escapeHtml(state.category)} <span class="mute">· ${hint}</span></div>` +
    parts.map(part => partRowHtml(part, multi)).join("");
}

/* ---------- Resumo (nota da compra) ---------- */

const receiptLine = item =>
  `<div class="ln"><span>${item.qty}× ${escapeHtml(item.name)}</span><b>${brl(item.sub)}</b></div>`;

const receiptRow = (label, value, strong) =>
  `<div class="ln${strong ? " k" : ""}"><span>${label}</span><b>${brl(value)}</b></div>`;

function receiptSection(title, items) {
  if (!items.length) return "";
  const subtotal = items.length > 1 ? receiptRow("Subtotal", sumOf(items), true) : "";
  return `<h4>${title}</h4>${items.map(receiptLine).join("")}${subtotal}`;
}

function tuningReceipt(tuning) {
  const aesthetic = state.aesthetic ? receiptRow("Estética", state.aesthetic) : "";
  return `<h4>Tunagem</h4>` +
    selectedParts().map(receiptLine).join("") +
    aesthetic +
    receiptRow("Base das tunagens", tuning.base, true) +
    receiptRow("+ Taxa fixa", table().tuningFixedFee) +
    receiptRow(`+ Acréscimo ${table().tuningPercent}% sobre ${brl(tuning.subtotal)}`, tuning.surcharge) +
    receiptRow("Total da tunagem", tuning.total, true);
}

function renderReceipt() {
  const services = selectedItems("services");
  const products = selectedItems("products");
  const tuning = getTuning();
  const purchases = sumOf(services) + sumOf(products);

  let html = receiptSection("Serviços", services) + receiptSection("Produtos", products);
  if (tuning) html += tuningReceipt(tuning);
  if (tuning && purchases) {
    html += `<h4>Fechamento</h4>${receiptRow("Serviços e produtos", purchases)}${receiptRow("Tunagem", tuning.total)}`;
  }
  $("#rbody").innerHTML = html || `<div class="empty">Toque nos itens para montar o orçamento.</div>`;
  $("#rtype").textContent = table().label;
  $("#gt").textContent = $("#bt").textContent = brl(grandTotal());
}

function render() {
  renderCatalog();
  renderReceipt();
}
