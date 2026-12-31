#!/usr/bin/env python3
"""Build public/data/catalog.json from UniProt proteomes + curated homolog edges.

Homolog edges are NOT BLAST. They come from:
1. Identical UniProt recommended protein names across viruses (HAMAP).
2. Extra triads in homologs.py (ViralZone, Kuny 2010 CHPKs, UniProt synonyms).
"""

from __future__ import annotations

import csv
import json
import re
import urllib.request
from collections import defaultdict
from datetime import datetime, timezone
from pathlib import Path

from pipeline.homologs import EXTRA_TRIADS, GROUP_KEYWORDS, LIGANDS, LITERATURE_CORES, LOCKED
from pipeline.names import pick_gene

ROOT = Path(__file__).resolve().parent.parent
DATA = Path(__file__).resolve().parent / "data"
OUT = ROOT / "public" / "data"

PROTEOMES = {
    "ebv": {
        "id": "UP000153037",
        "strain": "B95-8",
        "organism": "EBV (HHV-4)",
        "taxon": 10377,
    },
    "kshv": {
        "id": "UP000000942",
        "strain": "GK18",
        "organism": "KSHV (HHV-8)",
        "taxon": 868565,
    },
    "hsv": {
        "id": "UP000009294",
        "strain": "17",
        "organism": "HSV-1 (HHV-1)",
        "taxon": 10299,
    },
}

UNIPROT_STREAM = (
    "https://rest.uniprot.org/uniprotkb/stream?compressed=false&format=tsv"
    "&fields=accession,gene_names,protein_name,length,organism_name,reviewed"
    "&query=proteome:{pid}"
)

GENERIC_NAMES = {
    "uncharacterized protein",
    "hypothetical protein",
    "protein",
}


def fetch_proteome(virus: str) -> Path:
    DATA.mkdir(parents=True, exist_ok=True)
    dest = DATA / f"{virus}_uniprot.tsv"
    if dest.exists() and dest.stat().st_size > 100:
        return dest
    pid = PROTEOMES[virus]["id"]
    url = UNIPROT_STREAM.format(pid=pid)
    print("fetch", virus, pid)
    urllib.request.urlretrieve(url, dest)
    return dest


def short_protein(name: str) -> str:
    return name.split("(EC")[0].split("(")[0].strip()


def assign_group(gene: str, protein: str) -> str:
    blob = f"{gene} {protein}".lower()
    for group, keys in GROUP_KEYWORDS:
        if any(k.lower() in blob for k in keys):
            return group
    if re.match(r"^(EBNA|LMP|LANA|ORF73|K1$|K15)", gene, re.I):
        return "latency"
    if re.match(r"^(BZLF|BRLF|ORF50|K8$)", gene, re.I):
        return "ie"
    return "other"


def load_rows(virus: str) -> list[dict]:
    path = fetch_proteome(virus)
    rows = []
    with path.open() as fh:
        for raw in csv.DictReader(fh, delimiter="\t"):
            gene = pick_gene(virus, raw["Entry"], raw.get("Gene Names") or "")
            protein = short_protein(raw["Protein names"])
            rows.append(
                {
                    "virus": virus,
                    "id": gene,
                    "gene": gene,
                    "uniprot": raw["Entry"],
                    "proteinName": protein,
                    "length": int(raw["Length"]),
                    "strain": PROTEOMES[virus]["strain"],
                    "reviewed": raw.get("Reviewed") == "reviewed",
                    "geneNames": raw.get("Gene Names") or "",
                }
            )
    return rows


def ensure_unique_ids(rows: list[dict]) -> None:
    seen: dict[str, dict] = {}
    for row in rows:
        gene = row["id"]
        if gene not in seen:
            seen[gene] = row
            continue
        row["id"] = f"{gene}_{row['uniprot']}"
        row["gene"] = row["id"]
        print("disambiguate", row["virus"], seen[gene]["uniprot"], "vs", row["uniprot"], "->", row["id"])


def index_by_id(rows: list[dict]) -> dict[str, dict]:
    out = {}
    for row in rows:
        out[row["id"]] = row
        out[row["id"].upper()] = row
    return out


def protein_name_edges(by_virus: dict[str, list[dict]]) -> list[tuple]:
    buckets: dict[str, dict[str, dict]] = defaultdict(dict)
    for virus, rows in by_virus.items():
        for row in rows:
            key = row["proteinName"].lower()
            if key in GENERIC_NAMES or len(key) < 8:
                continue
            buckets[key][virus] = row
    edges = []
    for name, members in buckets.items():
        if len(members) < 2:
            continue
        edges.append(
            (
                members.get("ebv", {}).get("id") if "ebv" in members else None,
                members.get("kshv", {}).get("id") if "kshv" in members else None,
                members.get("hsv", {}).get("id") if "hsv" in members else None,
                assign_group(
                    next(iter(members.values()))["id"],
                    next(iter(members.values()))["proteinName"],
                ),
                f"UniProt recommended name identity: {name}",
            )
        )
    return edges


def components(edges: list[tuple]) -> list[dict[str, str]]:
    parent: dict[tuple[str, str], tuple[str, str]] = {}

    def key(virus: str, gene: str) -> tuple[str, str]:
        return (virus, gene)

    def find(item):
        parent.setdefault(item, item)
        if parent[item] != item:
            parent[item] = find(parent[item])
        return parent[item]

    def union(a, b):
        ra, rb = find(a), find(b)
        if ra != rb:
            parent[rb] = ra

    nodes = []
    for ebv, kshv, hsv, _group, _src in edges:
        trio = []
        if ebv:
            trio.append(key("ebv", ebv))
        if kshv:
            trio.append(key("kshv", kshv))
        if hsv:
            trio.append(key("hsv", hsv))
        nodes.extend(trio)
        for i in range(1, len(trio)):
            union(trio[0], trio[i])
    groups: dict[tuple, dict[str, str]] = defaultdict(dict)
    for node in nodes:
        root = find(node)
        groups[root][node[0]] = node[1]
    return list(groups.values())


def trio_id_for(members: dict[str, str]) -> str:
    return members.get("ebv") or members.get("kshv") or members.get("hsv")


def has_core_guess(row: dict, members: dict[str, str]) -> bool:
    if row["id"] in LITERATURE_CORES:
        return True
    if row["length"] < 180:
        return False
    if len(members) >= 2 and row["group"] in {
        "replication",
        "nucleotide",
        "capsid",
        "envelope",
        "tegument",
    }:
        return True
    return False


def main() -> None:
    by_virus = {virus: load_rows(virus) for virus in PROTEOMES}
    for rows in by_virus.values():
        ensure_unique_ids(rows)
    idx = {virus: index_by_id(rows) for virus, rows in by_virus.items()}

    edges = protein_name_edges(by_virus)
    for ebv, kshv, hsv, group, src in EXTRA_TRIADS:
        def resolve(virus, gene):
            if not gene:
                return None
            row = idx[virus].get(gene) or idx[virus].get(gene.upper())
            return row["id"] if row else None

        resolved = (resolve("ebv", ebv), resolve("kshv", kshv), resolve("hsv", hsv), group, src)
        if sum(1 for x in resolved[:3] if x) < 2:
            print("skip extra triad, missing UniProt row:", ebv, kshv, hsv)
            continue
        edges.append(resolved)

    groups = components(edges)
    gene_to_members: dict[tuple[str, str], dict[str, str]] = {}
    gene_to_source: dict[tuple[str, str], str] = {}
    for ebv, kshv, hsv, group, src in edges:
        members = {k: v for k, v in (("ebv", ebv), ("kshv", kshv), ("hsv", hsv)) if v}
        for virus, gene in members.items():
            gene_to_members[(virus, gene)] = members
            gene_to_source[(virus, gene)] = src

    genes = []
    trios_map: dict[str, dict] = {}
    for virus, rows in by_virus.items():
        for row in rows:
            members = gene_to_members.get((virus, row["id"]), {virus: row["id"]})
            tid = trio_id_for(members)
            group = assign_group(row["gene"], row["proteinName"])
            # prefer curated extra-triad group when present
            for ebv, kshv, hsv, g, _src in EXTRA_TRIADS:
                if row["id"] in {ebv, kshv, hsv}:
                    group = g
                    break
            row = {
                **row,
                "group": group,
                "homologs": members,
                "hasCore": False,
                "annotation": "literature" if row["id"] in LOCKED else "uniprot",
                "ligands": LIGANDS.get(row["id"], []),
                "locked": row["id"] in LOCKED,
                "trioId": tid,
                "homologSource": gene_to_source.get((virus, row["id"])),
            }
            if row["id"] in LITERATURE_CORES:
                row["core"] = LITERATURE_CORES[row["id"]]
            row["hasCore"] = has_core_guess(row, members)
            genes.append(row)
            trios_map.setdefault(
                tid,
                {
                    "id": tid,
                    "members": members,
                    "locked": any(g in LOCKED for g in members.values()),
                    "hasCore": row["hasCore"],
                    "group": group,
                    "source": row.get("homologSource"),
                },
            )

    # Keep literature-pass flags, cores, and ligands if catalog.json already exists.
    previous = {}
    if OUT.joinpath("catalog.json").exists():
        try:
            previous = {
                g["id"]: g
                for g in json.loads(OUT.joinpath("catalog.json").read_text()).get("genes")
                or []
            }
        except Exception:
            previous = {}
    for row in genes:
        old = previous.get(row["id"]) or {}
        if old.get("annotation") == "literature":
            row["annotation"] = "literature"
            row["hasCore"] = old.get("hasCore", row["hasCore"])
            row["ligands"] = old.get("ligands", row["ligands"])
            if old.get("core"):
                row["core"] = old["core"]

    genes.sort(key=lambda g: (g["virus"], g["gene"]))
    trios = sorted(trios_map.values(), key=lambda t: t["id"])

    payload = {
        "generated": datetime.now(timezone.utc).strftime("%Y-%m-%dT%H:%M:%SZ"),
        "proteomes": PROTEOMES,
        "homolog_source": (
            "ViralZone capsid/glycoprotein/tegument tables; identical UniProt "
            "recommended names (HAMAP); Kuny 2010 CHPKs (PMC2936540). Not BLAST. "
            "EBNA1 and LANA/ORF73 are listed as unique genes (not overlaid)."
        ),
        "counts": {
            "ebv": sum(1 for g in genes if g["virus"] == "ebv"),
            "kshv": sum(1 for g in genes if g["virus"] == "kshv"),
            "hsv": sum(1 for g in genes if g["virus"] == "hsv"),
            "trios": len(trios),
            "with_homolog": sum(1 for g in genes if len(g["homologs"]) > 1),
        },
        "genes": genes,
        "trios": trios,
    }
    OUT.mkdir(parents=True, exist_ok=True)
    dest = OUT / "catalog.json"
    dest.write_text(json.dumps(payload, indent=2) + "\n")
    print(
        "wrote",
        dest,
        payload["counts"],
        "locked",
        [t["id"] for t in trios if t["locked"]],
    )


if __name__ == "__main__":
    main()
