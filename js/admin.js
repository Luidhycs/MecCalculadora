/* Painel administrativo: login e edição de preços, itens, taxa fixa e percentual. */

/* Credencial do Admin: só o "hash" (impressão digital) da senha fica no código — a senha em si não.
   Para definir a sua, abra tools/gerar-senha.html, gere e cole o resultado no lugar da linha abaixo.
   Se for null, o painel não abre. */
const ADMIN_AUTH = {
  salt: "IMc4nUWTTYLBxFFDVUhWCQ==",
  iterations: 210000,
  hash: "77788c853d95abe20e9adbd57beb0f27a3ff724e32b6acad42ef43e61e9f0c43",
};

const admin = {
  unlocked: false,   // vale até recarregar a página
  draft: null,       // cópia editável; só vira definitiva ao salvar
  type: "cliente",   // tabela de preços aberta no painel
};

const draftTable = () => admin.draft.prices[admin.type];
const copyData = source => ({
  prices: structuredClone(source.prices),
  perf: source.perf.map(part => ({ id: part.id, name: part.name, price: part.price })),
});

function openAdmin() {
  $("#admin").classList.remove("hidden");
  document.body.classList.add("admin-open");
  if (admin.unlocked) startEditing(); else renderLogin();
}

function closeAdmin() {
  $("#admin").classList.add("hidden");
  document.body.classList.remove("admin-open");
}

/* ---------- Login ---------- */

function renderLogin() {
  if (!ADMIN_AUTH) {
    $("#adminBody").innerHTML = `
      <div class="admin-top"><h2>Administração</h2><button class="btn g" data-adm="exit" type="button">Fechar</button></div>
      <p class="hint">Nenhuma senha foi configurada ainda. Abra <b>tools/gerar-senha.html</b>, gere o hash da sua senha e cole no lugar de <b>ADMIN_AUTH</b> em <b>js/admin.js</b> (veja o README).</p>`;
    return;
  }
  $("#adminBody").innerHTML = `
    <div class="admin-top"><h2>Administração</h2><button class="btn g" data-adm="exit" type="button">Fechar</button></div>
    <p class="hint">Digite a senha para continuar.</p>
    <div class="afield"><input id="aPass" type="password" placeholder="Senha" autocomplete="current-password"></div>
    <button class="btn" data-adm="login" type="button">Entrar</button>
    <p class="hint" id="aErr"></p>`;
  $("#aPass").focus();
}

const hexOf = bytes => [...bytes].map(byte => byte.toString(16).padStart(2, "0")).join("");
const bytesOfBase64 = text => Uint8Array.from(atob(text), char => char.charCodeAt(0));

/* Confere a senha refazendo o hash (PBKDF2-SHA256) com o mesmo "sal" e comparando. */
async function passwordMatches(password) {
  if (!ADMIN_AUTH || !crypto.subtle) return false;
  const key = await crypto.subtle.importKey("raw", new TextEncoder().encode(password), "PBKDF2", false, ["deriveBits"]);
  const bits = await crypto.subtle.deriveBits(
    { name: "PBKDF2", hash: "SHA-256", salt: bytesOfBase64(ADMIN_AUTH.salt), iterations: ADMIN_AUTH.iterations },
    key, 256);
  const got = hexOf(new Uint8Array(bits));
  let diff = got.length ^ ADMIN_AUTH.hash.length;           // comparação sem parar no primeiro erro
  for (let i = 0; i < got.length; i++) diff |= got.charCodeAt(i) ^ (ADMIN_AUTH.hash.charCodeAt(i) || 0);
  return diff === 0;
}

let failedLogins = 0;

async function tryLogin() {
  if (!crypto.subtle) { $("#aErr").textContent = "Este navegador não permite verificar a senha aqui (use https)."; return; }
  if (failedLogins) await new Promise(resolve => setTimeout(resolve, Math.min(failedLogins, 6) * 700)); // a cada erro, espera mais
  if (await passwordMatches($("#aPass").value)) { failedLogins = 0; admin.unlocked = true; startEditing(); }
  else { failedLogins++; $("#aErr").textContent = "Senha incorreta."; }
}

/* ---------- Editor ---------- */

function startEditing() {
  admin.draft = copyData({ prices: PRICES, perf: PERF_ITEMS });
  renderEditor();
}

function itemRows(kind) {
  return draftTable()[kind].map((item, index) => `
    <div class="arow">
      <input data-f="name" data-k="${kind}" data-i="${index}" value="${escapeHtml(item.name)}" aria-label="Nome">
      <input data-f="price" data-k="${kind}" data-i="${index}" type="number" min="0" step="any" inputmode="decimal" value="${item.price}" aria-label="Preço">
      <button class="ib" type="button" data-del="${kind}:${index}" aria-label="Remover">✕</button>
    </div>`).join("");
}

function perfRows() {
  return PERF_BY_CATEGORY.map(([category, parts]) => `
    <div class="ach">${escapeHtml(category)}</div>
    ${parts.map(({ id }) => {
      const part = admin.draft.perf.find(item => item.id === id);
      return `<div class="arow arow-perf">
        <input data-f="name" data-k="perf" data-id="${escapeHtml(id)}" value="${escapeHtml(part.name)}" aria-label="Nome">
        <input data-f="price" data-k="perf" data-id="${escapeHtml(id)}" type="number" min="0" step="any" inputmode="decimal" value="${part.price}" aria-label="Preço">
      </div>`;
    }).join("")}`).join("");
}

function renderEditor() {
  const table = draftTable();
  const scroll = $("#admin").scrollTop;
  $("#adminBody").innerHTML = `
    <div class="admin-top">
      <h2>Administração</h2>
      <div class="admin-actions">
        <button class="btn g" data-adm="exit" type="button">Sair</button>
        <button class="btn" data-adm="save" type="button">Salvar</button>
      </div>
    </div>
    <div class="seg" id="aseg">
      <button type="button" data-type="cliente" class="${admin.type === "cliente" ? "on" : ""}">Cliente Normal</button>
      <button type="button" data-type="parceria" class="${admin.type === "parceria" ? "on" : ""}">Cliente Parceria</button>
    </div>

    <h2>Serviços</h2>${itemRows("services")}
    <button class="ib admin-add" data-add="services" type="button">+ Serviço</button>

    <h2>Produtos</h2>${itemRows("products")}
    <button class="ib admin-add" data-add="products" type="button">+ Produto</button>

    <h2>Tunagem</h2>
    <div class="afields">
      <div class="afield"><label>Percentual (%)</label><input data-g="tuningPercent" type="number" min="0" step="any" inputmode="decimal" value="${table.tuningPercent}"></div>
      <div class="afield"><label>Valor adicionado (R$)</label><input data-g="tuningFixedFee" type="number" min="0" step="any" inputmode="decimal" value="${table.tuningFixedFee}"></div>
    </div>

    <h2>Peças de performance</h2>
    <p class="hint">Estes valores valem para os dois tipos de cliente.</p>
    ${perfRows()}

    <h2>Backup</h2>
    <textarea id="aBackup" rows="3" placeholder="Cole aqui um backup para importar"></textarea>
    <button class="btn g" data-adm="backup-copy" type="button">Copiar backup dos valores</button>
    <button class="btn g" data-adm="backup-apply" type="button">Aplicar backup colado</button>
    <button class="btn g" data-adm="reset" type="button">Restaurar valores originais</button>
    <p class="hint">Os valores ficam salvos neste navegador. Use o backup para levar para outro aparelho.</p>`;
  $("#admin").scrollTop = scroll;
}

function saveAdmin() {
  const clean = sanitizeData(admin.draft);
  applyData(clean);
  const persisted = saveData(clean);
  render();
  closeAdmin();
  showToast(persisted ? "Valores salvos ✓" : "Aplicado, mas este navegador não permite salvar");
}

async function copyBackup() {
  const text = JSON.stringify(sanitizeData(admin.draft));
  try { await navigator.clipboard.writeText(text); showToast("Backup copiado ✓"); }
  catch (_) { $("#aBackup").value = text; $("#aBackup").select(); showToast("Copie o texto da caixa"); }
}

function applyBackup() {
  try {
    const data = JSON.parse($("#aBackup").value);
    if (!isValidData(data)) throw new Error("formato");
    admin.draft = copyData(sanitizeData(data));
    renderEditor();
    showToast("Backup aplicado — clique em Salvar");
  } catch (_) { showToast("Backup inválido"); }
}

/* ---------- Eventos do painel ---------- */

function handleAdminInput(event) {
  const { f: field, k: kind, i: index, id, g: group } = event.target.dataset;
  const value = event.target.value;
  if (group) { draftTable()[group] = value; return; }
  if (!field) return;
  const item = kind === "perf"
    ? admin.draft.perf.find(part => part.id === id)
    : draftTable()[kind][index];
  item[field] = value;
}

const adminActions = {
  exit: closeAdmin,
  login: tryLogin,
  save: saveAdmin,
  "backup-copy": copyBackup,
  "backup-apply": applyBackup,
  reset() { admin.draft = copyData(DEFAULTS); renderEditor(); showToast("Valores originais carregados — clique em Salvar"); },
};

function handleAdminClick(event) {
  const { adm: action, type, add, del } = event.target.closest("button")?.dataset ?? {};
  if (action) adminActions[action]();
  else if (type) { admin.type = type; renderEditor(); }
  else if (add) { draftTable()[add].push({ id: newId("item"), name: "Novo item", price: 0 }); renderEditor(); }
  else if (del) { const [kind, index] = del.split(":"); draftTable()[kind].splice(Number(index), 1); renderEditor(); }
}

function initAdmin() {
  $("#adminBtn").onclick = openAdmin;
  $("#admin").addEventListener("click", handleAdminClick);
  $("#admin").addEventListener("input", handleAdminInput);
  $("#admin").addEventListener("keydown", event => { if (event.key === "Enter" && event.target.id === "aPass") tryLogin(); });
}
