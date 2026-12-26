import { GlassRipple } from "glass-ripple";
// Troque o svgPath pelo traçado da logo (um path só) ou passe { svg: "<svg…>" }.
const r = new GlassRipple({
  canvas: document.getElementById("c"),
  icon: { svgPath: "M12 2L22 12L12 22L2 12Z", color: "#EEA534", viewBox: 24, scale: 0.55, position: { x: 0.5, y: 0.5 } },
  background: "#050505", pixelRatio: 1,
  effects: { retroScreen: false }, // tire esta linha para o visual de TV antiga
});
await r.ready;
