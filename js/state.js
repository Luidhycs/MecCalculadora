/* Estado da calculadora. */

const state = {
  type: "cliente",   // "cliente" | "parceria" (chave de PRICES)
  cart: {},          // { "services:troca-pneu": 2, "perf:Turbo": 1, ... }
  tuning: 0,         // valor manual da tunagem (modo "manual")
  mode: "perf",      // "perf" (peças do catálogo) | "manual" (valor digitado)
  category: "Motor", // categoria de performance aberta
};
