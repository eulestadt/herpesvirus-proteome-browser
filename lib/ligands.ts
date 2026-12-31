import type { LigandMeta } from "./types";

export function ligandCite(lig: LigandMeta): string {
  const fit = `Cα RMSD ${lig.rmsd} Å, n=${lig.n}`;
  if (lig.source === "1KIM") return `Champness/Sanderson, 2.14 Å · ${fit}`;
  if (lig.source === "1VTK") return `Wild/Schulz, 2.75 Å · ${fit}`;
  if (lig.source === "2BSY") return `Tarbouriech et al. 2005, 1.50 Å · ${fit}`;
  if (lig.source === "9BYP") return `Tolun, Nicholls & Brewster 2025, 2.20 Å · ${fit}`;
  if (lig.source === "1O6E") return `Buisson et al. 2002, 2.30 Å · ${fit}`;
  return `${lig.source} · ${fit}`;
}
