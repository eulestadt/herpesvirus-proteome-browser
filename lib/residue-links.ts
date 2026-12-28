import {
  findCitationMentions,
  type Citation,
} from "@/lib/citations";
import type { Segment, ViewerData, VirusId } from "@/lib/types";

const THREE_TO_ONE: Record<string, string> = {
  ALA: "A",
  ARG: "R",
  ASN: "N",
  ASP: "D",
  CYS: "C",
  GLN: "Q",
  GLU: "E",
  GLY: "G",
  HIS: "H",
  ILE: "I",
  LEU: "L",
  LYS: "K",
  MET: "M",
  PHE: "F",
  PRO: "P",
  SER: "S",
  THR: "T",
  TRP: "W",
  TYR: "Y",
  VAL: "V",
};

const THREE = Object.keys(THREE_TO_ONE).join("|");
const ONE = "ARNDCQEGHILKMFPSTWYV";

export type ResidueMention = {
  start: number;
  end: number;
  aa: string;
  n: number;
};

export type LinkedPart = {
  text: string;
  ebv: number | null;
};

export type { VirusId };

export type CopyPart =
  | { kind: "text"; text: string }
  | { kind: "residue"; text: string; ebv: number }
  | { kind: "cite"; text: string; cite: Citation };

type Hit = { priority: number; where: VirusId };

function indexByAaNumber(data: ViewerData) {
  const maps: Record<VirusId, Map<string, number>> = {
    ebv: new Map(),
    kshv: new Map(),
    hsv: new Map(),
  };
  for (const r of data.residues) {
    maps[data.priority].set(`${r.aa}${r.i}`, r.i);
    for (const virus of ["ebv", "kshv", "hsv"] as VirusId[]) {
      const partner = r.partners[virus];
      if (partner) maps[virus].set(`${partner.aa}${partner.i}`, r.i);
    }
  }
  return maps;
}

function inRange(n: number, range: [number, number] | null | undefined) {
  return Boolean(range) && n >= range![0] && n <= range![1];
}

export function resolveResidue(
  aa: string,
  n: number,
  data: ViewerData,
  segment: Segment | null,
): number | null {
  const idx = indexByAaNumber(data);
  const key = `${aa}${n}`;
  const hits: Hit[] = [];
  for (const virus of ["ebv", "kshv", "hsv"] as VirusId[]) {
    if (idx[virus].has(key)) hits.push({ priority: idx[virus].get(key)!, where: virus });
  }
  if (hits.length === 0) return null;
  if (hits.length === 1) return hits[0].priority;
  if (segment) {
    const inSeg = hits.filter((h) => inRange(n, segment.ranges[h.where] ?? (h.where === data.priority ? segment.range : null)));
    if (inSeg.length === 1) return inSeg[0].priority;
    if (inSeg.length > 1) {
      return inSeg.find((h) => h.where === data.priority)?.priority ?? inSeg[0].priority;
    }
  }
  return hits.find((h) => h.where === data.priority)?.priority ?? hits[0].priority;
}

export function findResidueMentions(text: string): ResidueMention[] {
  const mentions: ResidueMention[] = [];
  const used = new Array<boolean>(text.length).fill(false);

  function take(start: number, end: number, aa: string, n: number) {
    if (n < 1 || end <= start) return;
    for (let i = start; i < end; i++) {
      if (used[i]) return;
    }
    for (let i = start; i < end; i++) used[i] = true;
    mentions.push({ start, end, aa, n });
  }

  const threeRe = new RegExp(
    `\\b(${THREE})\\s*-?\\s*(\\d{1,3})((?:\\s*/\\s*(?:${THREE})?\\s*-?\\s*\\d{1,3})*)`,
    "gi",
  );
  let m: RegExpExecArray | null;
  while ((m = threeRe.exec(text))) {
    const aa = THREE_TO_ONE[m[1].toUpperCase()];
    if (!aa) continue;
    const numRe = /\d{1,3}/g;
    let nm: RegExpExecArray | null;
    let first = true;
    while ((nm = numRe.exec(m[0]))) {
      const n = Number(nm[0]);
      const abs = m.index + nm.index;
      if (first) {
        take(m.index, abs + nm[0].length, aa, n);
        first = false;
      } else {
        take(abs, abs + nm[0].length, aa, n);
      }
    }
  }

  const oneRe = new RegExp(
    `\\b([${ONE}])(\\d{1,3})((?:\\s*/\\s*[${ONE}]?\\d{1,3})*)`,
    "g",
  );
  while ((m = oneRe.exec(text))) {
    const tokenRe = new RegExp(`([${ONE}])?(\\d{1,3})`, "g");
    let tm: RegExpExecArray | null;
    let fallback = m[1];
    while ((tm = tokenRe.exec(m[0]))) {
      const aa = tm[1] ?? fallback;
      fallback = aa;
      const n = Number(tm[2]);
      const abs = m.index + tm.index;
      take(abs, abs + tm[0].length, aa, n);
    }
  }

  return mentions.sort((a, b) => a.start - b.start);
}

export function linkResidueText(
  text: string,
  data: ViewerData,
  segment: Segment | null,
): LinkedPart[] {
  const mentions = findResidueMentions(text);
  const parts: LinkedPart[] = [];
  let i = 0;
  for (const mention of mentions) {
    const ebv = resolveResidue(mention.aa, mention.n, data, segment);
    if (ebv == null) continue;
    if (mention.start > i) {
      parts.push({ text: text.slice(i, mention.start), ebv: null });
    }
    parts.push({ text: text.slice(mention.start, mention.end), ebv });
    i = mention.end;
  }
  if (i < text.length) parts.push({ text: text.slice(i), ebv: null });
  return parts;
}

export function annotateCopy(
  text: string,
  data?: ViewerData | null,
  segment?: Segment | null,
): CopyPart[] {
  type Span =
    | { start: number; end: number; kind: "residue"; ebv: number }
    | { start: number; end: number; kind: "cite"; cite: Citation };

  const spans: Span[] = [];
  const used = new Array<boolean>(text.length).fill(false);

  function occupy(start: number, end: number) {
    for (let i = start; i < end; i++) {
      if (used[i]) return false;
    }
    for (let i = start; i < end; i++) used[i] = true;
    return true;
  }

  for (const mention of findCitationMentions(text)) {
    if (occupy(mention.start, mention.end)) {
      spans.push({
        start: mention.start,
        end: mention.end,
        kind: "cite",
        cite: mention.cite,
      });
    }
  }

  if (data) {
    for (const mention of findResidueMentions(text)) {
      const ebv = resolveResidue(mention.aa, mention.n, data, segment ?? null);
      if (ebv == null) continue;
      if (occupy(mention.start, mention.end)) {
        spans.push({
          start: mention.start,
          end: mention.end,
          kind: "residue",
          ebv,
        });
      }
    }
  }

  spans.sort((a, b) => a.start - b.start);
  const parts: CopyPart[] = [];
  let i = 0;
  for (const span of spans) {
    if (span.start > i) {
      parts.push({ kind: "text", text: text.slice(i, span.start) });
    }
    const slice = text.slice(span.start, span.end);
    if (span.kind === "cite") {
      parts.push({ kind: "cite", text: slice, cite: span.cite });
    } else {
      parts.push({ kind: "residue", text: slice, ebv: span.ebv });
    }
    i = span.end;
  }
  if (i < text.length) parts.push({ kind: "text", text: text.slice(i) });
  return parts;
}
