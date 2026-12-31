import { blosum, reasonFor, similar } from "./blosum";
import { PROTEIN_COLORS } from "./colors";
import type {
  FitInfo,
  HomologyStats,
  PartnerResidue,
  ProteinMeta,
  RadicalSub,
  Residue,
  Segment,
  TrioFile,
  ViewerData,
  VirusId,
} from "./types";

const VIRUSES: VirusId[] = ["ebv", "kshv", "hsv"];

function asRange(value: unknown): [number, number] | null {
  if (!Array.isArray(value) || value.length !== 2) return null;
  return [Number(value[0]), Number(value[1])];
}

function emptyStats(): HomologyStats {
  return { identity: null, similarity: null, n: 0, inserts: 0, radical: [] };
}

function statsFromResidues(
  residues: Residue[],
  segmentId: string,
  virus: VirusId,
): HomologyStats {
  let n = 0;
  let identical = 0;
  let similarCount = 0;
  let inserts = 0;
  const radical: RadicalSub[] = [];
  for (const residue of residues) {
    if (residue.segment !== segmentId) continue;
    const partner = residue.partners[virus];
    if (!partner) {
      inserts += 1;
      continue;
    }
    n += 1;
    if (partner.identical) identical += 1;
    if (partner.similar) similarCount += 1;
    if (partner.aa !== residue.aa) {
      radical.push({
        priority: residue.i,
        priorityAa: residue.aa,
        partner: partner.i,
        partnerAa: partner.aa,
        score: partner.score,
        reason: reasonFor(residue.aa, partner.aa),
      });
    }
  }
  return {
    identity: n > 0 ? (100 * identical) / n : null,
    similarity: n > 0 ? (100 * similarCount) / n : null,
    n,
    inserts,
    radical,
  };
}

function columnMaps(msa: Partial<Record<VirusId, string>>, virus: VirusId) {
  const seq = msa[virus] ?? "";
  const colOfRes: number[] = [];
  const resOfCol: Array<number | null> = [];
  let n = 0;
  for (let col = 0; col < seq.length; col++) {
    if (seq[col] === "-") {
      resOfCol.push(null);
    } else {
      n += 1;
      resOfCol.push(n);
      colOfRes[n] = col;
    }
  }
  return { colOfRes, resOfCol, length: n };
}

function partnerFromStored(
  stored: Record<string, unknown>,
  virus: VirusId,
): PartnerResidue | null {
  const raw = stored[virus] as PartnerResidue | null | undefined;
  if (!raw) return null;
  const aa = String(raw.aa ?? "");
  const priAa = String(stored.aa ?? "");
  return {
    i: Number(raw.i),
    aa,
    plddt: Number(raw.plddt ?? 0),
    identical: Boolean(raw.identical ?? (priAa === aa)),
    similar: Boolean(raw.similar ?? similar(priAa, aa)),
    score: typeof raw.score === "number" ? raw.score : blosum(priAa, aa),
  };
}

export function materialize(trio: TrioFile, priority: VirusId): ViewerData {
  const storedPriority = trio.residuePriority ?? trio.defaultPriority ?? "ebv";
  const proteins: Partial<Record<VirusId, ProteinMeta>> = {};
  const geneMap =
    trio.genes ??
    ((trio as TrioFile & { proteins?: TrioFile["genes"] }).proteins ?? {});
  for (const virus of VIRUSES) {
    const gene = geneMap[virus];
    if (gene && gene.gene) {
      proteins[virus] = { ...gene, color: gene.color || PROTEIN_COLORS[virus] };
    }
  }
  const present = VIRUSES.filter((v) => Boolean(proteins[v]?.pdb));
  const msa = { ...trio.msa };
  for (const virus of present) {
    if (!msa[virus] && trio.sequences[virus]) msa[virus] = trio.sequences[virus];
  }

  const rawSegments =
    trio.segmentsByPriority?.[priority] && trio.segmentsByPriority[priority]!.length > 0
      ? trio.segmentsByPriority[priority]!
      : trio.segments;
  const segments: Segment[] = rawSegments.map((raw) => {
    const ranges: Segment["ranges"] = {};
    const storedRanges = (raw.ranges as Segment["ranges"] | undefined) ?? {};
    for (const virus of VIRUSES) {
      ranges[virus] =
        asRange(storedRanges[virus]) ?? asRange(raw[virus]) ?? null;
    }
    const functionBy = raw.functionByPriority as Partial<Record<VirusId, string>> | undefined;
    const noteBy = raw.homologNoteByPriority as Partial<Record<VirusId, string>> | undefined;
    const storedFunction = String(raw.function ?? "");
    const storedNote = String(raw.homologNote ?? "");
    const swapped = priority !== storedPriority && !functionBy;
    const homology: Segment["homology"] = {};
    for (const virus of VIRUSES) {
      if (virus === priority) continue;
      homology[virus] = emptyStats();
    }
    const partnerResidues: Segment["partnerResidues"] = {};
    for (const virus of VIRUSES) {
      const key = `${virus}Residues`;
      partnerResidues[virus] = (raw[key] as number[]) ?? [];
    }
    const range = ranges[priority] ?? ranges[storedPriority] ?? [1, 1];
    return {
      id: String(raw.id),
      title: String(raw.title),
      group: String(raw.group),
      color: String(raw.color),
      range,
      ranges,
      function:
        functionBy?.[priority] ?? (swapped ? storedNote : storedFunction),
      homologNote:
        noteBy?.[priority] ?? (swapped ? storedFunction : storedNote),
      confidence: raw.confidence ? String(raw.confidence) : undefined,
      partnerResidues,
      homology,
    };
  });

  const storedResidues = trio.residues;
  let residues: Residue[];
  if (priority === storedPriority) {
    residues = storedResidues.map((raw) => {
      const partners: Residue["partners"] = {};
      for (const virus of VIRUSES) {
        if (virus === priority) continue;
        partners[virus] = partnerFromStored(raw, virus);
      }
      return {
        i: Number(raw.i),
        aa: String(raw.aa),
        plddt: Number(raw.plddt),
        segment: String(raw.segment),
        partners,
      };
    });
  } else {
    residues = reindex(trio, storedPriority, priority, segments);
  }

  uniquifySegmentIds(segments, residues);

  for (const seg of segments) {
    for (const virus of VIRUSES) {
      if (virus === priority) continue;
      const nums = residues
        .filter((r) => r.segment === seg.id)
        .map((r) => r.partners[virus]?.i)
        .filter((n): n is number => n != null);
      if (nums.length > 0) seg.partnerResidues[virus] = nums;
      // Full mismatch list for Residue Δ (do not keep a stored slice of 6/14).
      seg.homology[virus] = statsFromResidues(residues, seg.id, virus);
    }
  }

  let fit: FitInfo | null = null;
  if (trio.fit?.core) {
    const fitPriority = trio.fit.priority ?? storedPriority;
    const partners: FitInfo["partners"] = {};
    for (const virus of VIRUSES) {
      if (virus === fitPriority) continue;
      const row = trio.fit[virus];
      if (row && row.n > 0 && row.rmsd != null) partners[virus] = row;
    }
    let core = trio.fit.core;
    if (priority !== fitPriority) {
      const mapped = mapRange(msa, fitPriority, priority, trio.fit.core);
      if (mapped) core = mapped;
    }
    fit = { core, note: trio.fit.note, partners, priority: fitPriority };
  }

  const ligands: ViewerData["ligands"] = {};
  if (trio.ligands) {
    for (const [key, value] of Object.entries(trio.ligands)) {
      if (value) ligands[key] = value;
    }
  }
  if (trio.ligand && !ligands.thymidine) ligands.thymidine = trio.ligand;

  return {
    trioId: trio.trioId,
    priority,
    proteins,
    present,
    fit,
    ligands,
    sequences: trio.sequences,
    msa,
    segments,
    residues,
    sources: trio.sources,
    hasCore: Boolean(
      (trio.hasCore || Object.keys(fit?.partners ?? {}).length > 0) && fit,
    ),
    coreGroup:
      trio.coreGroup && trio.coreGroup !== "core"
        ? trio.coreGroup
        : segments.some((s) => s.group === "kinase")
          ? "kinase"
          : segments.some((s) => s.group === "predicted")
            ? "predicted"
            : trio.coreGroup || "core",
    annotation: trio.annotation,
    groups:
      trio.groups && trio.groups.length > 0
        ? trio.groups
        : [...new Set(segments.map((s) => s.group))].map((id) => ({
            id,
            label:
              id === "predicted"
                ? "Predicted core"
                : id === "uniprot"
                  ? "UniProt features"
                  : id,
          })),
    overlayNote: trio.overlayNote ?? trio.sources,
  };
}

function uniquifySegmentIds(segments: Segment[], residues: Residue[]) {
  const used = new Set<string>();
  for (const seg of segments) {
    let id = seg.id;
    let n = 2;
    while (used.has(id)) {
      id = `${seg.id}-${n}`;
      n += 1;
    }
    if (id !== seg.id) {
      const previous = seg.id;
      seg.id = id;
      for (const residue of residues) {
        if (
          residue.segment === previous &&
          residue.i >= seg.range[0] &&
          residue.i <= seg.range[1]
        ) {
          residue.segment = id;
        }
      }
    }
    used.add(id);
  }
}

function mapRange(
  msa: Partial<Record<VirusId, string>>,
  from: VirusId,
  to: VirusId,
  range: [number, number],
): [number, number] | null {
  if (!msa[from] || !msa[to]) return null;
  const a = columnMaps(msa, from);
  const b = columnMaps(msa, to);
  const nums: number[] = [];
  for (let res = range[0]; res <= range[1]; res++) {
    const col = a.colOfRes[res];
    if (col == null) continue;
    const other = b.resOfCol[col];
    if (other != null) nums.push(other);
  }
  if (nums.length === 0) return null;
  return [Math.min(...nums), Math.max(...nums)];
}

function reindex(
  trio: TrioFile,
  storedPriority: VirusId,
  priority: VirusId,
  segments: Segment[],
): Residue[] {
  const msa = trio.msa;
  if (!msa[priority] || !msa[storedPriority]) {
    return [];
  }
  const storedMaps = columnMaps(msa, storedPriority);
  const priMaps = columnMaps(msa, priority);
  const storedByRes = new Map<number, Record<string, unknown>>();
  for (const raw of trio.residues) storedByRes.set(Number(raw.i), raw);

  const seq = trio.sequences[priority] ?? "";
  const residues: Residue[] = [];
  for (let i = 1; i <= seq.length; i++) {
    const col = priMaps.colOfRes[i];
    const storedRes = col != null ? storedMaps.resOfCol[col] : null;
    const stored = storedRes != null ? storedByRes.get(storedRes) : undefined;
    let plddt = 0;
    if (stored) {
      if (storedPriority === priority) plddt = Number(stored.plddt);
      else {
        const partner = stored[priority] as PartnerResidue | null;
        plddt = partner?.plddt ?? 0;
      }
    }
    const partners: Residue["partners"] = {};
    for (const virus of VIRUSES) {
      if (virus === priority) continue;
      if (!msa[virus] || col == null) {
        partners[virus] = null;
        continue;
      }
      const otherMaps = columnMaps(msa, virus);
      const otherRes = otherMaps.resOfCol[col];
      if (otherRes == null) {
        partners[virus] = null;
        continue;
      }
      const aa = (trio.sequences[virus] ?? "")[otherRes - 1] ?? "X";
      let otherPlddt = 0;
      if (stored) {
        if (virus === storedPriority) otherPlddt = Number(stored.plddt);
        else otherPlddt = ((stored[virus] as PartnerResidue | null)?.plddt ?? 0);
      }
      const priAa = seq[i - 1] ?? "X";
      partners[virus] = {
        i: otherRes,
        aa,
        plddt: otherPlddt,
        identical: priAa === aa,
        similar: similar(priAa, aa),
        score: blosum(priAa, aa),
      };
    }
    const segment =
      segments.find((s) => i >= s.range[0] && i <= s.range[1] && s.range[1] - s.range[0] === Math.min(
        ...segments
          .filter((x) => i >= x.range[0] && i <= x.range[1])
          .map((x) => x.range[1] - x.range[0]),
      ))?.id ??
      segments.find((s) => i >= s.range[0] && i <= s.range[1])?.id ??
      segments[0]?.id ??
      "s0";
    residues.push({
      i,
      aa: seq[i - 1] ?? "X",
      plddt,
      segment,
      partners,
    });
  }
  return residues;
}

export function alignedHomologLetter(
  data: ViewerData,
  virus: VirusId,
  priorityResi: number,
): string {
  const msaP = data.msa[data.priority];
  const msaH = data.msa[virus];
  if (!msaP || !msaH) return "·";
  const maps = columnMaps({ [data.priority]: msaP }, data.priority);
  const col = maps.colOfRes[priorityResi];
  if (col == null) return "·";
  const ch = msaH[col];
  return !ch || ch === "-" ? "·" : ch;
}

export function priorityResiFromHomolog(
  data: ViewerData,
  virus: VirusId,
  homologResi: number,
): number | null {
  const msaP = data.msa[data.priority];
  const msaH = data.msa[virus];
  if (!msaP || !msaH) return null;
  const hMaps = columnMaps({ [virus]: msaH }, virus);
  const pMaps = columnMaps({ [data.priority]: msaP }, data.priority);
  const col = hMaps.colOfRes[homologResi];
  if (col == null) return null;
  return pMaps.resOfCol[col];
}
