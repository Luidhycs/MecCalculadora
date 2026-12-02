"use strict";
// Tabelas de preços: [nome, normal, parceiro].
const catalog = {
    services: [
        [
            "Reparo interno",
            2000,
            2000
        ],
        [
            "Reparo externo no Sul",
            1500,
            1250
        ],
        [
            "Reparo externo no Norte",
            1900,
            1700
        ],
        [
            "Troca de pneu (cada)",
            1100,
            1100
        ],
        [
            "Atendimento no Sul",
            1100,
            1000
        ],
        [
            "Atendimento no Norte",
            1500,
            1400
        ],
        [
            "Taxa de carro explodido",
            400,
            400
        ],
        [
            "Reparo de helicóptero",
            5000,
            4500
        ]
    ],
    products: [
        [
            "Kit avançado",
            3000,
            2800
        ],
        [
            "Kit básico",
            1000,
            1000
        ],
        [
            "Chave inglesa",
            2500,
            2300
        ],
        [
            "Pneu (cada)",
            1000,
            1000
        ]
    ]
};
// Catálogo de performance: preços base informados pela mecânica.
const performanceCatalog = {
    "Motor": [["Motor Elite LS", 75000], ["Motor de competição", 65000], ["Motor esportivo", 55000], ["Motor preparado", 45000], ["Motor de rua", 35000]],
    "Transmissão": [["Transmissão Elite", 85000], ["Transmissão de competição", 75000], ["Transmissão de corrida", 65000], ["Transmissão esportiva", 55000], ["Transmissão de rua", 45000]],
    "Suspensão": [["Suspensão Elite", 65000], ["Suspensão de competição", 5000], ["Coilover", 50000], ["Suspensão esportiva", 45000], ["Suspensão de rua", 35000], ["Suspensão rebaixada", 25000]],
    "Freios": [["Freios Elite", 75000], ["Freios de competição", 65000], ["Freios de corrida", 55000], ["Freios esportivos", 45000], ["Freios de rua", 35000]],
    "Turbo": [["Turbo", 25000]],
    "Blindagem": [["Blindagem 100%", 100000], ["Blindagem 80%", 85000], ["Blindagem 60%", 70000], ["Blindagem 40%", 55000], ["Blindagem 20%", 40000]]
};
const performanceItems = Object.values(performanceCatalog).flat();
const selectedPerformance = new Set();
let activePerformanceCategory = "Motor";

const $ = id => document.getElementById(id), money = c => (c / 100).toLocaleString("pt-BR", {
    style: "currency",
    currency: "BRL"
});
let client = "normal", quantities = {}, tunes = [], discountOpen = false;
// Regra confirmada no original: taxa fixa e acréscimo iguais para ambos os clientes.
const TUNING_FIXED_FEE = 40000;
const TUNING_PERCENT = 25;

function tuneBreakdown(base) {
    const fixed = TUNING_FIXED_FEE;
    const subtotal = base + fixed;
    const fee = Math.round(subtotal * TUNING_PERCENT / 100);
    return { base, fixed, subtotal, fee, total: subtotal + fee };
}

const tunePrice = base => tuneBreakdown(base).total;

// Aceita valores em reais, inclusive o formato brasileiro do original.
function parseTuneValue(value) {
    let text = value.trim().replace(/^R\$\s*/, "").replace(/\s/g, "");
    if (/^\d{1,3}(\.\d{3})+(,\d{1,2})?$/.test(text)) {
        text = text.replace(/\./g, "").replace(",", ".");
    } else if (/^\d+(,\d{1,2})?$/.test(text)) {
        text = text.replace(",", ".");
    } else if (!/^\d+(\.\d{1,2})?$/.test(text)) {
        return null;
    }
    const cents = Math.round(Number(text) * 100);
    return Number.isSafeInteger(cents) && cents >= 0 && cents <= 99999999999 ? cents : null;
}


const price = item => item[client === "normal" ? 1 : 2] * 100;
function node(tag, text, cls) {
    const e = document.createElement(tag);
    if (text !== undefined)
        e.textContent = text;
    if (cls)
        e.className = cls;
    return e;
}
function button(text, fn, label) {
    const b = node("button", text);
    b.type = "button";
    b.addEventListener("click", fn);
    if (label)
        b.setAttribute("aria-label", label);
    return b;
}
function renderCatalog() {
    for (const [group, items] of Object.entries(catalog)) {
        const root = $(group);
        root.replaceChildren();
        items.forEach((item, i) => {
            const key = group + i;
            const row = node("div", undefined, "item"), info = node("div", undefined, "item-info"), step = node("div", undefined, "stepper");
            info.append(node("strong", item[0]), node("small", money(price(item))));
            const field = node("input", undefined, "quantity");
            field.type = "text";
            field.inputMode = "numeric";
            field.pattern = "[0-9]*";
            field.maxLength = 6;
            field.title = "Digite a quantidade";
            field.value = String(quantities[key] || 0);
            field.setAttribute("aria-label", "Quantidade de " + item[0]);
            const sync = () => {
                minus.disabled = !(quantities[key] || 0);
                renderSummary();
                const count = items.reduce((sum, _, j) => sum + (quantities[group + j] || 0), 0);
                $("count-" + group).textContent = count || "";
            };
            const change = d => {
                quantities[key] = Math.max(0, Math.min(999999, (quantities[key] || 0) + d));
                field.value = String(quantities[key]);
                sync();
            };
            const minus = button("−", () => change(-1), "Remover " + item[0]);
            minus.disabled = !(quantities[key] || 0);
            field.addEventListener("focus", () => field.select());
            field.addEventListener("input", () => {
                const clean = field.value.replace(/[^0-9]/g, "");
                const q = Math.min(999999, Number(clean) || 0);
                quantities[key] = q;
                field.value = clean === "" ? "" : String(q);
                sync();
            });
            field.addEventListener("blur", () => {
                field.value = String(quantities[key] || 0);
            });
            field.addEventListener("keydown", e => {
                if (e.key === "Enter") {
                    e.preventDefault();
                    field.blur();
                }
                else if (e.key === "ArrowUp" || e.key === "ArrowDown") {
                    e.preventDefault();
                    change(e.key === "ArrowUp" ? 1 : -1);
                }
            });
            step.append(minus, field, button("+", () => change(1), "Adicionar " + item[0]));
            row.append(info, step);
            root.append(row);
        });
    }
}
function renderTunes() {
    const root = $("tunes");
    root.replaceChildren();
    tunes.forEach((t, i) => {
        const row = node("div", undefined, "item"), info = node("div", undefined, "item-info");
        info.append(node("strong", t.name), node("small", money(t.base), "tune-details"));
        row.append(info, button("Remover", () => {
            tunes.splice(i, 1);
            render();
        }));
        root.append(row);
    });
}
// Uma única taxa e um único acréscimo sobre a soma das peças.
function performanceBase() {
    return performanceItems.reduce((sum, [name, value]) =>
        sum + (selectedPerformance.has(name) ? value * 100 : 0), 0);
}

// Todas as modificações compartilham uma única cobrança.
function tuningItems() {
    return [
        ...performanceItems.filter(([name]) => selectedPerformance.has(name))
            .map(([name, value]) => ({ name, value: value * 100 })),
        ...tunes.map(t => ({ name: t.name, value: t.base }))
    ];
}

function tuningBase() {
    return performanceBase() + tunes.reduce((sum, t) => sum + t.base, 0);
}

function tuningCharge() {
    return tuningItems().length ? tuneBreakdown(tuningBase()) : null;
}

function updateTunePreview() {
    const base = parseTuneValue($("tune-value").value);
    $("tune-preview").textContent = base === null ? "" :
        `Total de tunagens se adicionado: ${money(tunePrice(tuningBase() + base))}`;
}

function updatePerformance() {
    const charge = tuningCharge();
    $("performance-base").textContent = money(tuningBase());
    $("performance-total").textContent = money(charge ? charge.total : 0);
    $("count-tunes").textContent = tunes.length + selectedPerformance.size || "";
    updateTunePreview();
    renderSummary();
}

function updatePerformanceNavigation() {
    for (const button of $("performance-nav").querySelectorAll("button")) {
        const category = button.dataset.category;
        const count = performanceCatalog[category].filter(([name]) => selectedPerformance.has(name)).length;
        button.querySelector(".performance-count").textContent = count ? String(count) : "";
        button.setAttribute("aria-pressed", String(category === activePerformanceCategory));
    }
    $("performance-selection").textContent = `${selectedPerformance.size} de ${performanceItems.length} peças selecionadas`;
}

// Ícones vetoriais locais, sem bibliotecas externas.
const performanceIcons = {
    Motor: '<path d="M10 2h4l.6 3 2 .9 2.6-1.2 2 3.5-2.1 2 .1 2.4 2 2-2 3.5-2.7-1-2 .9-.5 3h-4l-.6-3-2-.9-2.6 1.2-2-3.5 2.1-2-.1-2.4-2-2 2-3.5 2.7 1 2-.9z"/><circle cx="12" cy="12" r="3"/>',
    Transmissão: '<circle cx="6" cy="5" r="2"/><circle cx="18" cy="5" r="2"/><circle cx="6" cy="19" r="2"/><circle cx="18" cy="19" r="2"/><path d="M6 7v10M18 7v10M6 12h12M12 12v7"/>',
    Suspensão: '<path d="M3 5h18M3 12h18M3 19h18M8 2v6M16 9v6M10 16v6"/>',
    Freios: '<circle cx="12" cy="12" r="9"/><circle cx="12" cy="12" r="5"/><path d="M12 3v3M21 12h-3M12 21v-3M3 12h3"/>',
    Turbo: '<path d="M12 9c-4-7 5-10 5-4l-2 5c8-2 9 7 3 6l-5-2c2 8-7 9-6 3l2-5C1 14 0 5 6 6z"/><circle cx="12" cy="12" r="2"/>',
    Blindagem: '<path d="M12 2 4 6v6c0 5 4 8 8 10 4-2 8-5 8-10V6z"/>'
};

function categoryIcon(category) {
    const svg = document.createElementNS("http://www.w3.org/2000/svg", "svg");
    svg.setAttribute("viewBox", "0 0 24 24");
    svg.setAttribute("aria-hidden", "true");
    svg.setAttribute("class", "performance-icon");
    svg.innerHTML = performanceIcons[category];
    return svg;
}

function renderPerformance() {
    const root = $("performance-catalog");
    const nav = $("performance-nav");
    nav.replaceChildren();
    root.replaceChildren();

    // Apenas uma categoria aberta por vez; as seleções permanecem no Set.
    for (const category of Object.keys(performanceCatalog)) {
        const tab = button(category, () => {
            activePerformanceCategory = category;
            renderPerformance();
            [...nav.children].find(el => el.dataset.category === category).focus();
        });
        tab.dataset.category = category;
        tab.classList.add("performance-tab");
        tab.replaceChildren(
            categoryIcon(category),
            node("span", category, "performance-tab-label"),
            node("span", "", "performance-count")
        );
        nav.append(tab);
    }

    const group = node("fieldset", undefined, "performance-group");
    group.append(node("legend", activePerformanceCategory));
    for (const [name, value] of performanceCatalog[activePerformanceCategory]) {
        const row = node("label", undefined, "performance-item");
        const field = node("input");
        field.type = "checkbox";
        field.checked = selectedPerformance.has(name);
        field.addEventListener("change", () => {
            if (field.checked) selectedPerformance.add(name);
            else selectedPerformance.delete(name);
            row.classList.toggle("selected", field.checked);
            updatePerformanceNavigation();
            updatePerformance();
        });
        row.classList.toggle("selected", field.checked);
        row.append(field, node("span", name), node("strong", money(value * 100)));
        group.append(row);
    }
    root.append(group);
    updatePerformanceNavigation();
}

function selectTuneMode(mode) {
    for (const name of ["performance", "manual"]) {
        $("mode-" + name).setAttribute("aria-pressed", String(mode === name));
        $(name + "-pane").hidden = mode !== name;
    }
}
for (const mode of ["performance", "manual"]) {
    $("mode-" + mode).addEventListener("click", () => selectTuneMode(mode));
}

function groups() {
    return [
        {
            title: "Serviços",
            items: catalog.services.map((a, i) => ({
                name: (quantities["services" + i] || 0) + "× " + a[0],
                value: price(a) * (quantities["services" + i] || 0)
            })).filter(x => x.value)
        },
        {
            title: "Produtos vendidos",
            items: catalog.products.map((a, i) => ({
                name: (quantities["products" + i] || 0) + "× " + a[0],
                value: price(a) * (quantities["products" + i] || 0)
            })).filter(x => x.value)
        },
        {
            title: "Tunagens e modificações",
            items: tuningItems(),
            charge: tuningCharge()
        }
    ];
}
function groupTotal(group) {
    return group.charge ? group.charge.total : group.items.reduce((sum, item) => sum + item.value, 0);
}

function totals() {
    const g = groups(), sub = g.reduce((s, x) => s + groupTotal(x), 0), rate = discountOpen ? Math.min(100, Math.max(0, Number($("discount-value").value) || 0)) : 0, off = Math.round(sub * rate / 100);
    return {
        g,
        sub,
        rate,
        off,
        total: sub - off
    };
}
function line(name, value, cls = "line") {
    const row = node("div", undefined, cls);
    row.append(node("span", name), node("strong", money(value)));
    return row;
}
function renderSummary() {
    const { g, sub, rate, off, total } = totals(), root = $("summary-items");
    const scrollTop = root.scrollTop;
    root.replaceChildren();
    for (const group of g) {
        if (!group.items.length)
            continue;
        const section = node("div", undefined, "group");
        section.append(node("h3", group.title));
        group.items.forEach(item => section.append(line(item.name, item.value)));
        if (group.charge) {
            const charge = group.charge;
            section.append(
                line("Base das tunagens", charge.base, "line charge-base"),
                line("Taxa fixa", charge.fixed, "line charge-detail"),
                line(`Acréscimo (${TUNING_PERCENT}%)`, charge.fee, "line charge-detail"),
                line("Total de tunagens", charge.total, "line group-total")
            );
        } else {
            section.append(line("Subtotal", groupTotal(group), "line group-total"));
        }
        root.append(section);
    }
    if (!g.some(x => x.items.length)) {
        const empty = node("div", undefined, "empty-state");
        empty.append(node("span", "", "empty-icon"),
            node("p", "Nenhum item adicionado."),
            node("small", "Selecione serviços, produtos ou modificações para montar o orçamento."));
        root.append(empty);
    }
    root.scrollTop = scrollTop;
    $("subtotal").textContent = money(sub);
    $("discount-amount").textContent = `${rate.toLocaleString("pt-BR")}% · − ${money(off)}`;
    $("total").textContent = money(total);
}
function render() {
    for (const type of [
        "normal",
        "parceiro"
    ])
        $(type).setAttribute("aria-pressed", String(client === type));
    $("client-label").textContent = client === "normal" ? "Cliente normal" : "Cliente parceiro";
    renderCatalog();
    renderTunes();
    renderPerformance();
    updatePerformance();
    for (const group of [
        "services",
        "products",
        "tunes"
    ]) {
        const count = group === "tunes" ? tunes.length + selectedPerformance.size : catalog[group].reduce((sum, _, i) => sum + (quantities[group + i] || 0), 0);
        $("count-" + group).textContent = count || "";
    }
}
for (const type of [
    "normal",
    "parceiro"
])
    $(type).addEventListener("click", () => {
        client = type;
        render();
    });
function setDiscount(open) {
    discountOpen = open;
    $("discount-fields").hidden = !open;
    $("discount-toggle").textContent = open ? "Remover desconto" : "Aplicar desconto";
    $("discount-toggle").setAttribute("aria-expanded", String(open));
    if (!open)
        $("discount-value").value = "0";
    renderSummary();
}
$("discount-toggle").addEventListener("click", () => {
    setDiscount(!discountOpen);
    if (discountOpen)
        $("discount-value").focus();
});
$("discount-value").addEventListener("input", renderSummary);
$("discount-value").addEventListener("change", () => {
    $("discount-value").value = Math.min(100, Math.max(0, Number($("discount-value").value) || 0));
    renderSummary();
});
$("tune-value").addEventListener("input", () => {
    const field = $("tune-value");
    const base = parseTuneValue(field.value);
    field.setCustomValidity(base === null && field.value ? "Informe um valor válido em reais." : "");
    updateTunePreview();
});
$("tune-form").addEventListener("submit", e => {
    e.preventDefault();
    const base = parseTuneValue($("tune-value").value);
    if (base === null) return;
    tunes.push({
        name: $("tune-name").value.trim() || `Modificação ${tunes.length + 1}`,
        base
    });
    e.target.reset();
    $("tune-value").setCustomValidity("");
    $("tune-preview").textContent = "";
    render();
});
$("copy").addEventListener("click", async () => {
    const { g, sub, rate, off, total } = totals();
    const lines = [
        "RESUMO DE ORÇAMENTO — STROKEMASTER",
        $("client-label").textContent
    ];
    for (const group of g) {
        if (!group.items.length)
            continue;
        lines.push("", group.title.toUpperCase(), ...group.items.map(x => `${x.name}: ${money(x.value)}`));
        if (group.charge) {
            const charge = group.charge;
            lines.push(`Base das tunagens: ${money(charge.base)}`,
                `Taxa fixa: ${money(charge.fixed)}`,
                `Acréscimo (${TUNING_PERCENT}%): ${money(charge.fee)}`,
                `Total de tunagens: ${money(charge.total)}`);
        } else {
            lines.push(`Subtotal: ${money(groupTotal(group))}`);
        }
    }
    lines.push("", `Subtotal: ${money(sub)}`, `Desconto (${rate}%): ${money(off)}`, `TOTAL GERAL: ${money(total)}`);
    const text = lines.join("\n");
    try {
        await navigator.clipboard.writeText(text);
        $("status").textContent = "Resumo copiado.";
    }
    catch {
        const area = node("textarea");
        area.value = text;
        area.setAttribute("aria-label", "Resumo para copiar");
        $("status").replaceChildren(node("span", "Selecione e copie o resumo manualmente:"), area);
        area.select();
    }
});
const categories = [
    "services",
    "products",
    "tunes"
];
function selectCategory(group, focus = false) {
    for (const name of categories) {
        const active = name === group;
        const tab = $("tab-" + name);
        tab.setAttribute("aria-selected", String(active));
        tab.tabIndex = active ? 0 : -1;
        $("pane-" + name).hidden = !active;
    }
    if (focus)
        $("tab-" + group).focus();
}
for (const [i, group] of categories.entries()) {
    const tab = $("tab-" + group);
    tab.addEventListener("click", () => selectCategory(group));
    tab.addEventListener("keydown", e => {
        let next;
        if (e.key === "ArrowRight")
            next = (i + 1) % categories.length;
        else if (e.key === "ArrowLeft")
            next = (i + categories.length - 1) % categories.length;
        else if (e.key === "Home")
            next = 0;
        else if (e.key === "End")
            next = categories.length - 1;
        else
            return;
        e.preventDefault();
        selectCategory(categories[next], true);
    });
}
$("clear").addEventListener("click", () => {
    client = "normal";
    quantities = {};
    tunes = [];
    selectedPerformance.clear();
    activePerformanceCategory = "Motor";
    selectTuneMode("performance");
    selectCategory("services");
    setDiscount(false);
    $("tune-form").reset();
    $("tune-value").setCustomValidity("");
    $("tune-preview").textContent = "";
    $("status").textContent = "";
    render();
});
render();
