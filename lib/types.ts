export type VirusId = "ebv" | "kshv" | "hsv";

export type ColorMode = "plddt" | "section" | "conservation";

export type PartnerResidue = {
  i: number;
  aa: string;
  plddt: number;
  identical: boolean;
  similar: boolean;
  score: number;
};

export type Residue = {
  i: number;
  aa: string;
  plddt: number;
  segment: string;
  partners: Partial<Record<VirusId, PartnerResidue | null>>;
};

export type RadicalSub = {
  priority: number;
  priorityAa: string;
  partner: number;
  partnerAa: string;
  score: number;
  reason: string;
  functional?: boolean;
};

export type HomologyStats = {
  identity: number | null;
  similarity: number | null;
  n: number;
  inserts: number;
  radical: RadicalSub[];
};

export type Segment = {
  id: string;
  title: string;
  group: string;
  color: string;
  range: [number, number];
  ranges: Partial<Record<VirusId, [number, number] | null>>;
  function: string;
  homologNote: string;
  confidence?: string;
  partnerResidues: Partial<Record<VirusId, number[]>>;
  homology: Partial<Record<VirusId, HomologyStats>>;
};

export type ProteinMeta = {
  id: VirusId;
  name: string;
  gene: string;
  uniprot: string;
  length: number;
  color: string;
  pdb: string;
  strain?: string;
};

export type LigandMeta = {
  name: string;
  resn: string;
  pdb: string;
  source: string;
  n: number;
  rmsd: number;
  note: string;
  label?: string;
};

export type FitInfo = {
  core: [number, number];
  note: string;
  priority?: VirusId;
  partners: Partial<Record<VirusId, { n: number; rmsd: number | null }>>;
};

export type ViewerData = {
  trioId: string;
  priority: VirusId;
  proteins: Partial<Record<VirusId, ProteinMeta>>;
  present: VirusId[];
  fit: FitInfo | null;
  ligands?: Record<string, LigandMeta>;
  sequences: Partial<Record<VirusId, string>>;
  msa: Partial<Record<VirusId, string>>;
  segments: Segment[];
  residues: Residue[];
  sources: string;
  hasCore: boolean;
  coreGroup: string;
  annotation: string;
  groups: { id: string; label: string }[];
  overlayNote?: string | null;
};

export type VisibleProteins = Record<VirusId, boolean>;

export type CatalogGene = {
  id: string;
  virus: VirusId;
  gene: string;
  aliases?: string[];
  proteinName: string;
  uniprot: string;
  length: number;
  strain: string;
  group: string;
  homologs: Partial<Record<VirusId, string>>;
  homologSource?: string | null;
  ligands: string[];
  hasCore: boolean;
  annotation: string;
  locked?: boolean;
  built?: boolean;
  trioId: string;
  functionHint?: string;
  search?: string;
};

export type Catalog = {
  groups: { id: string; label: string }[];
  genes: CatalogGene[];
};

export type TrioFile = {
  trioId: string;
  locked?: boolean;
  defaultPriority: VirusId;
  priority?: VirusId;
  annotation: string;
  hasCore: boolean;
  coreGroup: string;
  genes: Partial<Record<VirusId, ProteinMeta | null>>;
  proteins?: Partial<Record<VirusId, ProteinMeta | null>>;
  fit: {
    core: [number, number];
    note: string;
    priority?: VirusId;
    kshv?: { n: number; rmsd: number | null };
    hsv?: { n: number; rmsd: number | null };
    ebv?: { n: number; rmsd: number | null };
  } | null;
  ligands?: Record<string, LigandMeta> | Partial<Record<string, LigandMeta>>;
  ligand?: LigandMeta;
  sequences: Partial<Record<VirusId, string>>;
  msa: Partial<Record<VirusId, string>>;
  segments: Array<Record<string, unknown>>;
  /** Optional per-priority section tables. Used when a homolog has its own published cuts. */
  segmentsByPriority?: Partial<Record<VirusId, Array<Record<string, unknown>>>>;
  residues: Array<Record<string, unknown>>;
  residuePriority: VirusId;
  sources: string;
  groups?: { id: string; label: string }[];
  overlayNote?: string | null;
};
