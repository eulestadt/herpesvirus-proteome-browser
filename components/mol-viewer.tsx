"use client";

import { useEffect, useRef, useState } from "react";
import { RotateCcw } from "lucide-react";
import { Button } from "@/components/ui/button";
import { RichCopy } from "@/components/rich-copy";
import { Tooltip, TooltipContent, TooltipTrigger } from "@/components/ui/tooltip";
import {
  CONSERVATION_STOPS,
  PLDDT_STOPS,
  PROTEIN_COLORS,
  conservationColor,
  plddtColor,
} from "@/lib/colors";
import { load3Dmol, type MolAtom, type MolViewer } from "@/lib/3dmol";
import { ligandCite } from "@/lib/ligands";
import type {
  ColorMode,
  Residue,
  ViewerData,
  VisibleProteins,
  VirusId,
} from "@/lib/types";

const THYMIDINE_COLOR = "#fbbf24";
const ATP_COLOR = "#2dd4bf";

type Props = {
  data: ViewerData;
  colorMode: ColorMode;
  homologPlddt: boolean;
  visibleProteins: VisibleProteins;
  visibleSections: Set<string>;
  isolated: boolean;
  ligandOn: Record<string, boolean>;
  hoverResi: number | null;
  selectedResi: number | null;
  onHoverResi: (n: number | null) => void;
  onSelectResi: (n: number | null) => void;
};

function resiSel(nums: number[]): number[] {
  return [...new Set(nums)];
}

function modelId(atom: MolAtom): number {
  return typeof atom.model === "number" ? atom.model : (atom.model?.id ?? 0);
}

function modelIndex(data: ViewerData, virus: VirusId): number {
  return data.present.indexOf(virus);
}

function ligandModelIndex(data: ViewerData, ligandOffset: number): number {
  return data.present.length + ligandOffset;
}

function isLigandModel(data: ViewerData, model: number): boolean {
  return model >= data.present.length;
}

export function MolViewerCanvas({
  data,
  colorMode,
  homologPlddt,
  visibleProteins,
  visibleSections,
  isolated,
  ligandOn,
  hoverResi,
  selectedResi,
  onHoverResi,
  onSelectResi,
}: Props) {
  const hostRef = useRef<HTMLDivElement>(null);
  const viewerRef = useRef<MolViewer | null>(null);
  const onHoverRef = useRef(onHoverResi);
  const onSelectRef = useRef(onSelectResi);
  const mapsRef = useRef(buildMaps(data));
  const draggingRef = useRef(false);
  const lastHoverRef = useRef<number | null>(null);
  const hoverRafRef = useRef<number>(0);
  const [status, setStatus] = useState<"loading" | "ready" | "error">("loading");
  const [error, setError] = useState<string | null>(null);
  const zoomKeyRef = useRef<string>("");
  const ligandIds = Object.keys(data.ligands ?? {});

  onHoverRef.current = onHoverResi;
  onSelectRef.current = onSelectResi;
  mapsRef.current = buildMaps(data);

  const pdbKey = data.present.map((v) => data.proteins[v]?.pdb).join("|");

  useEffect(() => {
    const el = hostRef.current;
    if (!el) return;
    let cancelled = false;
    let observer: ResizeObserver | null = null;
    let raf = 0;

    function emitHover(n: number | null) {
      if (draggingRef.current) return;
      if (lastHoverRef.current === n) return;
      lastHoverRef.current = n;
      if (hoverRafRef.current) cancelAnimationFrame(hoverRafRef.current);
      hoverRafRef.current = requestAnimationFrame(() => {
        onHoverRef.current(n);
      });
    }

    async function boot() {
      try {
        const $3Dmol = await load3Dmol();
        if (cancelled || !el) return;
        if (data.present.length === 0) {
          throw new Error("No AlphaFold model is available for this gene");
        }
        const proteinPdbs = await Promise.all(
          data.present.map(async (virus) => {
            const pdb = data.proteins[virus]?.pdb;
            if (!pdb) throw new Error(`Could not load the ${virus} model`);
            const res = await fetch(pdb);
            if (!res.ok) throw new Error(`Could not load the ${virus} model`);
            return res.text();
          }),
        );
        const ligandPdbs = await Promise.all(
          ligandIds.map(async (id) => {
            const lig = data.ligands?.[id];
            if (!lig) return null;
            const res = await fetch(lig.pdb);
            if (!res.ok) throw new Error(`Could not load ${id}`);
            return res.text();
          }),
        );
        if (cancelled || !el) return;
        el.innerHTML = "";
        const viewer = $3Dmol.createViewer(el, {
          backgroundColor: 0x101318,
          antialias: true,
          upscale: true,
          cartoonQuality: 12,
          disableFog: true,
          hoverDuration: 40,
        });
        proteinPdbs.forEach((pdb) => viewer.addModel(pdb, "pdb"));
        ligandPdbs.forEach((pdb, i) => {
          if (!pdb) return;
          viewer.addModel(pdb, "pdb");
          viewer.setStyle(
            { model: ligandModelIndex(data, i) },
            { stick: { hidden: true }, sphere: { hidden: true } },
          );
        });
        data.present.forEach((virus, index) => {
          const isPriority = virus === data.priority;
          viewer.setStyle(
            { model: index },
            isPriority
              ? { cartoon: { colorfunc: (atom: MolAtom) => plddtColor(atom.b) } }
              : { cartoon: { color: PROTEIN_COLORS[virus], opacity: 0.7 } },
          );
        });
        viewer.zoomTo();
        viewer.render();
        requestAnimationFrame(() => {
          if (cancelled || el.clientWidth < 8 || el.clientHeight < 8) return;
          viewer.resize();
          viewer.zoomTo();
          viewer.render();
        });

        const toPriority = (atom: MolAtom): number | null => {
          const id = modelId(atom);
          if (isLigandModel(data, id)) return null;
          const virus = data.present[id];
          if (!virus) return null;
          if (virus === data.priority) return atom.resi;
          return mapsRef.current.toPriority.get(`${virus}:${atom.resi}`) ?? null;
        };

        const canvas = el.querySelector("canvas");
        const onPointerDown = () => {
          draggingRef.current = true;
        };
        const onPointerUp = () => {
          draggingRef.current = false;
        };
        canvas?.addEventListener("pointerdown", onPointerDown);
        window.addEventListener("pointerup", onPointerUp);
        canvas?.addEventListener(
          "wheel",
          (event) => {
            event.preventDefault();
          },
          { passive: false },
        );

        viewer.setHoverable(
          {},
          true,
          (atom) => {
            if (isLigandModel(data, modelId(atom))) return;
            const n = toPriority(atom);
            if (n != null) emitHover(n);
          },
          () => emitHover(null),
        );
        viewer.setClickable({}, true, (atom) => {
          if (isLigandModel(data, modelId(atom))) {
            return;
          }
          const n = toPriority(atom);
          if (n == null) return;
          onSelectRef.current(n);
        });
        viewer.userContextMenuHandler = (atom) => {
          if (!atom) return;
          const n = toPriority(atom);
          if (n == null) return;
          emitHover(n);
        };

        if (cancelled) {
          viewer.clear();
          return;
        }
        viewerRef.current = viewer;
        setStatus("ready");
        observer = new ResizeObserver(() => {
          if (el.clientWidth < 8 || el.clientHeight < 8) return;
          if (raf) return;
          raf = requestAnimationFrame(() => {
            raf = 0;
            if (el.clientWidth < 8 || el.clientHeight < 8) return;
            viewer.resize();
            viewer.render();
          });
        });
        observer.observe(el);

        return () => {
          canvas?.removeEventListener("pointerdown", onPointerDown);
          window.removeEventListener("pointerup", onPointerUp);
        };
      } catch (err) {
        if (!cancelled) {
          setStatus("error");
          setError(err instanceof Error ? err.message : "Could not start the structure viewer");
        }
      }
    }

    let detachPointer: (() => void) | undefined;
    void boot().then((cleanup) => {
      detachPointer = cleanup;
    });
    return () => {
      cancelled = true;
      detachPointer?.();
      observer?.disconnect();
      if (raf) cancelAnimationFrame(raf);
      if (hoverRafRef.current) cancelAnimationFrame(hoverRafRef.current);
      viewerRef.current?.clear();
      viewerRef.current = null;
    };
    // Reload models when the trio PDBs change, not on every hover.
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [pdbKey, data.trioId, data.priority]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || status !== "ready") return;
    const maps = mapsRef.current;
    const segmentById = new Map(data.segments.map((s) => [s.id, s]));
    const priorityColor = (r: Residue) => {
      if (colorMode === "plddt") return plddtColor(r.plddt);
      if (colorMode === "conservation") return conservationColor(r);
      return segmentById.get(r.segment)?.color ?? "#888888";
    };
    const visiblePriority = data.residues
      .filter((r) => visibleSections.has(r.segment))
      .map((r) => r.i);
    const hideRest = isolated || visibleSections.size < data.segments.length;

    function paint(
      virus: VirusId,
      visibleResi: number[],
      colorfunc: (atom: MolAtom) => string,
      opacity: number,
    ) {
      const model = modelIndex(data, virus);
      if (model < 0) return;
      if (!visibleProteins[virus]) {
        viewer!.setStyle(
          { model },
          { cartoon: { hidden: true }, line: { hidden: true } },
        );
        return;
      }
      if (hideRest) {
        viewer!.setStyle(
          { model },
          {
            cartoon: { hidden: true },
            line: { color: "#64748b", opacity: 0.14, hidden: false },
          },
        );
        if (visibleResi.length === 0) return;
        viewer!.addStyle(
          { model, resi: visibleResi },
          {
            cartoon: { colorfunc, opacity, hidden: false },
            line: { hidden: true },
          },
        );
      } else {
        viewer!.setStyle(
          { model },
          { cartoon: { colorfunc, opacity, hidden: false } },
        );
      }
    }

    paint(
      data.priority,
      resiSel(visiblePriority),
      (atom) => {
        const r = maps.priorityByResi.get(atom.resi);
        return r ? priorityColor(r) : "#888888";
      },
      1,
    );

    for (const virus of data.present) {
      if (virus === data.priority) continue;
      const visible: number[] = [];
      for (const seg of data.segments) {
        if (!visibleSections.has(seg.id)) continue;
        visible.push(...(seg.partnerResidues[virus] ?? []));
      }
      if (visible.length === 0) {
        for (const r of data.residues) {
          if (!visibleSections.has(r.segment)) continue;
          const p = r.partners[virus];
          if (p) visible.push(p.i);
        }
      }
      paint(
        virus,
        resiSel(visible),
        (atom) => {
          if (homologPlddt) return plddtColor(atom.b);
          const pri = maps.toPriority.get(`${virus}:${atom.resi}`);
          if (pri != null && colorMode === "section") {
            const r = maps.priorityByResi.get(pri);
            if (r) return segmentById.get(r.segment)?.color ?? PROTEIN_COLORS[virus];
          }
          if (pri != null && colorMode === "conservation") {
            const r = maps.priorityByResi.get(pri);
            if (r) return conservationColor(r);
          }
          return PROTEIN_COLORS[virus];
        },
        0.72,
      );
    }

    ligandIds.forEach((id, i) => {
      const on = Boolean(ligandOn[id]);
      const color = id === "atp" ? ATP_COLOR : THYMIDINE_COLOR;
      styleLigand(viewer, ligandModelIndex(data, i), on, color);
    });

    const zoomKey = `${isolated}:${[...visibleSections].sort().join(",")}:${data.present.map((v) => visibleProteins[v]).join("")}:${JSON.stringify(ligandOn)}`;
    if (zoomKey !== zoomKeyRef.current) {
      zoomKeyRef.current = zoomKey;
      const pModel = modelIndex(data, data.priority);
      if (hideRest && visibleProteins[data.priority] && visiblePriority.length > 0 && pModel >= 0) {
        viewer.zoomTo({ model: pModel, resi: resiSel(visiblePriority) }, 220);
      } else {
        viewer.zoomTo({}, 220);
      }
    }

    viewer.render();
  }, [
    colorMode,
    data,
    homologPlddt,
    isolated,
    ligandOn,
    ligandIds,
    status,
    visibleProteins,
    visibleSections,
  ]);

  useEffect(() => {
    const viewer = viewerRef.current;
    if (!viewer || status !== "ready") return;
    viewer.removeAllShapes();
    viewer.removeAllLabels();
    const focus = selectedResi ?? hoverResi;
    const pModel = modelIndex(data, data.priority);
    if (focus == null) {
      ligandIds.forEach((id, i) => {
        if (!ligandOn[id]) return;
        const lig = data.ligands?.[id];
        if (!lig) return;
        labelLigand(
          viewer,
          ligandModelIndex(data, i),
          lig.label ?? lig.name,
          id === "atp" ? ATP_COLOR : THYMIDINE_COLOR,
          id === "atp" ? ["N9", "N1"] : ["N1"],
        );
      });
      viewer.render();
      return;
    }
    const r = mapsRef.current.priorityByResi.get(focus);
    if (pModel >= 0) {
      highlightResidue(viewer, pModel, focus, "#fde68a", r?.aa ?? "", focus);
    }
    for (const virus of data.present) {
      if (virus === data.priority) continue;
      const partner = r?.partners[virus];
      const model = modelIndex(data, virus);
      if (!partner || !visibleProteins[virus] || model < 0 || pModel < 0) continue;
      highlightResidue(viewer, model, partner.i, PROTEIN_COLORS[virus], partner.aa, partner.i);
      pairLine(viewer, pModel, focus, model, partner.i, PROTEIN_COLORS[virus]);
    }
    ligandIds.forEach((id, i) => {
      if (!ligandOn[id]) return;
      const lig = data.ligands?.[id];
      if (!lig) return;
      labelLigand(
        viewer,
        ligandModelIndex(data, i),
        lig.label ?? lig.name,
        id === "atp" ? ATP_COLOR : THYMIDINE_COLOR,
        id === "atp" ? ["N9", "N1"] : ["N1"],
      );
    });
    viewer.render();
  }, [data, hoverResi, ligandOn, ligandIds, selectedResi, status, visibleProteins]);

  function resetView() {
    const viewer = viewerRef.current;
    if (!viewer) return;
    zoomKeyRef.current = "";
    viewer.zoomTo({}, 220);
  }

  return (
    <div className="relative h-full min-h-0 w-full overflow-hidden bg-[#101318] [touch-action:none]">
      <div ref={hostRef} className="absolute inset-0 cursor-grab active:cursor-grabbing" />
      {status === "loading" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center text-sm text-zinc-300">
          Loading AlphaFold models…
        </div>
      )}
      {status === "error" && (
        <div className="absolute inset-0 z-10 flex items-center justify-center p-6 text-center text-sm text-red-200">
          {error}
        </div>
      )}
      <div className="pointer-events-none absolute inset-x-0 bottom-0 z-10 flex items-end justify-between gap-2 p-1.5 sm:p-2">
        <div className="min-w-0 max-w-[min(100%,22rem)] sm:max-w-[min(100%,26rem)]">
          <Tooltip>
            <TooltipTrigger
              delay={250}
              render={
                <div className="pointer-events-auto min-w-0 cursor-default rounded-md bg-[#101318]/70 px-1.5 py-1 sm:px-2 sm:py-1.5" />
              }
            >
              <ViewerKey
                data={data}
                colorMode={colorMode}
                homologPlddt={homologPlddt}
                visibleProteins={visibleProteins}
              />
              <p className="mt-0.5 text-[9px] leading-tight tracking-wide text-zinc-400 sm:mt-1 sm:text-[10px]">
                <span className="sm:hidden">Drag rotate · pinch zoom</span>
                <span className="hidden sm:inline">
                  Left-drag rotate · right-drag pan · scroll zoom · right-click
                  focus
                </span>
              </p>
            </TooltipTrigger>
            <TooltipContent side="top" className="max-w-sm text-left">
              <p>{data.fit?.note ?? data.overlayNote ?? "Single-chain model."}</p>
              {data.fit && Object.keys(data.fit.partners).length > 0 ? (
                <p className="mt-1.5">
                  Core Cα RMSD:{" "}
                  {(["ebv", "kshv", "hsv"] as VirusId[])
                    .filter((v) => data.fit?.partners[v])
                    .map((v) => {
                      const row = data.fit!.partners[v]!;
                      return `${v} ${row.rmsd} Å (n=${row.n})`;
                    })
                    .join(", ")}
                  .
                </p>
              ) : null}
            </TooltipContent>
          </Tooltip>
        </div>
        <div className="flex shrink-0 flex-col items-end gap-1">
          {ligandIds.map((id) => {
            const lig = data.ligands?.[id];
            if (!lig || !ligandOn[id]) return null;
            return (
              <LigandCornerKey
                key={id}
                label={lig.label ?? lig.name}
                color={id === "atp" ? ATP_COLOR : THYMIDINE_COLOR}
                cite={ligandCite(lig)}
                detail={lig.note}
              />
            );
          })}
          <Button
            variant="secondary"
            size="xs"
            className="pointer-events-auto bg-zinc-800/80 text-zinc-100 hover:bg-zinc-700"
            onClick={resetView}
          >
            <RotateCcw />
            Reset
          </Button>
        </div>
      </div>
    </div>
  );
}

function LigandCornerKey({
  label,
  color,
  cite,
  detail,
}: {
  label: string;
  color: string;
  cite: string;
  detail: string;
}) {
  return (
    <Tooltip>
      <TooltipTrigger
        delay={200}
        className="pointer-events-auto inline-flex items-center gap-1.5 rounded-md bg-[#101318]/80 px-1.5 py-1 font-mono text-[10px] font-medium text-zinc-100 ring-1 ring-white/15"
      >
        <span className="size-2 rounded-sm" style={{ background: color }} />
        <span style={{ color }}>{label}</span>
      </TooltipTrigger>
      <TooltipContent side="left" className="flex-col items-start max-w-xs text-left">
        <RichCopy text={cite} className="font-medium" />
        <RichCopy text={detail} className="mt-1 opacity-90" />
      </TooltipContent>
    </Tooltip>
  );
}

function Swatch({ color }: { color: string }) {
  return (
    <span
      className="size-2.5 shrink-0 rounded-sm ring-1 ring-white/20"
      style={{ background: color }}
    />
  );
}

function ViewerKey({
  data,
  colorMode,
  homologPlddt,
  visibleProteins,
}: {
  data: ViewerData;
  colorMode: ColorMode;
  homologPlddt: boolean;
  visibleProteins: VisibleProteins;
}) {
  const plddtChips = (
    <span className="inline-flex flex-wrap items-center gap-x-1.5 gap-y-0.5 sm:gap-x-2">
      {PLDDT_STOPS.map((stop) => (
        <span key={stop.label} className="inline-flex items-center gap-1">
          <Swatch color={stop.color} />
          <span className="sm:hidden">{stop.short}</span>
          <span className="hidden sm:inline">{stop.label}</span>
        </span>
      ))}
    </span>
  );

  if (colorMode === "conservation") {
    return (
      <div className="flex flex-wrap items-center gap-x-2 gap-y-0.5 text-[10px] leading-tight text-zinc-300">
        {CONSERVATION_STOPS.map((stop) => (
          <span key={stop.label} className="inline-flex items-center gap-1">
            <Swatch color={stop.color} />
            {stop.label}
          </span>
        ))}
      </div>
    );
  }

  if (colorMode === "section") {
    return (
      <p className="text-[10px] leading-tight text-zinc-300">
        Ribbon colors match the section list.
      </p>
    );
  }

  if (homologPlddt) {
    return (
      <div className="text-[10px] leading-tight text-zinc-300">{plddtChips}</div>
    );
  }

  const priorityGene = data.proteins[data.priority]?.gene ?? data.priority;
  return (
    <div className="flex flex-col gap-0.5 text-[10px] leading-tight text-zinc-300 sm:gap-1">
      {visibleProteins[data.priority] ? (
        <div className="flex flex-wrap items-center gap-x-1.5 gap-y-0.5 sm:gap-x-2">
          <span className="w-10 shrink-0 font-medium text-zinc-100 sm:w-11">{priorityGene}</span>
          {plddtChips}
        </div>
      ) : null}
      <div className="flex flex-wrap items-center gap-x-3 gap-y-0.5">
        {data.present
          .filter((v) => v !== data.priority && visibleProteins[v])
          .map((v) => (
            <span key={v} className="inline-flex items-center gap-1.5">
              <span className="font-medium text-zinc-100">{data.proteins[v]?.gene}</span>
              <Swatch color={PROTEIN_COLORS[v]} />
            </span>
          ))}
      </div>
    </div>
  );
}

function buildMaps(data: ViewerData) {
  const priorityByResi = new Map<number, Residue>();
  const toPriority = new Map<string, number>();
  for (const r of data.residues) {
    priorityByResi.set(r.i, r);
    for (const virus of data.present) {
      const partner = r.partners[virus];
      if (partner) toPriority.set(`${virus}:${partner.i}`, r.i);
    }
  }
  return { priorityByResi, toPriority };
}

function highlightResidue(
  viewer: MolViewer,
  model: number,
  resi: number,
  color: string,
  aa: string,
  number: number,
) {
  const ca = viewer.selectedAtoms({ model, resi, atom: "CA" })[0];
  if (!ca) return;
  viewer.addSphere({
    center: { x: ca.x, y: ca.y, z: ca.z },
    radius: 1.05,
    color,
    alpha: 0.92,
  });
  viewer.addLabel(`${aa}${number}`, {
    position: { x: ca.x, y: ca.y, z: ca.z },
    backgroundColor: "black",
    backgroundOpacity: 0.72,
    fontColor: "white",
    fontSize: 11,
    showBackground: true,
    inFront: true,
  });
}

function styleLigand(viewer: MolViewer, model: number, on: boolean, color: string) {
  const atoms = viewer.selectedAtoms({ model });
  if (atoms.length === 0) return;
  if (!on) {
    viewer.setStyle(
      { model },
      { stick: { hidden: true }, sphere: { hidden: true } },
    );
    return;
  }
  viewer.setStyle(
    { model },
    {
      stick: { radius: 0.16, color, hidden: false },
      sphere: { scale: 0.22, color, hidden: false },
    },
  );
}

function labelLigand(
  viewer: MolViewer,
  model: number,
  text: string,
  color: string,
  preferAtoms: string[] = ["N1"],
) {
  const atoms = viewer.selectedAtoms({ model });
  if (atoms.length === 0) return;
  const anchor =
    preferAtoms.map((name) => atoms.find((atom) => atom.atom === name)).find(Boolean) ??
    atoms[0];
  viewer.addLabel(text, {
    position: { x: anchor.x, y: anchor.y, z: anchor.z },
    backgroundColor: "black",
    backgroundOpacity: 0.72,
    fontColor: color,
    fontSize: 11,
    showBackground: true,
    inFront: true,
  });
}

function pairLine(
  viewer: MolViewer,
  modelA: number,
  resiA: number,
  modelB: number,
  resiB: number,
  color: string,
) {
  const a = viewer.selectedAtoms({ model: modelA, resi: resiA, atom: "CA" })[0];
  const b = viewer.selectedAtoms({ model: modelB, resi: resiB, atom: "CA" })[0];
  if (!a || !b) return;
  viewer.addCylinder({
    start: { x: a.x, y: a.y, z: a.z },
    end: { x: b.x, y: b.y, z: b.z },
    radius: 0.08,
    color,
    fromCap: 2,
    toCap: 2,
    dashed: true,
    dashLength: 0.35,
    alpha: 0.9,
  });
}
