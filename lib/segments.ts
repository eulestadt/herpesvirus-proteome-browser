import type { Segment } from "./types";

export const CORE_ISOLATE_ID = "cores";

export function coreSegmentIds(segments: Segment[], coreGroup: string): string[] {
  const ids = segments.filter((s) => s.group === coreGroup).map((s) => s.id);
  if (ids.length > 0) return ids;
  return segments
    .filter((s) => s.group === "core" || s.group === "kinase" || s.group === "predicted")
    .map((s) => s.id);
}

/** Isolate a section together with motifs nested inside its priority range. */
export function nestedSegmentIds(target: Segment, all: Segment[]): string[] {
  const [lo, hi] = target.range;
  return all
    .filter((s) => s.range[0] >= lo && s.range[1] <= hi)
    .map((s) => s.id);
}

export function formatPct(n: number | null | undefined): string {
  return n == null ? "—" : `${n.toFixed(1)}%`;
}

export function formatRange(range: [number, number] | null | undefined): string {
  if (!range) return "none";
  return `${range[0]}–${range[1]}`;
}

export function aaLabel(aa: string, i: number): string {
  return `${aa}${i}`;
}

export function groupLabel(
  group: string,
  groups: { id: string; label: string }[],
): string {
  return groups.find((g) => g.id === group)?.label ?? group;
}
