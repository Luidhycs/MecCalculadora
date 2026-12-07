/* Ícones em SVG (traço) usados nas categorias e títulos. */

/* Ícone de cada categoria de performance. */
const CATEGORY_ICON = {
  "Motor": "gear",
  "Transmissão": "nodes",
  "Freios": "brake",
  "Turbo e Coilover": "fan",
  "Suspensão": "sliders",
  "Blindagem": "shield",
};

/* Traços dos ícones (viewBox 24×24). */
const ICON_PATHS = {
  gear: '<circle cx="12" cy="12" r="3"/><circle cx="12" cy="12" r="6.5"/><path d="M12 2.5v3M12 18.5v3M2.5 12h3M18.5 12h3M5.3 5.3l2.1 2.1M16.6 16.6l2.1 2.1M18.7 5.3l-2.1 2.1M7.4 16.6l-2.1 2.1"/>',
  nodes: '<circle cx="6" cy="5" r="1.8"/><circle cx="18" cy="5" r="1.8"/><circle cx="6" cy="19" r="1.8"/><circle cx="18" cy="19" r="1.8"/><path d="M6 6.8v10.4M18 6.8v10.4M6 12h12"/>',
  sliders: '<path d="M4 8h3M11 8h9M4 16h9M17 16h3"/><circle cx="9" cy="8" r="2"/><circle cx="15" cy="16" r="2"/>',
  brake: '<circle cx="12" cy="12" r="8.5"/><circle cx="12" cy="12" r="4.2"/><path d="M12 3.5v2.5M12 18v2.5M3.5 12H6M18 12h2.5"/>',
  fan: '<circle cx="12" cy="12" r="1.8"/><path d="M12 10.2C12 6 14 3.5 17 4.5c2 1-.5 4.5-5 5.7M13.8 12c4.2 0 6.7 2 5.7 5-1 2-4.5-.5-5.7-5M12 13.8c0 4.2-2 6.7-5 5.7-2-1 .5-4.5 5-5.7M10.2 12C6 12 3.5 10 4.5 7c1-2 4.5.5 5.7 5"/>',
  shield: '<path d="M12 3l7.5 3v5.5c0 4.7-3.2 8.2-7.5 9.5-4.3-1.3-7.5-4.8-7.5-9.5V6z"/>',
  wrench: '<path d="M14.5 6.5a4 4 0 0 0-5 5L4 17l3 3 5.5-5.5a4 4 0 0 0 5-5l-2.5 2.5-2.5-.5-.5-2.5z"/>',
  box: '<path d="M3.5 7.5L12 3l8.5 4.5v9L12 21l-8.5-4.5zM3.5 7.5L12 12l8.5-4.5M12 12v9"/>',
  bolt: '<path d="M13 2.5L5 13.5h6l-1 8 8-11h-6z"/>',
};

const svgIcon = name => `<svg class="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round">${ICON_PATHS[name]}</svg>`;
