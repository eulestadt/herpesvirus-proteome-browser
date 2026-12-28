"use client";

import { Checkbox } from "@/components/ui/checkbox";
import { Button } from "@/components/ui/button";
import { cn } from "@/lib/utils";
import { VIRUS_LABEL } from "@/lib/catalog";
import {
  CORE_ISOLATE_ID,
  formatPct,
  formatRange,
  groupLabel,
  nestedSegmentIds,
} from "@/lib/segments";
import type { Segment, ViewerData, VirusId } from "@/lib/types";

type Props = {
  data: ViewerData;
  visibleSections: Set<string>;
  isolatedId: string | null;
  activeSegmentId: string | null;
  onToggle: (id: string, on: boolean) => void;
  onIsolate: (id: string) => void;
  onIsolateCores: () => void;
  onShowAll: () => void;
  onFocus: (id: string) => void;
};

export function SectionPanel({
  data,
  visibleSections,
  isolatedId,
  activeSegmentId,
  onToggle,
  onIsolate,
  onIsolateCores,
  onShowAll,
  onFocus,
}: Props) {
  const groups =
    data.groups.length > 0
      ? data.groups
      : [...new Set(data.segments.map((s) => s.group))].map((id) => ({
          id,
          label: id,
        }));
  const homologs = data.present.filter((v) => v !== data.priority);
  return (
    <div className="flex min-h-0 flex-col gap-2">
      <div className="flex items-center justify-between gap-2">
        <h2 className="text-xs font-medium">Annotated sections</h2>
        <div className="flex items-center gap-1">
          {data.hasCore ? (
            <Button
              variant={isolatedId === CORE_ISOLATE_ID ? "default" : "ghost"}
              size="xs"
              onClick={onIsolateCores}
            >
              Isolate cores
            </Button>
          ) : null}
          <Button variant="ghost" size="xs" onClick={onShowAll}>
            Show all
          </Button>
        </div>
      </div>
      {data.annotation !== "literature" ? (
        <p className="text-[10px] text-muted-foreground">
          Annotation confidence: {data.annotation}. Not a literature pass.
        </p>
      ) : null}
      <div className="min-h-0 flex-1 space-y-4 overflow-auto pr-1">
        {groups.map((group) => {
          const rows = data.segments.filter((s) => s.group === group.id);
          if (rows.length === 0) return null;
          return (
            <section key={group.id} className="space-y-1.5">
              <h3 className="text-[11px] font-medium tracking-wide text-muted-foreground uppercase">
                {groupLabel(group.id, groups)}
              </h3>
              <ul className="space-y-1">
                {rows.map((seg) => (
                  <SectionCard
                    key={seg.id}
                    seg={seg}
                    data={data}
                    homologs={homologs}
                    visibleSections={visibleSections}
                    isolatedId={isolatedId}
                    activeSegmentId={activeSegmentId}
                    onToggle={onToggle}
                    onIsolate={onIsolate}
                    onFocus={onFocus}
                  />
                ))}
              </ul>
            </section>
          );
        })}
      </div>
    </div>
  );
}

function SectionCard({
  seg,
  data,
  homologs,
  visibleSections,
  isolatedId,
  activeSegmentId,
  onToggle,
  onIsolate,
  onFocus,
}: {
  seg: Segment;
  data: ViewerData;
  homologs: VirusId[];
  visibleSections: Set<string>;
  isolatedId: string | null;
  activeSegmentId: string | null;
  onToggle: (id: string, on: boolean) => void;
  onIsolate: (id: string) => void;
  onFocus: (id: string) => void;
}) {
  const checked = visibleSections.has(seg.id);
  const nested = nestedSegmentIds(seg, data.segments).length > 1;
  const active = activeSegmentId === seg.id;
  const isolated = isolatedId === seg.id;
  return (
    <li>
      <div
        className={cn(
          "flex overflow-hidden rounded-md ring-1 ring-transparent transition-colors",
          active && "bg-muted ring-foreground/10",
          isolated && "bg-foreground/5",
        )}
      >
        <label
          className="flex w-4 shrink-0 cursor-pointer items-center justify-center self-stretch"
          style={
            checked
              ? {
                  backgroundColor: `color-mix(in srgb, ${seg.color} 42%, transparent)`,
                }
              : undefined
          }
        >
          <Checkbox
            checked={checked}
            onCheckedChange={(value) => onToggle(seg.id, Boolean(value))}
            aria-label={`Show ${seg.title}`}
            className="after:inset-0"
            style={{
              borderColor: seg.color,
              backgroundColor: checked ? seg.color : undefined,
            }}
          />
        </label>
        <div className="min-w-0 flex-1 px-1.5 py-1">
          <div className="flex items-start gap-2">
            <button
              type="button"
              className="min-w-0 flex-1 text-left"
              onClick={() => onFocus(seg.id)}
            >
              <div className="flex items-center gap-2">
                <span
                  className="size-2.5 shrink-0 rounded-full"
                  style={{ background: seg.color }}
                />
                <span className="text-[13px] leading-snug font-medium">
                  {seg.title}
                </span>
              </div>
              <p className="mt-0.5 pl-5 font-mono text-[10px] text-muted-foreground">
                {VIRUS_LABEL[data.priority]} {formatRange(seg.range)}
                {nested ? " · includes nested motif" : ""}
                {seg.confidence && seg.confidence !== "literature"
                  ? ` · ${seg.confidence}`
                  : ""}
              </p>
            </button>
            <Button
              variant={isolated ? "default" : "outline"}
              size="xs"
              onClick={() => onIsolate(seg.id)}
            >
              Isolate
            </Button>
          </div>
          <p className="mt-1 font-mono text-[10px] text-muted-foreground">
            {homologs.length === 0
              ? "no homolog window"
              : homologs
                  .map((virus) => {
                    const stats = seg.homology[virus];
                    return `${VIRUS_LABEL[virus]} ${formatPct(stats?.identity)} id / ${formatPct(stats?.similarity)} sim`;
                  })
                  .join(" · ")}
          </p>
        </div>
      </div>
    </li>
  );
}
