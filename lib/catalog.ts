import type { Catalog, CatalogGene, VirusId } from "./types";

export const VIRUS_LABEL: Record<VirusId, string> = {
  ebv: "EBV",
  kshv: "KSHV",
  hsv: "HSV-1",
};

const DEFAULT_GROUPS: Catalog["groups"] = [
  { id: "latency", label: "Latency" },
  { id: "immune", label: "Immune modulation" },
  { id: "immediate-early", label: "Immediate-early / RTA-like" },
  { id: "ie", label: "Immediate-early / RTA-like" },
  { id: "nucleotide", label: "Nucleotide metabolism" },
  { id: "replication", label: "Replication enzymes" },
  { id: "capsid", label: "Capsid / portal / terminase" },
  { id: "tegument", label: "Tegument" },
  { id: "glycoprotein", label: "Envelope glycoproteins" },
  { id: "envelope", label: "Envelope glycoproteins" },
  { id: "other", label: "Other / uncharacterized" },
];

function asVirus(value: unknown): VirusId | null {
  if (value === "ebv" || value === "kshv" || value === "hsv") return value;
  return null;
}

function resolveTrioId(gene: Partial<CatalogGene> & { id: string; virus: VirusId }): string {
  if (gene.trioId) return gene.trioId;
  if (gene.homologs?.ebv) return gene.homologs.ebv;
  return gene.id;
}

function normalizeGene(raw: Record<string, unknown>): CatalogGene | null {
  const virus = asVirus(raw.virus);
  const id = typeof raw.id === "string" ? raw.id : typeof raw.gene === "string" ? raw.gene : null;
  if (!virus || !id) return null;
  const homologsRaw = (raw.homologs ?? {}) as Record<string, unknown>;
  const homologs: CatalogGene["homologs"] = {};
  for (const key of ["ebv", "kshv", "hsv"] as VirusId[]) {
    const value = homologsRaw[key];
    if (typeof value === "string" && value) homologs[key] = value;
  }
  const gene: CatalogGene = {
    id,
    virus,
    gene: typeof raw.gene === "string" ? raw.gene : id,
    aliases: Array.isArray(raw.aliases)
      ? raw.aliases.map(String)
      : typeof raw.geneNames === "string"
        ? raw.geneNames.split(/\s+/).filter(Boolean)
        : undefined,
    proteinName: typeof raw.proteinName === "string" ? raw.proteinName : id,
    uniprot: typeof raw.uniprot === "string" ? raw.uniprot : "",
    length: Number(raw.length ?? 0),
    strain: typeof raw.strain === "string" ? raw.strain : "",
    group: typeof raw.group === "string" ? raw.group : "other",
    homologs,
    homologSource: typeof raw.homologSource === "string" ? raw.homologSource : null,
    ligands: Array.isArray(raw.ligands) ? raw.ligands.map(String) : [],
    hasCore: Boolean(raw.hasCore),
    annotation: typeof raw.annotation === "string" ? raw.annotation : "uniprot",
    locked: Boolean(raw.locked),
    built: Boolean(raw.built),
    trioId: "",
    functionHint: typeof raw.functionHint === "string" ? raw.functionHint : undefined,
    search: typeof raw.search === "string" ? raw.search : undefined,
  };
  gene.trioId = resolveTrioId({
    ...gene,
    trioId: typeof raw.trioId === "string" ? raw.trioId : undefined,
  });
  if (!gene.search) {
    gene.search = [
      gene.id,
      gene.gene,
      gene.proteinName,
      gene.uniprot,
      gene.functionHint,
      ...(gene.aliases ?? []),
      ...Object.values(gene.homologs),
    ]
      .filter(Boolean)
      .join(" ");
  }
  return gene;
}

export function normalizeCatalog(raw: unknown): Catalog {
  const obj = (raw ?? {}) as Record<string, unknown>;
  const genesRaw = (obj.genes ?? obj.proteins) as unknown;
  if (!Array.isArray(genesRaw)) {
    throw new Error("catalog.json is missing a genes array");
  }
  const genes = genesRaw
    .map((row) => (row && typeof row === "object" ? normalizeGene(row as Record<string, unknown>) : null))
    .filter((row): row is CatalogGene => row != null);
  if (genes.length === 0) {
    throw new Error("catalog.json has no genes");
  }
  const known = new Map(DEFAULT_GROUPS.map((group) => [group.id, group]));
  const groups =
    Array.isArray(obj.groups) && obj.groups.length > 0
      ? (obj.groups as Catalog["groups"])
      : [...new Set(genes.map((gene) => gene.group))].map(
          (id) => known.get(id) ?? { id, label: id },
        );
  return { groups: groups.length > 0 ? groups : DEFAULT_GROUPS, genes };
}

export function findGene(
  catalog: Catalog,
  gene: string | null | undefined,
  priority: VirusId,
): CatalogGene | null {
  if (!gene) {
    return (
      catalog.genes.find((g) => g.virus === "ebv" && g.id === "BXLF1") ??
      catalog.genes.find((g) => g.virus === priority) ??
      catalog.genes[0] ??
      null
    );
  }
  const needle = gene.trim();
  const upper = needle.toUpperCase();
  const matches = catalog.genes.filter((g) => {
    const keys = [g.id, g.gene, g.uniprot, ...(g.aliases ?? [])];
    return keys.some((k) => k.toUpperCase() === upper);
  });
  if (matches.length === 0) return null;
  return matches.find((g) => g.virus === priority) ?? matches[0];
}

export function genesForPriority(catalog: Catalog, priority: VirusId): CatalogGene[] {
  const own = catalog.genes.filter((g) => g.virus === priority);
  if (own.length > 0) return own;
  if (priority === "hsv") {
    return catalog.genes.filter((g) => Boolean(g.homologs.hsv) || g.virus === "hsv");
  }
  return catalog.genes.filter((g) => g.virus === "ebv" || g.virus === "kshv");
}

/** Empty query: genes of the priority virus. Non-empty query: whole catalog. */
export function searchGenes(
  catalog: Catalog,
  query: string,
  priority: VirusId,
): CatalogGene[] {
  const q = query.trim().toLowerCase();
  const pool = q ? catalog.genes : genesForPriority(catalog, priority);
  if (!q) return pool;
  return pool.filter((g) =>
    (g.search ?? `${g.id} ${g.gene} ${g.proteinName} ${g.uniprot}`).toLowerCase().includes(q),
  );
}

export function homologChip(
  catalog: Catalog,
  gene: CatalogGene,
  virus: VirusId,
): string | null {
  if (gene.virus === virus) return gene.id;
  const id = gene.homologs[virus];
  if (id) return id;
  const reverse = catalog.genes.find(
    (g) => g.virus === virus && g.homologs[gene.virus] === gene.id,
  );
  return reverse?.id ?? null;
}
