import type { Residue } from "./types";

/** AlphaFold pLDDT palette (stored in PDB B-factors). */
export function plddtColor(b: number): string {
  if (b >= 90) return "#0053D6";
  if (b >= 70) return "#65CBF3";
  if (b >= 50) return "#FFDB13";
  return "#FF7D45";
}

export const PLDDT_STOPS = [
  { min: 90, color: "#0053D6", label: "≥90 very high", short: "≥90" },
  { min: 70, color: "#65CBF3", label: "70–90 high", short: "70–90" },
  { min: 50, color: "#FFDB13", label: "50–70 low", short: "50–70" },
  { min: 0, color: "#FF7D45", label: "<50 very low", short: "<50" },
] as const;

export function conservationColor(r: Residue): string {
  const partners = Object.values(r.partners).filter(Boolean);
  const idCount = partners.filter((p) => p?.identical).length;
  if (partners.length >= 2 && idCount === 2) return "#15803d";
  if (idCount >= 1) return "#4d7c0f";
  const simCount = partners.filter((p) => p?.similar).length;
  if (simCount > 0) return "#ca8a04";
  if (partners.length === 0) return "#64748b";
  return "#c2410c";
}

export const CONSERVATION_STOPS = [
  { color: "#15803d", label: "identical in both homologs" },
  { color: "#4d7c0f", label: "identical in one homolog" },
  { color: "#ca8a04", label: "BLOSUM62-similar, not identical" },
  { color: "#c2410c", label: "dissimilar substitution" },
  { color: "#64748b", label: "no aligned homolog residue" },
] as const;

export const PROTEIN_COLORS = {
  ebv: "#C9A227",
  kshv: "#C0392B",
  // Violet, not the pLDDT blues (#0053D6 / #65CBF3) and not pink next to KSHV red.
  hsv: "#C084FC",
} as const;

/** Map a BLOSUM62 score onto red (negative) → grey (0) → green (positive). */
export function blosumColor(score: number): string {
  const t = (Math.max(-4, Math.min(4, score)) + 4) / 8;
  const red: [number, number, number] = [185, 28, 28];
  const mid: [number, number, number] = [168, 162, 158];
  const green: [number, number, number] = [21, 128, 61];
  const from = t < 0.5 ? red : mid;
  const to = t < 0.5 ? mid : green;
  const u = t < 0.5 ? t * 2 : (t - 0.5) * 2;
  const rgb = from.map((c, i) => Math.round(c + (to[i] - c) * u));
  return `rgb(${rgb[0]}, ${rgb[1]}, ${rgb[2]})`;
}

export function contrastInk(hex: string): string {
  const h = hex.replace("#", "");
  const n =
    h.length === 3
      ? h.split("").map((c) => c + c).join("")
      : h;
  const r = parseInt(n.slice(0, 2), 16);
  const g = parseInt(n.slice(2, 4), 16);
  const b = parseInt(n.slice(4, 6), 16);
  const luma = (0.2126 * r + 0.7152 * g + 0.0722 * b) / 255;
  return luma > 0.62 ? "#1c1917" : "#fafaf9";
}
