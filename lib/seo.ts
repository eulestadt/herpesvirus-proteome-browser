import { headers } from "next/headers";
import catalogJson from "@/public/data/catalog.json";
import { findGene, homologChip, normalizeCatalog, VIRUS_LABEL } from "@/lib/catalog";
import type { Catalog, CatalogGene, VirusId } from "@/lib/types";

export const SITE_NAME = "Herpesvirus proteome structure browser";

export const SITE_TITLE =
  "Herpesvirus proteome structure browser · EBV B95-8, KSHV GK18, HSV-1 strain 17";

export const SITE_DESCRIPTION =
  "Interactive AlphaFold and ColabFold overlay browser for EBV B95-8, KSHV GK18, and HSV-1 strain 17 proteins. Homolog overlays appear when models exist. Priority sets numbering, pLDDT, and cited function text.";

export const RESEARCHER_BLURB =
  "This page is an interactive structure browser for EBV strain B95-8, KSHV strain GK18, and HSV-1 strain 17. Pick a gene from the header, or open a URL such as /?gene=BXLF1&priority=ebv. Priority sets residue numbering, pLDDT coloring, and cited function text. Homolog chips overlay AlphaFold or ColabFold models when a PDB is present. A dashed chip labeled no model means that homolog is in the catalog but this trio has no overlay PDB.";

const VIRUSES: VirusId[] = ["ebv", "kshv", "hsv"];

let cachedCatalog: Catalog | null = null;

export function loadCatalog(): Catalog {
  if (!cachedCatalog) {
    cachedCatalog = normalizeCatalog(catalogJson);
  }
  return cachedCatalog;
}

export function parsePriorityParam(value: string | string[] | undefined): VirusId {
  return parseExplicitPriorityParam(value) ?? "ebv";
}

export function parseExplicitPriorityParam(
  value: string | string[] | undefined,
): VirusId | null {
  const raw = Array.isArray(value) ? value[0] : value;
  if (raw === "kshv" || raw === "hsv" || raw === "ebv") return raw;
  return null;
}

export function parseGeneParam(value: string | string[] | undefined): string | null {
  const raw = Array.isArray(value) ? value[0] : value;
  const trimmed = raw?.trim();
  return trimmed ? trimmed : null;
}

export function genePageLabel(catalog: Catalog, gene: CatalogGene): string {
  const ids = [
    ...new Set(
      VIRUSES.map((virus) => homologChip(catalog, gene, virus)).filter(
        (id): id is string => Boolean(id),
      ),
    ),
  ];
  const name = gene.functionHint ?? gene.proteinName;
  return `${gene.id} · ${VIRUS_LABEL[gene.virus]} · ${ids.join(" / ")} ${name}`;
}

export function geneFromSearch(
  catalog: Catalog,
  geneParam: string | null,
  priority: VirusId,
): CatalogGene | null {
  if (!geneParam) return null;
  return findGene(catalog, geneParam, priority);
}

export function geneCanonicalPath(gene: CatalogGene, priority: VirusId): string {
  const params = new URLSearchParams();
  params.set("gene", gene.id);
  params.set("priority", priority);
  return `/?${params.toString()}`;
}

export function catalogGenePath(gene: CatalogGene): string {
  return geneCanonicalPath(gene, gene.virus);
}

function firstHeader(value: string | null): string | null {
  const first = value?.split(",")[0]?.trim();
  return first ? first : null;
}

/** Public origin from the incoming request. Prefers proxy forwarded host/proto. */
export async function requestOrigin(): Promise<string | null> {
  const headerList = await headers();
  const host =
    firstHeader(headerList.get("x-forwarded-host")) ?? firstHeader(headerList.get("host"));
  if (!host) return null;
  const protoHeader = firstHeader(headerList.get("x-forwarded-proto"));
  const proto =
    protoHeader ??
    (host.startsWith("127.0.0.1") || host.startsWith("localhost") || host.startsWith("[::1]")
      ? "http"
      : "https");
  return `${proto}://${host}`;
}

export function absoluteUrl(origin: string | null, path: string): string {
  if (!origin) return path;
  return new URL(path, origin.endsWith("/") ? origin : `${origin}/`).toString();
}

export function jsonLdGraph(
  origin: string | null,
  gene?: CatalogGene | null,
  priority?: VirusId,
) {
  const url = absoluteUrl(origin, "/");
  const catalog = loadCatalog();
  const proteomes = (
    catalogJson as {
      proteomes?: Record<string, { id?: string; strain?: string; organism?: string; taxon?: number }>;
    }
  ).proteomes;

  const organisms = VIRUSES.map((virus) => {
    const row = proteomes?.[virus];
    return {
      "@type": "Taxon",
      name: row?.organism ?? VIRUS_LABEL[virus],
      alternateName: `${VIRUS_LABEL[virus]} strain ${row?.strain ?? ""}`.trim(),
    };
  });

  return {
    "@context": "https://schema.org",
    "@graph": [
      {
        "@type": "WebApplication",
        name: SITE_NAME,
        url,
        description: SITE_DESCRIPTION,
        applicationCategory: "ResearchApplication",
        operatingSystem: "Any",
        isAccessibleForFree: true,
        codeRepository: "https://github.com/eulestadt/herpesvirus-proteome-browser",
        about: organisms,
      },
      {
        "@type": "Dataset",
        name: SITE_NAME,
        url,
        description:
          "Catalog of predicted AlphaFold and ColabFold protein models for EBV B95-8, KSHV GK18, and HSV-1 strain 17, with homolog overlays when a model exists. BXLF1 includes locked experimental thymidine-kinase overlay coordinates copied from the TK browser. Other displayed structures are predicted models, not experimental structures.",
        creator: {
          "@type": "Person",
          name: "Phoenix Wang",
        },
        license: "https://creativecommons.org/licenses/by/4.0/",
        isAccessibleForFree: true,
        keywords: [
          "EBV B95-8",
          "KSHV GK18",
          "HSV-1 strain 17",
          "AlphaFold",
          "ColabFold",
          "BXLF1",
        ],
        about: organisms,
        variableMeasured: [
          "predicted protein structure",
          "homolog overlay",
          "cited residue function text",
        ],
        measurementTechnique:
          "AlphaFold and ColabFold predicted models; locked experimental BXLF1 overlay coordinates from the thymidine-kinase browser",
        size: `${catalog.genes.length} catalog genes`,
      },
      ...(gene
        ? [
            {
              "@type": "WebPage",
              name: genePageLabel(catalog, gene),
              url: absoluteUrl(origin, geneCanonicalPath(gene, priority ?? gene.virus)),
              description: `${genePageLabel(catalog, gene)}. ${SITE_DESCRIPTION}`,
              isPartOf: {
                "@type": "WebApplication",
                name: SITE_NAME,
                url: absoluteUrl(origin, "/"),
              },
              about: {
                "@type": "Thing",
                name: gene.proteinName,
                identifier: gene.uniprot,
                alternateName: [
                  ...new Set(
                    [gene.id, gene.gene, ...(gene.aliases ?? [])].filter(
                      (value): value is string => Boolean(value),
                    ),
                  ),
                ],
              },
            },
          ]
        : []),
    ],
  };
}
