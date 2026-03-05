// cosmic_taco.js — adds a tiny “space taco” pack (elements + a tool)
//
// How to install (Neal.fun / Sandboxels):
// Open Mods → paste a URL to this file (raw), press Enter → refresh.
// (Or if you put it in the official mods repo, you can type the filename.)
// See the Mod Manager instructions on the mod list page. :contentReference[oaicite:1]{index=1}

(function () {
  // --- New elements ---

  // Space Dust: lightweight powder, slightly “sparkly” (just a color here)
  elements.space_dust = {
    color: ["#cfd8ff", "#aebcff", "#e8ecff"],
    behavior: behaviors.POWDER,
    category: "space",
    state: "solid",
    density: 250,
  };

  // Cosmic Taco: sturdy powder (falls like grains), can burn, melts when very hot
  elements.cosmic_taco = {
    color: ["#f3d27a", "#c97b2f", "#5ab05a"], // shell, meat, lettuce vibes
    behavior: behaviors.STURDYPOWDER,
    category: "food",
    state: "solid",
    density: 900,
    burn: 10,
    burnTime: 120,
    burnInto: "ash",
    tempHigh: 250,
    stateHigh: "molten_taco",
  };

  // Molten Taco: thick liquid that cools back into taco crumbs
  elements.molten_taco = {
    color: ["#e29a4b", "#c46c2e"],
    behavior: behaviors.LIQUID,
    category: "food",
    state: "liquid",
    density: 1050,
    viscosity: 80000,
    tempLow: 90,
    stateLow: "cosmic_taco",
  };

  // Taco Gas: silly gas made if tacos meet fire/super heat or a reaction below
  elements.taco_gas = {
    color: ["#ffe9a8", "#ffd27a"],
    behavior: behaviors.GAS,
    category: "gases",
    state: "gas",
    density: 0.5,
    tempLow: 30,
    stateLow: "cosmic_taco", // condense back into taco bits (fun loop)
  };

  // --- Reactions ---

  // Ensure reactions objects exist
  if (!elements.cosmic_taco.reactions) elements.cosmic_taco.reactions = {};
  if (!elements.space_dust.reactions) elements.space_dust.reactions = {};

  // Taco + Space Dust → “stardust taco” (we just recolor by swapping element)
  elements.stardust_taco = {
    color: ["#fff3b0", "#c9d6ff", "#9be7ff"],
    behavior: behaviors.STURDYPOWDER,
    category: "food",
    state: "solid",
    density: 920,
    burn: 8,
    burnTime: 140,
    burnInto: "ash",
    tempHigh: 260,
    stateHigh: "molten_taco",
  };

  // When Cosmic Taco touches Space Dust, sometimes becomes Stardust Taco
  elements.cosmic_taco.reactions.space_dust = {
    elem1: "stardust_taco",
    elem2: "space_dust",
    chance: 0.25,
  };

  // Space Dust touching Fire can create Taco Gas sometimes (because why not)
  // (This is “goofy science,” not realism.)
  elements.space_dust.reactions.fire = {
    elem1: "taco_gas",
    elem2: "fire",
    chance: 0.08,
  };

  // --- Tool element (click-to-transform) ---
  // A tool that turns clicked pixels into cosmic_taco (except walls/void etc.)
  elements.taco_beam = {
    color: "#ff4d4d",
    category: "tools",
    tool: function (pixel) {
      // Don’t override special border/void-ish stuff (basic safety)
      const banned = new Set(["wall", "void", "border", "cloner", "ecloner"]);
      if (!banned.has(pixel.element)) pixel.element = "cosmic_taco";
    },
  };
})();