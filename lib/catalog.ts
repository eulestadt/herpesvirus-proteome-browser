import type { Catalog, CatalogGene, VirusId } from "./types";

export const VIRUS_LABEL: Record<VirusId, string> = {
  ebv: "EBV",
  kshv: "KSHV",
  hsv: "HSV-1",
};

/** Short software cite from CITATION.cff. GitHub repository URL only. */
export const SOFTWARE_CITE =
  "Wang, Phoenix (2026). Herpesvirus proteome structure browser. https://github.com/eulestadt/herpesvirus-proteome-browser. CC BY 4.0.";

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

/** Split catalog geneNames / aliases on whitespace, slash, and semicolon. */
export function splitGeneNameTokens(value: string): string[] {
  return value
    .split(/[\s/;]+/)
    .map((token) => token.trim())
    .filter(Boolean);
}

function aliasTokens(raw: Record<string, unknown>): string[] | undefined {
  if (Array.isArray(raw.aliases)) {
    const tokens = raw.aliases.flatMap((alias) => splitGeneNameTokens(String(alias)));
    return tokens.length > 0 ? tokens : undefined;
  }
  if (typeof raw.geneNames === "string") {
    const tokens = splitGeneNameTokens(raw.geneNames);
    return tokens.length > 0 ? tokens : undefined;
  }
  return undefined;
}

function geneLookupKeys(gene: CatalogGene): string[] {
  const keys = [gene.id, gene.gene, gene.uniprot, ...(gene.aliases ?? [])].filter(Boolean);
  const nameTokens = [
    ...(gene.aliases ?? []),
    ...splitGeneNameTokens(gene.proteinName),
  ];
  if (nameTokens.includes("LANA1")) keys.push("LANA");
  if (splitGeneNameTokens(gene.proteinName).includes("VP16")) keys.push("VP16");
  const icp27Tokens = [
    ...splitGeneNameTokens(gene.proteinName),
    ...splitGeneNameTokens(gene.homologSource ?? ""),
  ];
  if (icp27Tokens.includes("ICP27")) keys.push("ICP27");
  return keys;
}

function pickMatch(matches: CatalogGene[], priority: VirusId): CatalogGene | null {
  if (matches.length === 0) return null;
  return matches.find((gene) => gene.virus === priority) ?? matches[0];
}

export function parseExplicitPriority(value: string | null | undefined): VirusId | null {
  if (value === "kshv" || value === "hsv" || value === "ebv") return value;
  return null;
}

/** Catalog row for the protein whose numbering and function text are shown. */
export function priorityCatalogGene(
  catalog: Catalog,
  gene: CatalogGene,
  priority: VirusId,
): CatalogGene {
  if (gene.virus === priority) return gene;
  const homologId = homologChip(catalog, gene, priority);
  if (!homologId) return gene;
  return (
    catalog.genes.find((row) => row.virus === priority && row.id === homologId) ?? gene
  );
}

export function trioFunctionText(trio: unknown): string {
  const obj = (trio ?? {}) as Record<string, unknown>;
  const chunks: string[] = [];
  const take = (rows: unknown) => {
    if (!Array.isArray(rows)) return;
    for (const row of rows) {
      if (!row || typeof row !== "object") continue;
      const rec = row as { function?: unknown; homologNote?: unknown };
      if (typeof rec.function === "string" && rec.function) chunks.push(rec.function);
      if (typeof rec.homologNote === "string" && rec.homologNote) chunks.push(rec.homologNote);
    }
  };
  take(obj.segments);
  const byPriority = obj.segmentsByPriority;
  if (byPriority && typeof byPriority === "object") {
    for (const rows of Object.values(byPriority as Record<string, unknown>)) take(rows);
  }
  return chunks.join("\n");
}

/** Compact picker index: trioId → cited function and homolog-note text. */
export function normalizeFunctionSearchIndex(raw: unknown): Record<string, string> {
  if (!raw || typeof raw !== "object" || Array.isArray(raw)) {
    throw new Error("function-search.json must be an object of trio search text");
  }
  const index: Record<string, string> = {};
  for (const [trioId, text] of Object.entries(raw as Record<string, unknown>)) {
    if (typeof text === "string" && text) index[trioId] = text;
  }
  return index;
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
    aliases: aliasTokens(raw),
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
  const exactId = pickMatch(
    catalog.genes.filter((g) => g.id === needle),
    priority,
  );
  if (exactId) return exactId;
  const exactKey = pickMatch(
    catalog.genes.filter((g) => geneLookupKeys(g).some((key) => key === needle)),
    priority,
  );
  if (exactKey) return exactKey;
  const upper = needle.toUpperCase();
  return pickMatch(
    catalog.genes.filter((g) =>
      geneLookupKeys(g).some((key) => key.toUpperCase() === upper),
    ),
    priority,
  );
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
  functionTextByTrio?: Record<string, string>,
): CatalogGene[] {
  const q = query.trim().toLowerCase();
  const pool = q ? catalog.genes : genesForPriority(catalog, priority);
  if (!q) return pool;
  return pool.filter((g) => {
    const haystack = (g.search ?? `${g.id} ${g.gene} ${g.proteinName} ${g.uniprot}`).toLowerCase();
    if (haystack.includes(q)) return true;
    const functionText = functionTextByTrio?.[g.trioId];
    return Boolean(functionText && functionText.toLowerCase().includes(q));
  });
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
