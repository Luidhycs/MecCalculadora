/* Orçamento em texto, aviso (toast) e cópia para a área de transferência. */

function buildQuoteText() {
  const tuning = getTuning();
  const lines = ["ORÇAMENTO STROKEMASTER", `Cliente: ${table().label}`];

  const addSection = (title, items, totalLabel) => {
    if (!items.length) return;
    lines.push("", title);
    items.forEach(item => lines.push(`- ${item.qty}x ${item.name}: ${brl(item.sub)}`));
    lines.push(`Total de ${totalLabel}: ${brl(sumOf(items))}`);
  };
  addSection("SERVIÇOS", selectedItems("services"), "serviços");
  addSection("PRODUTOS", selectedItems("products"), "produtos");
  addSection("PEÇAS DE PERFORMANCE", selectedParts(), "peças");

  if (tuning) {
    lines.push(
      "", "TUNAGEM/MODIFICAÇÕES",
      ...(state.aesthetic ? [`- Estética: ${brl(state.aesthetic)}`] : []),
      `- Base das tunagens: ${brl(tuning.base)}`,
      `- Taxa fixa: ${brl(table().tuningFixedFee)}`,
      `- Subtotal: ${brl(tuning.subtotal)}`,
      `- Acréscimo (${table().tuningPercent}%): ${brl(tuning.surcharge)}`,
      `- Total da tunagem: ${brl(tuning.total)}`,
    );
  }

  const purchases = sumOf(selectedItems("services")) + sumOf(selectedItems("products"));
  if (tuning && purchases) {
    lines.push("", "FECHAMENTO", `- Serviços e produtos: ${brl(purchases)}`, `- Tunagem: ${brl(tuning.total)}`);
  }

  lines.push("", `TOTAL GERAL: ${brl(grandTotal())}`);
  return lines.join("\n");
}

function showToast(message) {
  const toast = $("#toast");
  toast.textContent = message;
  toast.classList.remove("hidden");
  clearTimeout(showToast.timer);
  showToast.timer = setTimeout(() => toast.classList.add("hidden"), 2200);
}

async function copyToClipboard(text, message) {
  try {
    await navigator.clipboard.writeText(text);
  } catch (error) {
    // Plano B para navegadores/ambientes sem permissão de clipboard.
    const area = document.createElement("textarea");
    area.value = text;
    document.body.appendChild(area);
    area.select();
    try { document.execCommand("copy"); } catch (_) { /* sem suporte */ }
    area.remove();
  }
  showToast(message);
}

function copyQuote() {
  if (!grandTotal()) return showToast("Adicione itens primeiro");
  copyToClipboard(buildQuoteText(), "Orçamento copiado ✓");
}
