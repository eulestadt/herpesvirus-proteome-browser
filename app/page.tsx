import type { Metadata } from "next";
import { Suspense } from "react";
import { ProteomeBrowser } from "@/components/proteome-browser";
import {
  RESEARCHER_BLURB,
  SITE_DESCRIPTION,
  SITE_NAME,
  SITE_TITLE,
  absoluteUrl,
  geneCanonicalPath,
  geneFromSearch,
  genePageLabel,
  jsonLdGraph,
  loadCatalog,
  parseExplicitPriorityParam,
  parseGeneParam,
  requestOrigin,
} from "@/lib/seo";

type Search = { [key: string]: string | string[] | undefined };

const UNKNOWN_GENE_DESCRIPTION =
  "No catalog id, alias, or UniProt accession matches that token. Pick a gene from the header, or open a catalog URL such as /?gene=BXLF1&priority=ebv.";

export async function generateMetadata({
  searchParams,
}: {
  searchParams: Promise<Search>;
}): Promise<Metadata> {
  const params = await searchParams;
  const origin = await requestOrigin();
  const catalog = loadCatalog();
  const explicitPriority = parseExplicitPriorityParam(params.priority);
  const geneParam = parseGeneParam(params.gene);
  const gene = geneFromSearch(catalog, geneParam, explicitPriority ?? "ebv");
  const priority = explicitPriority ?? gene?.virus ?? "ebv";
  const unknownGene = Boolean(geneParam) && !gene;
  const unknownTitle = geneParam
    ? `Gene ${geneParam} was not found in the catalog.`
    : SITE_TITLE;
  const title = gene
    ? genePageLabel(catalog, gene)
    : unknownGene
      ? unknownTitle
      : SITE_TITLE;
  const description = gene
    ? `${genePageLabel(catalog, gene)}. ${SITE_DESCRIPTION}`
    : unknownGene
      ? UNKNOWN_GENE_DESCRIPTION
      : SITE_DESCRIPTION;
  const path = gene ? geneCanonicalPath(gene, priority) : "/";
  const canonical = absoluteUrl(origin, path);

  return {
    title: gene ? title : { absolute: unknownGene ? unknownTitle : SITE_TITLE },
    description,
    metadataBase: origin ? new URL(origin) : undefined,
    alternates: {
      canonical,
    },
    openGraph: {
      type: "website",
      siteName: SITE_NAME,
      title: gene ? `${title} · ${SITE_NAME}` : unknownGene ? unknownTitle : SITE_TITLE,
      description,
      url: canonical,
      locale: "en_US",
    },
    twitter: {
      card: "summary_large_image",
      title: gene ? `${title} · ${SITE_NAME}` : unknownGene ? unknownTitle : SITE_TITLE,
      description,
    },
  };
}

async function StructuredData({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  const params = await searchParams;
  const origin = await requestOrigin();
  const catalog = loadCatalog();
  const explicitPriority = parseExplicitPriorityParam(params.priority);
  const geneParam = parseGeneParam(params.gene);
  const gene = geneFromSearch(catalog, geneParam, explicitPriority ?? "ebv");
  const priority = explicitPriority ?? gene?.virus ?? "ebv";
  const jsonLd = jsonLdGraph(origin, gene, priority);
  return (
    <script
      type="application/ld+json"
      dangerouslySetInnerHTML={{
        __html: JSON.stringify(jsonLd).replace(/</g, "\\u003c"),
      }}
    />
  );
}

export default function Home({
  searchParams,
}: {
  searchParams: Promise<Search>;
}) {
  return (
    <div className="flex h-dvh flex-col overflow-hidden bg-background">
      <Suspense fallback={null}>
        <StructuredData searchParams={searchParams} />
      </Suspense>
      <p className="shrink-0 border-b px-3 py-1.5 text-[11px] leading-snug text-muted-foreground">
        {RESEARCHER_BLURB}
      </p>
      <div className="min-h-0 flex-1">
        <Suspense
          fallback={
            <div className="flex h-full items-center justify-center text-sm text-muted-foreground">
              Loading catalog…
            </div>
          }
        >
          <ProteomeBrowser />
        </Suspense>
      </div>
    </div>
  );
}
