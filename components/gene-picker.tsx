"use client";

import { useEffect, useMemo, useState } from "react";
import { Button } from "@/components/ui/button";
import {
  Popover,
  PopoverContent,
  PopoverTrigger,
} from "@/components/ui/popover";
import {
  Tooltip,
  TooltipContent,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { PROTEIN_COLORS } from "@/lib/colors";
import {
  homologChip,
  normalizeFunctionSearchIndex,
  searchGenes,
  VIRUS_LABEL,
} from "@/lib/catalog";
import type { Catalog, CatalogGene, VirusId } from "@/lib/types";

const VIRUSES: VirusId[] = ["ebv", "kshv", "hsv"];

type Props = {
  catalog: Catalog;
  gene: CatalogGene | null;
  priority: VirusId;
  visible: Record<VirusId, boolean>;
  /** True when that virus has a non-empty overlay PDB path. Omit while trio data is unknown. */
  modelPresent?: Partial<Record<VirusId, boolean>>;
  onPriority: (priority: VirusId) => void;
  onGene: (gene: CatalogGene) => void;
  onToggleChain: (virus: VirusId) => void;
};

export function GenePicker({
  catalog,
  gene,
  priority,
  visible,
  modelPresent,
  onPriority,
  onGene,
  onToggleChain,
}: Props) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const [active, setActive] = useState(0);
  const [functionTextByTrio, setFunctionTextByTrio] = useState<Record<string, string>>({});
  const [functionIndexReady, setFunctionIndexReady] = useState(false);
  const [functionIndexFailed, setFunctionIndexFailed] = useState(false);

  useEffect(() => {
    if (!open || functionIndexReady) return;
    let cancelled = false;
    fetch("/data/function-search.json")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load /data/function-search.json");
        return res.json();
      })
      .then((json) => {
        if (cancelled) return;
        setFunctionTextByTrio(normalizeFunctionSearchIndex(json));
        setFunctionIndexFailed(false);
        setFunctionIndexReady(true);
      })
      .catch(() => {
        // Keep catalog matches if the compact search index cannot be read.
        if (!cancelled) {
          setFunctionIndexFailed(true);
          setFunctionIndexReady(true);
        }
      });
    return () => {
      cancelled = true;
    };
  }, [open, functionIndexReady]);

  const rows = useMemo(() => {
    const filtered = searchGenes(catalog, query, priority, functionTextByTrio);
    return catalog.groups
      .map((group) => ({
        group,
        genes: filtered.filter((g) => g.group === group.id),
      }))
      .filter((row) => row.genes.length > 0);
  }, [catalog, functionTextByTrio, priority, query]);
  const flat = useMemo(() => rows.flatMap((row) => row.genes), [rows]);

  return (
    <div className="flex min-w-0 flex-wrap items-center gap-1.5">
      <div className="flex rounded-md bg-muted p-0.5">
        {VIRUSES.map((virus) => (
          <Button
            key={virus}
            size="xs"
            variant={priority === virus ? "default" : "ghost"}
            onClick={() => onPriority(virus)}
          >
            {VIRUS_LABEL[virus]}
          </Button>
        ))}
      </div>
      <Popover open={open} onOpenChange={setOpen}>
        <PopoverTrigger className="inline-flex h-7 max-w-[16rem] items-center truncate rounded-md border border-border bg-background px-2 text-left text-xs font-medium">
          {gene ? gene.id : "Pick a gene"}
          {gene ? (
            <span className="ml-1 truncate font-normal text-muted-foreground">
              {gene.functionHint ?? gene.proteinName}
            </span>
          ) : null}
        </PopoverTrigger>
        <PopoverContent align="start" className="w-[min(28rem,calc(100vw-1.5rem))] p-2">
          <input
            autoFocus
            value={query}
            onChange={(event) => {
              setQuery(event.target.value);
              setActive(0);
            }}
            onKeyDown={(event) => {
              if (event.key === "ArrowDown") {
                event.preventDefault();
                setActive((n) => Math.min(flat.length - 1, n + 1));
                return;
              }
              if (event.key === "ArrowUp") {
                event.preventDefault();
                setActive((n) => Math.max(0, n - 1));
                return;
              }
              if (event.key !== "Enter") return;
              const pick = flat[active] ?? flat[0];
              if (!pick) return;
              event.preventDefault();
              onGene(pick);
              setOpen(false);
              setQuery("");
              setActive(0);
            }}
            placeholder="Search gene, function, UniProt…"
            className="mb-2 h-8 w-full rounded-md border border-input bg-background px-2 text-xs outline-none"
          />
          <div className="max-h-72 overflow-auto">
            {functionIndexFailed && rows.length > 0 ? (
              <p className="px-1 py-2 text-xs text-muted-foreground">
                Could not load /data/function-search.json. Catalog matches are still shown.
              </p>
            ) : null}
            {rows.length === 0 ? (
              <p className="px-1 py-2 text-xs text-muted-foreground">
                {query.trim() && !functionIndexReady
                  ? "Searching cited function text…"
                  : functionIndexFailed
                    ? "Could not load /data/function-search.json. Catalog matches are still shown."
                    : "No matching gene."}
              </p>
            ) : (
              rows.map(({ group, genes }) => (
                <div key={group.id} className="mb-2">
                  <p className="px-1 text-[10px] font-medium tracking-wide text-muted-foreground uppercase">
                    {group.label}
                  </p>
                  <ul>
                    {genes.map((row) => {
                      const index = flat.indexOf(row);
                      return (
                      <li key={`${row.virus}:${row.id}`}>
                        <button
                          type="button"
                          className={`flex w-full items-baseline gap-2 rounded-md px-1 py-1 text-left hover:bg-muted ${index === active ? "bg-muted" : ""}`}
                          onMouseEnter={() => setActive(index)}
                          onClick={() => {
                            onGene(row);
                            setOpen(false);
                            setQuery("");
                            setActive(0);
                          }}
                        >
                          <span className="w-24 shrink-0 font-mono text-[11px] font-medium">
                            {row.id}
                          </span>
                          <span className="min-w-0 flex-1 truncate text-[11px] text-muted-foreground">
                            {row.functionHint ?? row.proteinName}
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                            {row.uniprot} · {row.length}
                          </span>
                          <span className="shrink-0 font-mono text-[10px] text-muted-foreground">
                            {row.annotation}
                          </span>
                          <span className="shrink-0 font-mono text-[10px]">
                            {VIRUSES.filter((v) => v !== priority)
                              .map((v) => homologChip(catalog, row, v) ?? "—")
                              .join(" ")}
                          </span>
                        </button>
                      </li>
                      );
                    })}
                  </ul>
                </div>
              ))
            )}
          </div>
        </PopoverContent>
      </Popover>
      {gene ? (
        <div className="flex flex-wrap items-center gap-1">
        {VIRUSES.map((virus) => {
          const chip = homologChip(catalog, gene, virus);
          if (!chip) {
            return (
              <span
                key={virus}
                className="rounded-md px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground"
              >
                {VIRUS_LABEL[virus]} —
              </span>
            );
          }
          const hasModel = modelPresent ? Boolean(modelPresent[virus]) : true;
          if (!hasModel) {
            return (
              <Tooltip key={virus}>
                <TooltipTrigger
                  delay={250}
                  render={
                    <span
                      className="inline-flex cursor-not-allowed rounded-md px-1.5 py-0.5 font-mono text-[10px] text-muted-foreground ring-1 ring-dashed ring-foreground/20"
                      aria-disabled="true"
                    />
                  }
                >
                  {VIRUS_LABEL[virus]} {chip} · no model
                </TooltipTrigger>
                <TooltipContent side="bottom" className="max-w-xs text-left">
                  {VIRUS_LABEL[virus]} {chip} is a catalog homolog. This trio has no overlay PDB for that chain.
                </TooltipContent>
              </Tooltip>
            );
          }
          const on = visible[virus];
          return (
            <button
              key={virus}
              type="button"
              onClick={() => onToggleChain(virus)}
              className="rounded-md px-1.5 py-0.5 font-mono text-[10px] ring-1 ring-foreground/10"
              style={{
                color: PROTEIN_COLORS[virus],
                background: on ? `color-mix(in srgb, ${PROTEIN_COLORS[virus]} 16%, transparent)` : undefined,
                opacity: on ? 1 : 0.45,
              }}
            >
              {VIRUS_LABEL[virus]} {chip} {on ? "✓" : ""}
            </button>
          );
        })}
      </div>
      ) : null}
    </div>
  );
}
