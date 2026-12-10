/* Estado da calculadora. */

const state = {
  type: "cliente",   // "cliente" | "parceria" (chave de PRICES)
  cart: {},          // { "services:troca-pneu": 2, "perf:Turbo": 1, ... }
  aesthetic: 0,      // valor da estética (R$) — soma junto com a performance
  tab: "perf",       // aba aberta em Tunagens: "perf" | "aesthetic" (as duas sempre contam)
  category: "Motor", // categoria de performance aberta
};
