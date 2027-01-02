"use client";

import { useCallback, useEffect, useMemo, useState } from "react";
import { usePathname, useRouter, useSearchParams } from "next/navigation";
import { Menu } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Label } from "@/components/ui/label";
import { Separator } from "@/components/ui/separator";
import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
} from "@/components/ui/sheet";
import { Switch } from "@/components/ui/switch";
import {
  Tooltip,
  TooltipContent,
  TooltipProvider,
  TooltipTrigger,
} from "@/components/ui/tooltip";
import { GenePicker } from "@/components/gene-picker";
import { HoverPanel } from "@/components/hover-panel";
import { RichCopy } from "@/components/rich-copy";
import { MolViewerCanvas } from "@/components/mol-viewer";
import { SectionPanel } from "@/components/section-panel";
import { SequencePanel } from "@/components/sequence-panel";
import {
  findGene,
  normalizeCatalog,
  parseExplicitPriority,
  priorityCatalogGene,
  SOFTWARE_CITE,
  VIRUS_LABEL,
} from "@/lib/catalog";
import { ligandCite } from "@/lib/ligands";
import { CORE_ISOLATE_ID, coreSegmentIds, nestedSegmentIds } from "@/lib/segments";
import { materialize } from "@/lib/trio";
import type {
  Catalog,
  CatalogGene,
  ColorMode,
  TrioFile,
  ViewerData,
  VirusId,
  VisibleProteins,
} from "@/lib/types";

const COLOR_MODES: { id: ColorMode; label: string }[] = [
  { id: "plddt", label: "pLDDT" },
  { id: "section", label: "Section" },
  { id: "conservation", label: "Conservation" },
];

export function ProteomeBrowser() {
  const router = useRouter();
  const pathname = usePathname();
  const searchParams = useSearchParams();
  const geneParam = searchParams.get("gene");
  const explicitPriority = parseExplicitPriority(searchParams.get("priority"));

  const [catalog, setCatalog] = useState<Catalog | null>(null);
  const [catalogError, setCatalogError] = useState<string | null>(null);
  const [trio, setTrio] = useState<TrioFile | null>(null);
  const [trioMissing, setTrioMissing] = useState(false);
  const [loadError, setLoadError] = useState<string | null>(null);
  const [mobileSections, setMobileSections] = useState(false);

  useEffect(() => {
    let cancelled = false;
    fetch("/data/catalog.json")
      .then((res) => {
        if (!res.ok) throw new Error("Could not load /data/catalog.json");
        return res.json();
      })
      .then((json) => {
        if (!cancelled) setCatalog(normalizeCatalog(json));
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setCatalogError(err instanceof Error ? err.message : "Could not load catalog.json");
        }
      });
    return () => {
      cancelled = true;
    };
  }, []);

  const gene = useMemo(() => {
    if (!catalog) return null;
    return findGene(catalog, geneParam, explicitPriority ?? "ebv");
  }, [catalog, geneParam, explicitPriority]);

  const priority: VirusId = explicitPriority ?? gene?.virus ?? "ebv";
  const requestedGene = geneParam?.trim() || null;
  const geneMissing = Boolean(catalog && requestedGene && !gene);

  useEffect(() => {
    if (!gene) return;
    let cancelled = false;
    setTrio(null);
    setTrioMissing(false);
    setLoadError(null);
    fetch(`/data/trios/${gene.trioId}.json`)
      .then((res) => {
        if (res.status === 404) {
          if (!cancelled) setTrioMissing(true);
          return null;
        }
        if (!res.ok) throw new Error("Could not load trio annotations");
        return res.json() as Promise<TrioFile>;
      })
      .then((json) => {
        if (!cancelled && json) setTrio(json);
      })
      .catch((err: unknown) => {
        if (!cancelled) {
          setLoadError(err instanceof Error ? err.message : "Could not load trio annotations");
        }
      });
    return () => {
      cancelled = true;
    };
  }, [gene]);

  const data: ViewerData | null = useMemo(() => {
    if (!trio) return null;
    const normalized = normalizeTrio(trio);
    if (!trio.annotation && gene?.annotation) {
      normalized.annotation = gene.annotation;
    }
    const hasPriorityChain = Boolean(
      normalized.genes[priority] ||
        normalized.sequences?.[priority] ||
        normalized.msa?.[priority],
    );
    const viewPriority = hasPriorityChain
      ? priority
      : (normalized.defaultPriority ?? "ebv");
    return materialize(normalized, viewPriority);
  }, [trio, priority, gene]);

  const [colorMode, setColorMode] = useState<ColorMode>("plddt");
  const [homologPlddt, setHomologPlddt] = useState(false);
  const [showHomologSeq, setShowHomologSeq] = useState(false);
  const [visibleProteins, setVisibleProteins] = useState<VisibleProteins>({
    ebv: true,
    kshv: true,
    hsv: true,
  });
  const [visibleSections, setVisibleSections] = useState<Set<string>>(new Set());
  const [isolatedId, setIsolatedId] = useState<string | null>(null);
  const [ligandOn, setLigandOn] = useState<Record<string, boolean>>({});
  const [hoverResi, setHoverResi] = useState<number | null>(null);
  const [selectedResi, setSelectedResi] = useState<number | null>(null);

  useEffect(() => {
    if (!data) return;
    setVisibleSections(new Set(data.segments.map((s) => s.id)));
    setIsolatedId(null);
    setSelectedResi(null);
    setHoverResi(null);
    setLigandOn({});
  }, [data?.trioId, data?.priority]);

  const setQuery = useCallback(
    (nextGene: string, nextPriority: VirusId) => {
      const params = new URLSearchParams();
      params.set("gene", nextGene);
      params.set("priority", nextPriority);
      router.replace(`${pathname}?${params.toString()}`);
    },
    [pathname, router],
  );

  useEffect(() => {
    if (!gene) return;
    const nextPriority = explicitPriority ?? gene.virus;
    if (geneParam === gene.id && searchParams.get("priority") === nextPriority) return;
    setQuery(gene.id, nextPriority);
  }, [explicitPriority, gene, geneParam, searchParams, setQuery]);

  const residue = useMemo(() => {
    if (!data) return null;
    const n = selectedResi ?? hoverResi;
    if (n == null) return null;
    return data.residues[n - 1] ?? null;
  }, [data, hoverResi, selectedResi]);

  const segment = useMemo(() => {
    if (!data) return null;
    if (!residue) {
      return isolatedId
        ? data.segments.find((s) => s.id === isolatedId) ?? null
        : null;
    }
    return data.segments.find((s) => s.id === residue.segment) ?? null;
  }, [data, isolatedId, residue]);

  const isolate = useCallback(
    (id: string) => {
      if (!data) return;
      const target = data.segments.find((s) => s.id === id);
      if (!target) return;
      const ids = nestedSegmentIds(target, data.segments);
      setVisibleSections(new Set(ids));
      setIsolatedId(id);
      setSelectedResi(target.range[0]);
    },
    [data],
  );

  const showAll = useCallback(() => {
    if (!data) return;
    setVisibleSections(new Set(data.segments.map((s) => s.id)));
    setIsolatedId(null);
  }, [data]);

  const isolateCores = useCallback(() => {
    if (!data?.fit) return;
    setVisibleSections(new Set(coreSegmentIds(data.segments, data.coreGroup)));
    setIsolatedId(CORE_ISOLATE_ID);
    setSelectedResi(data.fit.core[0]);
  }, [data]);

  const toggleSection = useCallback((id: string, on: boolean) => {
    setIsolatedId(null);
    setVisibleSections((prev) => {
      const next = new Set(prev);
      if (on) next.add(id);
      else next.delete(id);
      return next;
    });
  }, []);

  const focusSection = useCallback(
    (id: string) => {
      if (!data) return;
      const target = data.segments.find((s) => s.id === id);
      if (!target) return;
      setSelectedResi(target.range[0]);
      setHoverResi(target.range[0]);
    },
    [data],
  );

  useEffect(() => {
    if (!data) return;
    const length = data.residues.length;
    function onKey(event: KeyboardEvent) {
      const target = event.target as HTMLElement | null;
      if (target && (target.tagName === "INPUT" || target.tagName === "TEXTAREA")) {
        return;
      }
      const current = selectedResi ?? hoverResi ?? 1;
      if (event.key === "ArrowRight") {
        event.preventDefault();
        setSelectedResi(Math.min(length, current + 1));
      } else if (event.key === "ArrowLeft") {
        event.preventDefault();
        setSelectedResi(Math.max(1, current - 1));
      } else if (event.key === "Escape") {
        setSelectedResi(null);
        showAll();
      }
    }
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, [data, hoverResi, selectedResi, showAll]);

  if (catalogError || loadError) {
    return (
      <div className="flex h-full items-center justify-center overflow-hidden p-6">
        <div className="max-w-md rounded-xl bg-destructive/10 p-6 text-sm text-destructive ring-1 ring-destructive/20">
          <p className="font-medium">The structure browser could not start.</p>
          <p className="mt-2">{catalogError ?? loadError}</p>
        </div>
      </div>
    );
  }

  if (!catalog) {
    return (
      <div className="flex h-full items-center justify-center overflow-hidden text-sm text-muted-foreground">
        Loading catalog…
      </div>
    );
  }

  if (geneMissing && requestedGene) {
    return (
      <TooltipProvider>
        <div className="flex h-full flex-col overflow-hidden bg-background">
          <header className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-b px-3 py-1.5">
            <GenePicker
              catalog={catalog}
              gene={null}
              priority={priority}
              visible={visibleProteins}
              onPriority={(next) => {
                const params = new URLSearchParams();
                params.set("gene", requestedGene);
                params.set("priority", next);
                router.replace(`${pathname}?${params.toString()}`);
              }}
              onGene={(next: CatalogGene) => setQuery(next.id, next.virus)}
              onToggleChain={() => undefined}
            />
          </header>
          <div className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
            <div className="max-w-md">
              <p className="font-medium text-foreground">
                Gene {requestedGene} was not found in the catalog.
              </p>
              <p className="mt-2">
                No catalog id, alias, or UniProt accession matches that token. Pick a gene from the
                header, or open a catalog URL such as /?gene=BXLF1&priority=ebv.
              </p>
            </div>
          </div>
        </div>
      </TooltipProvider>
    );
  }

  if (!gene) {
    return (
      <div className="flex h-full items-center justify-center overflow-hidden text-sm text-muted-foreground">
        Loading catalog…
      </div>
    );
  }

  const priorityProtein = priorityCatalogGene(catalog, gene, priority);

  const modelPresent = data
    ? {
        ebv: Boolean(data.proteins.ebv?.pdb),
        kshv: Boolean(data.proteins.kshv?.pdb),
        hsv: Boolean(data.proteins.hsv?.pdb),
      }
    : trioMissing
      ? { ebv: false, kshv: false, hsv: false }
      : undefined;

  const picker = (
    <GenePicker
      catalog={catalog}
      gene={gene}
      priority={priority}
      visible={visibleProteins}
      modelPresent={modelPresent}
      onPriority={(next) => setQuery(gene.id, next)}
      onGene={(next: CatalogGene) => setQuery(next.id, next.virus)}
      onToggleChain={(virus) => {
        if (modelPresent && !modelPresent[virus]) return;
        setVisibleProteins((prev) => ({ ...prev, [virus]: !prev[virus] }));
      }}
    />
  );

  const citeLine = (
    <p className="w-full text-[10px] leading-snug text-muted-foreground">
      {VIRUS_LABEL[priorityProtein.virus]} {priorityProtein.id} · UniProt {priorityProtein.uniprot}
      {priorityProtein.strain ? ` · strain ${priorityProtein.strain}` : ""}. {SOFTWARE_CITE}
    </p>
  );

  if (trioMissing) {
    return (
      <TooltipProvider>
        <div className="flex h-full flex-col overflow-hidden bg-background">
          <header className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-b px-3 py-1.5">
            {picker}
            {citeLine}
          </header>
          <div className="flex flex-1 items-center justify-center p-6 text-sm text-muted-foreground">
            <div className="max-w-md">
              <p className="font-medium text-foreground">
                {gene.id} is in the catalog. Overlay data is not loaded yet.
              </p>
              <p className="mt-2">
                This viewer reads <span className="font-mono">/data/trios/{gene.trioId}.json</span> and
                the matching PDBs under <span className="font-mono">/structures/{gene.trioId}/</span>.
              </p>
            </div>
          </div>
        </div>
      </TooltipProvider>
    );
  }

  if (!data) {
    return (
      <div className="flex h-full items-center justify-center overflow-hidden text-sm text-muted-foreground">
        Loading AlphaFold models…
      </div>
    );
  }

  const ligands = data.ligands ?? {};
  const ligandEntries = Object.entries(ligands);

  const sectionList = (
    <SectionPanel
      data={data}
      visibleSections={visibleSections}
      isolatedId={isolatedId}
      activeSegmentId={segment?.id ?? null}
      onToggle={toggleSection}
      onIsolate={isolate}
      onIsolateCores={isolateCores}
      onShowAll={showAll}
      onFocus={focusSection}
    />
  );

  return (
    <TooltipProvider>
      <div className="flex h-full flex-col overflow-hidden bg-background">
        <header className="flex shrink-0 flex-wrap items-center gap-x-4 gap-y-1.5 border-b px-3 py-1.5">
          {picker}
          {citeLine}
          <div className="flex flex-wrap items-center gap-x-3 gap-y-1">
            <Separator orientation="vertical" className="hidden h-4 sm:block" />
            <div className="flex rounded-md bg-muted p-0.5">
              {COLOR_MODES.map((mode) => (
                <Button
                  key={mode.id}
                  size="xs"
                  variant={colorMode === mode.id ? "default" : "ghost"}
                  onClick={() => setColorMode(mode.id)}
                >
                  {mode.label}
                </Button>
              ))}
            </div>
            <Label className="gap-1.5 text-[11px] font-normal text-muted-foreground">
              <Switch
                size="sm"
                checked={homologPlddt}
                onCheckedChange={setHomologPlddt}
              />
              Homolog pLDDT
            </Label>
            <Label className="gap-1.5 text-[11px] font-normal text-muted-foreground">
              <Switch
                size="sm"
                checked={showHomologSeq}
                onCheckedChange={setShowHomologSeq}
              />
              Homolog sequences
            </Label>
            {ligandEntries.map(([id, lig]) => (
              <LigandSwitch
                key={id}
                label={id === "atp" ? "ATP" : id === "thymidine" ? "Thymidine" : lig.name}
                checked={Boolean(ligandOn[id])}
                onCheckedChange={(value) =>
                  setLigandOn((prev) => ({ ...prev, [id]: value }))
                }
                cite={lig.note || ligandCite(lig)}
              />
            ))}
            {data.hasCore ? (
              <Button
                size="xs"
                variant={isolatedId === CORE_ISOLATE_ID ? "default" : "outline"}
                onClick={isolateCores}
              >
                Isolate cores
              </Button>
            ) : null}
          </div>
          <Button
            variant="outline"
            size="xs"
            className="ml-auto lg:hidden"
            onClick={() => setMobileSections(true)}
          >
            <Menu />
            Sections
          </Button>
          <Sheet open={mobileSections} onOpenChange={setMobileSections}>
            <SheetContent side="left" className="w-[min(100%,22rem)] p-4">
              <SheetHeader className="px-0">
                <SheetTitle>Annotated sections</SheetTitle>
              </SheetHeader>
              {sectionList}
            </SheetContent>
          </Sheet>
        </header>

        <div className="grid min-h-0 flex-1 overflow-hidden grid-cols-1 lg:grid-cols-[16.5rem_minmax(0,1fr)_20rem]">
          <aside className="hidden min-h-0 overflow-hidden border-r p-2 lg:flex lg:flex-col">
            {sectionList}
          </aside>

          <main className="flex min-h-0 flex-col overflow-hidden">
            <div className="min-h-0 flex-1 overflow-hidden">
              <MolViewerCanvas
                data={data}
                colorMode={colorMode}
                homologPlddt={homologPlddt}
                visibleProteins={visibleProteins}
                visibleSections={visibleSections}
                isolated={isolatedId != null}
                ligandOn={ligandOn}
                hoverResi={hoverResi}
                selectedResi={selectedResi}
                onHoverResi={setHoverResi}
                onSelectResi={(n) =>
                  setSelectedResi((prev) => (prev === n ? null : n))
                }
              />
            </div>
            <div className="shrink-0 border-t px-2 py-1.5">
              <SequencePanel
                data={data}
                residues={data.residues}
                segments={data.segments}
                hoverResi={hoverResi}
                selectedResi={selectedResi}
                visibleSections={visibleSections}
                showHomologs={showHomologSeq}
                onHoverResi={setHoverResi}
                onSelectResi={(n) =>
                  setSelectedResi((prev) => (prev === n ? null : n))
                }
              />
            </div>
          </main>

          <aside className="flex min-h-0 max-h-[34vh] flex-col overflow-hidden border-t lg:max-h-none lg:border-t-0 lg:border-l">
            <HoverPanel
              data={data}
              residue={residue}
              segment={segment}
              visibleProteins={visibleProteins}
              onJumpResi={(n) => setSelectedResi(n)}
            />
          </aside>
        </div>
      </div>
    </TooltipProvider>
  );
}

function normalizeTrio(trio: TrioFile): TrioFile {
  const genes = trio.genes ?? trio.proteins ?? {};
  const storedPriority = trio.residuePriority ?? trio.defaultPriority ?? trio.priority ?? "ebv";
  return {
    ...trio,
    genes,
    defaultPriority: storedPriority,
    residuePriority: storedPriority,
    hasCore: Boolean(trio.hasCore),
    coreGroup: trio.coreGroup ?? "",
    annotation: trio.annotation ?? "uniprot",
    trioId: trio.trioId ?? "unknown",
    sequences: trio.sequences ?? {},
    msa: trio.msa ?? {},
    residues: trio.residues ?? [],
    segments: trio.segments ?? [],
    sources: trio.sources ?? "",
  };
}

function LigandSwitch({
  label,
  checked,
  onCheckedChange,
  cite,
}: {
  label: string;
  checked: boolean;
  onCheckedChange: (value: boolean) => void;
  cite: string | null;
}) {
  const control = (
    <Label className="gap-1.5 text-[11px] font-normal text-muted-foreground">
      <Switch size="sm" checked={checked} onCheckedChange={onCheckedChange} />
      {label}
    </Label>
  );
  if (!cite) return control;
  return (
    <Tooltip>
      <TooltipTrigger delay={250} render={<span className="inline-flex" />}>
        {control}
      </TooltipTrigger>
      <TooltipContent side="bottom" className="max-w-xs text-left">
        <RichCopy text={cite} />
      </TooltipContent>
    </Tooltip>
  );
}
