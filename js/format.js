/* Utilitários: seletor curto, moeda BRL e escape de HTML. */

const $ = selector => document.querySelector(selector);

const brl = value =>
  new Intl.NumberFormat("pt-BR", { style: "currency", currency: "BRL" }).format(value || 0);

const escapeHtml = text =>
  String(text).replace(/[&<>"]/g, ch => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[ch]));
