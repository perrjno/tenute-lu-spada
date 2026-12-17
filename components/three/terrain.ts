// Funzione di altezza condivisa: terreno, filari, alberi e strada la seguono tutti.
export const LAKE = { x: -34, z: -10, r: 19 };

export function height(x: number, z: number) {
  let h =
    1.3 * Math.sin(x * 0.035) * Math.cos(z * 0.042) +
    0.55 * Math.sin(x * 0.11 + z * 0.07) +
    0.35 * Math.cos(z * 0.13 - x * 0.05);
  // Conca del lago
  const d = Math.hypot(x - LAKE.x, z - LAKE.z);
  if (d < LAKE.r + 10) {
    const t = Math.max(0, 1 - d / (LAKE.r + 10));
    h -= 3.2 * t * t;
  }
  // La costa scende verso il mare a nord
  if (z < -55) h -= (Math.min(-z, 95) - 55) * 0.09;
  return h;
}

// Appezzamenti di vigna: [x, z, larghezza, profondità, tipo]
export type Plot = { x: number; z: number; w: number; d: number; kind: "alberello" | "spalliera" };
export const plots: Plot[] = [
  { x: 14, z: 14, w: 16, d: 14, kind: "alberello" },
  { x: -6, z: 16, w: 24, d: 16, kind: "spalliera" },
  { x: -10, z: 40, w: 30, d: 16, kind: "spalliera" },
  { x: 16, z: 38, w: 18, d: 18, kind: "spalliera" },
  { x: 40, z: 16, w: 16, d: 28, kind: "spalliera" },
  { x: -14, z: -30, w: 22, d: 14, kind: "spalliera" },
  { x: 14, z: -26, w: 20, d: 16, kind: "spalliera" },
  { x: 42, z: -30, w: 18, d: 20, kind: "spalliera" },
];

export function inPlot(x: number, z: number) {
  return plots.some((p) => Math.abs(x - p.x) < p.w / 2 + 1 && Math.abs(z - p.z) < p.d / 2 + 1);
}

export const APPIA_X = 27;
