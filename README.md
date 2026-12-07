# StrokeMaster — Calculadora

Calculadora de serviços, produtos e tunagem da Mecânica da Praia. Site estático: não precisa instalar nada.

## Estrutura

```
index.html          página (só a estrutura)
css/styles.css      todo o visual (cores, layout, celular e computador)
js/
  format.js         utilitários: moeda BRL, escape de HTML
  data.js           PREÇOS e catálogo de performance  ← edite aqui para mudar valores
  icons.js          ícones em SVG
  state.js          estado (carrinho, tipo de cliente, modo de tunagem)
  calc.js           cálculos: itens, tunagem e total
  render.js         desenha cartões, categorias e resumo
  quote.js          texto do orçamento e botão de copiar
  app.js            eventos e inicialização
assets/             logo, ícone da aba (favicon) e ícone para celular
```

## Regra da tunagem

`total da tunagem = (base + taxa fixa) × (1 + percentual)` — hoje: taxa fixa R$ 400 e 25%.
Sem base (nenhuma peça e nenhum valor manual), a taxa fixa não é cobrada.
A base é a soma das peças de performance marcadas ou o valor digitado no modo "Valor manual".

## Como mudar preços

Abra `js/data.js`. Os serviços e produtos ficam em `PRICES` (um bloco por tipo de cliente),
e as peças em `PERF_CATALOG`. O percentual e a taxa fixa são `tuningPercent` e `tuningFixedFee`.

## Como publicar (GitHub Pages)

Envie todos os arquivos para o repositório, mantendo as pastas, e ative o GitHub Pages
na branch principal. Também funciona abrindo `index.html` direto no navegador.
