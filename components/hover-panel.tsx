"use client";

import { useState } from "react";
import { RichCopy } from "@/components/rich-copy";
import { Label } from "@/components/ui/label";
import { Switch } from "@/components/ui/switch";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import { blosumColor, plddtColor, PROTEIN_COLORS } from "@/lib/colors";
import { VIRUS_LABEL } from "@/lib/catalog";
import { aaLabel, formatPct, formatRange } from "@/lib/segments";
import { cn } from "@/lib/utils";
import type {
  HomologyStats,
  PartnerResidue,
  Residue,
  RadicalSub,
  Segment,
  ViewerData,
  VisibleProteins,
  VirusId,
} from "@/lib/types";

type Props = {
  data: ViewerData;
  residue: Residue | null;
  segment: Segment | null;
  visibleProteins: VisibleProteins;
  onJumpResi: (n: number) => void;
};

export function HoverPanel({
  data,
  residue,
  segment,
  visibleProteins,
  onJumpResi,
}: Props) {
  const [showDeltas, setShowDeltas] = useState(false);
  const priorityGene = data.proteins[data.priority];
  if (!residue || !segment) {
    return (
      <div className="flex h-full min-h-0 flex-col gap-2 overflow-auto p-3 text-sm text-muted-foreground">
        <p className="font-medium text-foreground">
          A residue highlighted on the ribbon or in the sequence is described
          here.
        </p>
        <p>
          {data.present.includes(data.priority)
            ? `${VIRUS_LABEL[data.priority]} ${priorityGene?.gene ?? ""} is colored by AlphaFold pLDDT.`
            : `${VIRUS_LABEL[data.priority]} ${priorityGene?.gene ?? ""} has sequence here, and the strain-17 AlphaFold model is missing.`}
          {data.present
            .filter((v) => v !== data.priority)
            .map((v) => ` ${VIRUS_LABEL[v]} ${data.proteins[v]?.gene} is ${v === "kshv" ? "red" : v === "hsv" ? "violet" : "gold"}.`)
            .join("")}{" "}
          {data.fit && Object.keys(data.fit.partners).length > 0
            ? `Superposition is a rigid-body fit of the shared core (${VIRUS_LABEL[data.priority]} ${data.fit.core[0]}–${data.fit.core[1]}).`
            : data.overlayNote ?? "This protein is shown as a single chain."}
        </p>
        {data.fit && Object.keys(data.fit.partners).length > 0 ? (
          <p className="text-xs">
            Core Cα RMSD versus {VIRUS_LABEL[data.fit.priority ?? data.priority]}:{" "}
            {(["ebv", "kshv", "hsv"] as VirusId[])
              .filter((v) => data.fit?.partners[v])
              .map((v) => {
                const row = data.fit!.partners[v]!;
                return `${VIRUS_LABEL[v]} ${row.rmsd} Å (n=${row.n})`;
              })
              .join(", ")}
            . Hover the canvas color key for how the overlay was fitted
            {data.ligands && Object.keys(data.ligands).length > 0
              ? ", and the ligand controls for citations"
              : ""}
            .
          </p>
        ) : null}
      </div>
    );
  }

  const homologs = (["ebv", "kshv", "hsv"] as VirusId[]).filter(
    (v) => v !== data.priority && Boolean(data.proteins[v] || data.sequences[v]),
  );

  return (
    <div className="flex h-full min-h-0 flex-col gap-2 overflow-auto p-2.5">
      <div>
        <div className="flex flex-wrap items-center gap-2">
          <span
            className="size-2.5 rounded-full"
            style={{ background: segment.color }}
          />
          <h2 className="text-sm font-medium">{segment.title}</h2>
        </div>
        <p className="mt-0.5 font-mono text-[11px] text-muted-foreground">
          {VIRUS_LABEL[data.priority]} {formatRange(segment.range)}
          {homologs.map((v) => ` · ${VIRUS_LABEL[v]} ${formatRange(segment.ranges[v])}`).join("")}
          {segment.confidence ? ` · ${segment.confidence}` : ""}
        </p>
        {data.annotation ? (
          <p className="mt-0.5 text-[10px] text-muted-foreground">
            Annotation confidence: {data.annotation}.
            {data.annotation !== "literature" ? " Not a literature pass." : ""}
          </p>
        ) : null}
      </div>

      <section>
        <h3 className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
          Function
        </h3>
        {segment.function.trim() ? (
          <RichCopy
            text={segment.function}
            data={data}
            segment={segment}
            onJump={onJumpResi}
            className="mt-0.5 text-[13px] leading-snug"
          />
        ) : (
          <p className="mt-0.5 text-[13px] leading-snug text-muted-foreground">
            Function text has not been written for this window.
          </p>
        )}
      </section>

      <section>
        <h3 className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
          Homologs in this window
        </h3>
        {segment.homologNote.trim() ? (
          <RichCopy
            text={segment.homologNote}
            data={data}
            segment={segment}
            onJump={onJumpResi}
            className="mt-0.5 text-[11px] leading-snug text-muted-foreground"
          />
        ) : (
          <p className="mt-0.5 text-[11px] leading-snug text-muted-foreground">
            Homolog notes have not been written for this window.
          </p>
        )}
        <SwapChipKey showDeltas={showDeltas} onShowDeltas={setShowDeltas} />
        <div className="mt-1.5 space-y-1.5">
          {homologs.map((virus) => (
            <HomologRow
              key={virus}
              label={VIRUS_LABEL[virus]}
              color={PROTEIN_COLORS[virus]}
              stats={segment.homology[virus] ?? { identity: null, similarity: null, n: 0, inserts: 0, radical: [] }}
              dim={!visibleProteins[virus] || !data.proteins[virus]}
              showDeltas={showDeltas}
              onJumpResi={onJumpResi}
            />
          ))}
        </div>
      </section>

      <ResidueCompare
        data={data}
        residue={residue}
        visibleProteins={visibleProteins}
        onJumpResi={onJumpResi}
      />

      <AlignedWindow data={data} residue={residue} segment={segment} />
    </div>
  );
}

function ResidueCompare({
  data,
  residue,
  visibleProteins,
  onJumpResi,
}: {
  data: ViewerData;
  residue: Residue;
  visibleProteins: VisibleProteins;
  onJumpResi: (n: number) => void;
}) {
  const cards: VirusId[] = [
    data.priority,
    ...(["ebv", "kshv", "hsv"] as VirusId[]).filter(
      (v) => v !== data.priority && Boolean(data.proteins[v] || data.sequences[v]),
    ),
  ];
  return (
    <div className="grid grid-cols-3 gap-1.5">
      {cards.map((virus) => {
        const gene = data.proteins[virus]?.gene ?? "—";
        if (virus === data.priority) {
          return (
            <ResidueCell
              key={virus}
              gene={gene}
              color={PROTEIN_COLORS[virus]}
              aa={residue.aa}
              i={residue.i}
              plddt={residue.plddt}
              onJump={() => onJumpResi(residue.i)}
            />
          );
        }
        return (
          <PartnerCell
            key={virus}
            gene={gene}
            color={PROTEIN_COLORS[virus]}
            partner={residue.partners[virus] ?? null}
            priorityAa={residue.aa}
            priorityI={residue.i}
            hidden={!visibleProteins[virus]}
            missing={!data.proteins[virus] && !data.sequences[virus]}
            modelMissing={Boolean(data.proteins[virus] && !data.proteins[virus]?.pdb)}
            onJump={() => onJumpResi(residue.i)}
          />
        );
      })}
    </div>
  );
}

function ResidueCell({
  gene,
  color,
  aa,
  i,
  plddt,
  onJump,
}: {
  gene: string;
  color: string;
  aa: string;
  i: number;
  plddt: number;
  onJump: () => void;
}) {
  return (
    <button
      type="button"
      onClick={onJump}
      className="rounded-lg bg-muted/50 px-2 py-2 text-left ring-1 ring-foreground/10"
    >
      <p className="truncate text-[10px] font-medium" style={{ color }}>
        {gene}
      </p>
      <p className="font-mono text-base font-semibold leading-tight">{aaLabel(aa, i)}</p>
      <PlddtDot value={plddt} />
    </button>
  );
}

function PartnerCell({
  gene,
  color,
  partner,
  priorityAa,
  priorityI,
  hidden,
  missing,
  modelMissing,
  onJump,
}: {
  gene: string;
  color: string;
  partner: PartnerResidue | null;
  priorityAa: string;
  priorityI: number;
  hidden?: boolean;
  missing?: boolean;
  modelMissing?: boolean;
  onJump: () => void;
}) {
  if (missing) {
    return (
      <div className="rounded-lg bg-muted/20 px-2 py-2 ring-1 ring-foreground/10 opacity-60">
        <p className="truncate text-[10px] font-medium" style={{ color }}>
          {gene}
        </p>
        <p className="mt-0.5 text-[10px] text-muted-foreground">no homolog</p>
      </div>
    );
  }
  if (hidden) {
    return (
      <div className="rounded-lg bg-muted/20 px-2 py-2 ring-1 ring-foreground/10 opacity-50">
        <p className="truncate text-[10px] font-medium" style={{ color }}>
          {gene}
        </p>
        <p className="mt-0.5 text-[10px] text-muted-foreground">Hidden</p>
      </div>
    );
  }
  if (!partner) {
    return (
      <div className="rounded-lg bg-muted/30 px-2 py-2 ring-1 ring-foreground/10">
        <p className="truncate text-[10px] font-medium" style={{ color }}>
          {gene}
        </p>
        <p className="mt-0.5 text-[10px] leading-tight text-muted-foreground">
          no pair at {aaLabel(priorityAa, priorityI)}
        </p>
      </div>
    );
  }
  const relationClass = partner.identical
    ? "text-emerald-700 dark:text-emerald-400"
    : partner.similar
      ? "text-amber-700 dark:text-amber-300"
      : "text-orange-700 dark:text-orange-300";
  return (
    <button
      type="button"
      onClick={onJump}
      className="rounded-lg bg-muted/30 px-2 py-2 text-left ring-1 ring-foreground/10"
    >
      <p className="truncate text-[10px] font-medium" style={{ color }}>
        {gene}
      </p>
      <p className="font-mono text-base font-semibold leading-tight">
        {aaLabel(partner.aa, partner.i)}
      </p>
      {modelMissing ? (
        <p className="mt-0.5 text-[10px] text-muted-foreground">no AF model</p>
      ) : (
        <PlddtDot value={partner.plddt} />
      )}
      <p className={cn("mt-0.5 font-mono text-[10px] leading-tight", relationClass)}>
        {priorityAa}→{partner.aa} {formatScore(partner.score)}
      </p>
    </button>
  );
}

function HomologRow({
  label,
  color,
  stats,
  dim,
  showDeltas,
  onJumpResi,
}: {
  label: string;
  color: string;
  stats: HomologyStats;
  dim?: boolean;
  showDeltas: boolean;
  onJumpResi: (n: number) => void;
}) {
  const id = stats.identity ?? 0;
  const sim = stats.similarity ?? 0;
  const radicals = showDeltas ? stats.radical : [];
  return (
    <div className={cn("min-w-0", dim && "opacity-50")}>
      <div className="flex items-baseline justify-between gap-2">
        <span className="text-[11px] font-medium" style={{ color }}>
          {label}
        </span>
        <span className="font-mono text-[10px] tabular-nums text-muted-foreground">
          {formatPct(stats.identity)} id · {formatPct(stats.similarity)} sim · n=
          {stats.n}
          {stats.inserts ? ` · +${stats.inserts} ins` : ""}
        </span>
      </div>
      <div
        className="relative mt-0.5 h-1.5 overflow-hidden rounded-full bg-muted"
        title={`${formatPct(stats.identity)} identity, ${formatPct(stats.similarity)} similarity`}
      >
        <div
          className="absolute inset-y-0 left-0 rounded-full opacity-30"
          style={{ width: `${Math.min(100, sim)}%`, background: color }}
        />
        <div
          className="absolute inset-y-0 left-0 rounded-full"
          style={{ width: `${Math.min(100, id)}%`, background: color }}
        />
      </div>
      {radicals.length > 0 ? (
        <div className="mt-1 flex flex-wrap gap-1">
          {radicals.map((r) => (
            <SwapChip
              key={`${label}-${r.priority}-${r.partner}`}
              sub={r}
              onJump={() => onJumpResi(r.priority)}
            />
          ))}
        </div>
      ) : null}
    </div>
  );
}

function SwapChip({ sub, onJump }: { sub: RadicalSub; onJump: () => void }) {
  const color = blosumColor(sub.score);
  const body = reasonBody(sub.reason);
  return (
    <Tooltip>
      <TooltipTrigger
        delay={200}
        onClick={onJump}
        className="inline-flex max-w-full cursor-pointer items-center gap-0.5 rounded-md px-1 py-0.5 font-mono text-[10px] leading-none whitespace-nowrap hover:brightness-95"
        style={{
          color,
          backgroundColor: `color-mix(in srgb, ${color} 16%, transparent)`,
          boxShadow: `inset 0 0 0 1px color-mix(in srgb, ${color} 45%, transparent)`,
        }}
      >
        <span>
          {sub.priorityAa}
          {sub.priority}→{sub.partnerAa}
          {sub.partner}
        </span>
        <span className="tabular-nums opacity-80">{formatScore(sub.score)}</span>
      </TooltipTrigger>
      <TooltipContent
        side="top"
        className="flex-col items-start gap-1 text-left w-max min-w-[11.5rem] max-w-sm"
      >
        <p className="whitespace-nowrap font-mono">
          BLOSUM62 {formatScore(sub.score)}
        </p>
        {body ? <RichCopy text={body} /> : null}
      </TooltipContent>
    </Tooltip>
  );
}

function SwapChipKey({
  showDeltas,
  onShowDeltas,
}: {
  showDeltas: boolean;
  onShowDeltas: (value: boolean) => void;
}) {
  return (
    <div className="mt-1 flex flex-wrap items-center gap-x-2 gap-y-1 text-[9px] leading-tight text-muted-foreground">
      <span className="inline-flex items-center gap-1.5">
        <span className="font-mono">BLOSUM62</span>
        <span>−4</span>
        <span
          className="h-1.5 w-16 rounded-full"
          style={{
            background: `linear-gradient(to right, ${blosumColor(-4)}, ${blosumColor(0)}, ${blosumColor(4)})`,
          }}
        />
        <span>+4</span>
      </span>
      <Label className="ml-auto gap-1 text-[9px] font-normal text-muted-foreground">
        <Switch size="sm" checked={showDeltas} onCheckedChange={onShowDeltas} />
        Residue Δ
      </Label>
    </div>
  );
}

function reasonBody(reason: string): string {
  return reason.replace(/,?\s*BLOSUM62\s*[+\-]?\d+\s*$/i, "").trim();
}

function PlddtDot({ value }: { value: number }) {
  return (
    <span className="mt-0.5 inline-flex items-center gap-1 font-mono text-[10px] tabular-nums text-muted-foreground">
      <span
        className="size-1.5 rounded-full"
        style={{ background: plddtColor(value) }}
      />
      {value.toFixed(1)}
    </span>
  );
}

function formatScore(score: number): string {
  return score > 0 ? `+${score}` : `${score}`;
}

function AlignedWindow({
  data,
  residue,
  segment,
}: {
  data: ViewerData;
  residue: Residue;
  segment: Segment;
}) {
  const msaP = data.msa[data.priority];
  if (!msaP) return null;
  const [lo, hi] = segment.range;
  const around: { col: number; resi: number }[] = [];
  let n = 0;
  for (let col = 0; col < msaP.length; col++) {
    if (msaP[col] !== "-") n += 1;
    if (n < lo || n > hi) continue;
    if (Math.abs(n - residue.i) <= 14) around.push({ col, resi: n });
  }
  if (around.length === 0) return null;

  return (
    <section>
      <h3 className="text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
        Alignment around {aaLabel(residue.aa, residue.i)}
      </h3>
      <div className="mt-0.5 overflow-x-auto rounded-md bg-[#101318] p-2 font-mono text-[11px] text-zinc-200">
        {data.present.map((id) => (
          <div key={id} className="flex whitespace-pre">
            <span className="w-10 shrink-0 text-zinc-500">{id}</span>
            {around.map(({ col, resi }) => {
              const ch = data.msa[id]?.[col] ?? "-";
              const isFocus = resi === residue.i && msaP[col] !== "-";
              return (
                <span
                  key={`${id}-${col}`}
                  className={isFocus ? "bg-amber-300 text-black" : undefined}
                >
                  {ch}
                </span>
              );
            })}
          </div>
        ))}
      </div>
    </section>
  );
}
