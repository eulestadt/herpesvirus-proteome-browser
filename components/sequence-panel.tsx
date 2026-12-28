"use client";

import { useCallback, useEffect, useRef, useState } from "react";
import { cn } from "@/lib/utils";
import { contrastInk, plddtColor, PROTEIN_COLORS } from "@/lib/colors";
import { VIRUS_LABEL } from "@/lib/catalog";
import { alignedHomologLetter } from "@/lib/trio";
import type { Residue, Segment, ViewerData, VirusId } from "@/lib/types";

type Props = {
  data: ViewerData;
  residues: Residue[];
  segments: Segment[];
  hoverResi: number | null;
  selectedResi: number | null;
  visibleSections: Set<string>;
  showHomologs: boolean;
  onHoverResi: (n: number | null) => void;
  onSelectResi: (n: number | null) => void;
};

export function SequencePanel({
  data,
  residues,
  segments,
  hoverResi,
  selectedResi,
  visibleSections,
  showHomologs,
  onHoverResi,
  onSelectResi,
}: Props) {
  const refs = useRef(new Map<number, HTMLButtonElement>());
  const stripRef = useRef<HTMLDivElement>(null);
  const segmentById = new Map(segments.map((s) => [s.id, s]));
  const focus = selectedResi ?? hoverResi;
  const [tip, setTip] = useState<{ text: string; x: number; y: number } | null>(
    null,
  );

  useEffect(() => {
    if (focus == null) return;
    const el = refs.current.get(focus);
    const parent = stripRef.current;
    if (!el || !parent) return;
    const er = el.getBoundingClientRect();
    const pr = parent.getBoundingClientRect();
    if (er.left < pr.left + 24 || er.right > pr.right - 24) {
      el.scrollIntoView({ inline: "center", block: "nearest", behavior: "auto" });
    }
  }, [focus]);

  return (
    <div className="flex min-h-0 shrink-0 flex-col gap-0.5">
      <div className="px-1">
        <h2 className="text-[11px] font-medium">
          {VIRUS_LABEL[data.priority]} {data.proteins[data.priority]?.gene ?? ""} sequence
        </h2>
      </div>
      <div
        ref={stripRef}
        className="seq-strip overflow-x-auto overflow-y-hidden overscroll-x-contain rounded-md bg-muted/40 px-1 pt-1 pb-0.5 ring-1 ring-foreground/10"
        onMouseLeave={() => setTip(null)}
      >
        <ol className="flex w-max flex-nowrap font-mono text-[10px] leading-none">
          {residues.map((r) => {
            const seg = segmentById.get(r.segment);
            const dim = !visibleSections.has(r.segment);
            const active = focus === r.i;
            const pinned = selectedResi === r.i;
            const fill = seg?.color ?? "#a8a29e";
            return (
              <li key={r.i} className="relative shrink-0">
                {r.i % 20 === 1 ? (
                  <span className="pointer-events-none absolute -top-0.5 left-0 text-[8px] text-muted-foreground">
                    {r.i}
                  </span>
                ) : null}
                <button
                  type="button"
                  ref={(node) => {
                    if (node) refs.current.set(r.i, node);
                    else refs.current.delete(r.i);
                  }}
                  onMouseEnter={(event) => {
                    onHoverResi(r.i);
                    const box = event.currentTarget.getBoundingClientRect();
                    setTip({
                      text: `${r.aa}${r.i}  pLDDT ${r.plddt.toFixed(1)}  ${seg?.title ?? r.segment}`,
                      x: box.left + box.width / 2,
                      y: box.top,
                    });
                  }}
                  onMouseLeave={() => {
                    onHoverResi(null);
                    setTip(null);
                  }}
                  onFocus={(event) => {
                    onHoverResi(r.i);
                    const box = event.currentTarget.getBoundingClientRect();
                    setTip({
                      text: `${r.aa}${r.i}  pLDDT ${r.plddt.toFixed(1)}  ${seg?.title ?? r.segment}`,
                      x: box.left + box.width / 2,
                      y: box.top,
                    });
                  }}
                  onBlur={() => {
                    if (hoverResi !== r.i) return;
                    setTip(null);
                  }}
                  onClick={() => onSelectResi(pinned ? null : r.i)}
                  className={cn(
                    "mt-2.5 inline-flex h-4 w-2.5 items-end justify-center rounded-[2px]",
                    dim && "opacity-25",
                    active && "z-10 ring-2 ring-amber-300",
                    pinned && "ring-2 ring-foreground",
                  )}
                  style={{
                    background: fill,
                    color: contrastInk(fill),
                    boxShadow: `inset 0 2px 0 0 ${plddtColor(r.plddt)}`,
                  }}
                >
                  {r.aa}
                </button>
              </li>
            );
          })}
        </ol>
        {showHomologs
          ? (["ebv", "kshv", "hsv"] as VirusId[])
              .filter((virus) => virus !== data.priority)
              .map((virus) => (
                <HomologTrack
                  key={virus}
                  data={data}
                  virus={virus}
                  residues={residues}
                  focus={focus}
                  onSelectResi={onSelectResi}
                />
              ))
          : null}
      </div>
      <SequenceScrollBar stripRef={stripRef} />
      {tip ? (
        <div
          role="tooltip"
          className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-full rounded-md bg-foreground px-2 py-1 font-mono text-[10px] whitespace-nowrap text-background shadow-sm"
          style={{ left: tip.x, top: tip.y - 6 }}
        >
          {tip.text}
        </div>
      ) : null}
    </div>
  );
}

function HomologTrack({
  data,
  virus,
  residues,
  focus,
  onSelectResi,
}: {
  data: ViewerData;
  virus: VirusId;
  residues: Residue[];
  focus: number | null;
  onSelectResi: (n: number | null) => void;
}) {
  const present = Boolean(data.proteins[virus] || data.sequences[virus]);
  if (!present) {
    return (
      <p className="px-1 py-0.5 font-mono text-[10px] text-muted-foreground">
        {VIRUS_LABEL[virus]} · no homolog
      </p>
    );
  }
  return (
    <ol className="mt-0.5 flex w-max flex-nowrap font-mono text-[10px] leading-none">
      {residues.map((r) => {
        const letter = alignedHomologLetter(data, virus, r.i);
        const active = focus === r.i;
        return (
          <li key={`${virus}-${r.i}`} className="shrink-0">
            <button
              type="button"
              onClick={() => onSelectResi(r.i)}
              className={cn(
                "inline-flex h-4 w-2.5 items-end justify-center rounded-[2px]",
                letter === "·" && "text-muted-foreground",
                active && "z-10 ring-2 ring-amber-300",
              )}
              style={{ color: letter === "·" ? undefined : PROTEIN_COLORS[virus] }}
            >
              {letter}
            </button>
          </li>
        );
      })}
    </ol>
  );
}

function SequenceScrollBar({
  stripRef,
}: {
  stripRef: React.RefObject<HTMLDivElement | null>;
}) {
  const trackRef = useRef<HTMLDivElement>(null);
  const dragRef = useRef<{ pointer: number; startX: number; startLeft: number } | null>(
    null,
  );
  const [metrics, setMetrics] = useState({ left: 0, client: 0, scroll: 0 });

  const update = useCallback(() => {
    const el = stripRef.current;
    if (!el) return;
    setMetrics({
      left: el.scrollLeft,
      client: el.clientWidth,
      scroll: el.scrollWidth,
    });
  }, [stripRef]);

  useEffect(() => {
    const el = stripRef.current;
    if (!el) return;
    update();
    el.addEventListener("scroll", update, { passive: true });
    const ro = new ResizeObserver(update);
    ro.observe(el);
    const inner = el.firstElementChild;
    if (inner) ro.observe(inner);
    return () => {
      el.removeEventListener("scroll", update);
      ro.disconnect();
    };
  }, [stripRef, update]);

  const overflow = metrics.scroll - metrics.client;
  if (overflow <= 1) return null;

  const thumbPct = Math.max(8, (metrics.client / metrics.scroll) * 100);
  const rangePct = 100 - thumbPct;
  const thumbLeftPct = rangePct * (metrics.left / overflow);

  function scrollToThumb(clientX: number) {
    const track = trackRef.current;
    const el = stripRef.current;
    if (!track || !el) return;
    const rect = track.getBoundingClientRect();
    const thumbPx = (thumbPct / 100) * rect.width;
    const x = clientX - rect.left - thumbPx / 2;
    const max = rect.width - thumbPx;
    const t = max <= 0 ? 0 : Math.min(1, Math.max(0, x / max));
    el.scrollLeft = t * (el.scrollWidth - el.clientWidth);
  }

  return (
    <div
      ref={trackRef}
      role="scrollbar"
      aria-label="Sequence position"
      aria-orientation="horizontal"
      aria-valuemin={0}
      aria-valuemax={Math.round(overflow)}
      aria-valuenow={Math.round(metrics.left)}
      className="relative mx-1 mt-0.5 h-1.5 cursor-pointer"
      onPointerDown={(event) => {
        if (event.button !== 0) return;
        event.preventDefault();
        event.currentTarget.setPointerCapture(event.pointerId);
        dragRef.current = {
          pointer: event.pointerId,
          startX: event.clientX,
          startLeft: stripRef.current?.scrollLeft ?? 0,
        };
        scrollToThumb(event.clientX);
      }}
      onPointerMove={(event) => {
        if (!dragRef.current || dragRef.current.pointer !== event.pointerId) return;
        scrollToThumb(event.clientX);
      }}
      onPointerUp={(event) => {
        if (dragRef.current?.pointer === event.pointerId) dragRef.current = null;
      }}
    >
      <div className="pointer-events-none absolute inset-x-0 top-1/2 h-px -translate-y-1/2 bg-zinc-300" />
      <div
        className="pointer-events-none absolute top-1/2 h-[2px] -translate-y-1/2 rounded-full bg-[#2563eb]"
        style={{
          left: `${thumbLeftPct}%`,
          width: `${thumbPct}%`,
        }}
      />
    </div>
  );
}
