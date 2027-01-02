#!/usr/bin/env python3
"""MSA, core Kabsch, UniProt/pLDDT sections, overlay PDBs, trios/{id}.json.

Never overwrites a locked trio's overlay PDBs (BXLF1). Use lock_bxlf1.py for that copy.
Does not write function sentences.
Never overwrites a literature annotation file under annotations/.
"""

from __future__ import annotations

import argparse
import gzip
import json
import urllib.request
from pathlib import Path

import numpy as np
from Bio import AlignIO, SeqIO
from Bio.Seq import Seq
from Bio.SeqRecord import SeqRecord

from pipeline.geometry import (
    apply_transform,
    blosum,
    ca_of,
    iterative_fit,
    load_resmap,
    plddt_of,
    reason_for,
    save_pdb,
    similar,
)
from pipeline.homologs import LOCKED
from pipeline.mafft_wrap import align as mafft_align

ROOT = Path(__file__).resolve().parent.parent
CATALOG = ROOT / "public" / "data" / "catalog.json"
TRIOS = ROOT / "public" / "data" / "trios"
STRUCT = ROOT / "public" / "structures"
WORK = ROOT / "pipeline" / "work"
CACHE = ROOT / "pipeline" / "cache"
UNIPROT_FASTA = "https://rest.uniprot.org/uniprotkb/{acc}.fasta"
UNIPROT_JSON = "https://rest.uniprot.org/uniprotkb/{acc}.json"
AF_URLS = [
    "https://alphafold.ebi.ac.uk/files/AF-{acc}-F1-model_v4.pdb",
    "https://alphafold.ebi.ac.uk/files/AF-{acc}-F1-model_v6.pdb",
]

VIRUS_ORDER = ("ebv", "kshv", "hsv")
COLORS = [
    "#C47A3A",
    "#6B3FA0",
    "#1F6F8B",
    "#1A6B4A",
    "#C43A3A",
    "#8A3A6A",
    "#3A6A8A",
    "#B07A1A",
    "#2A7A6E",
    "#4A5A7A",
]


def load_catalog() -> dict:
    if not CATALOG.exists():
        raise SystemExit("catalog.json missing — run python3 -m pipeline.build_catalog")
    return json.loads(CATALOG.read_text())


def gene_row(catalog: dict, gene_id: str) -> dict:
    hits = [g for g in catalog["genes"] if g["id"] == gene_id or g["gene"] == gene_id]
    if not hits:
        raise SystemExit(f"unknown gene {gene_id}")
    # prefer EBV row when several viruses share the display id (should not happen)
    hits.sort(key=lambda g: VIRUS_ORDER.index(g["virus"]))
    return hits[0]


def trio_members(catalog: dict, gene_id: str) -> dict[str, dict]:
    row = gene_row(catalog, gene_id)
    members = {}
    for virus, gid in row["homologs"].items():
        match = next(
            (g for g in catalog["genes"] if g["virus"] == virus and g["id"] == gid),
            None,
        )
        if match:
            members[virus] = match
    return members


UA = "herpesvirus-proteome-browser/0.1 (https://github.com/eulestadt/herpesvirus-proteome-browser)"


def download(url: str, dest: Path, min_size: int = 40) -> bool:
    dest.parent.mkdir(parents=True, exist_ok=True)
    if dest.exists() and dest.stat().st_size >= min_size:
        return True
    try:
        req = urllib.request.Request(url, headers={"User-Agent": UA})
        with urllib.request.urlopen(req, timeout=120) as resp:
            dest.write_bytes(resp.read())
        return dest.exists() and dest.stat().st_size >= min_size
    except Exception as exc:
        print("download failed", url, exc)
        if dest.exists():
            dest.unlink()
        return False


def fetch_fasta(acc: str) -> str:
    path = CACHE / "fasta" / f"{acc}.fasta"
    if not download(UNIPROT_FASTA.format(acc=acc), path):
        raise SystemExit(f"no FASTA for {acc}")
    rec = next(SeqIO.parse(path, "fasta"))
    return str(rec.seq).replace("U", "C")


def fetch_uniprot(acc: str) -> dict:
    path = CACHE / "uniprot" / f"{acc}.json"
    if not download(UNIPROT_JSON.format(acc=acc), path):
        return {}
    return json.loads(path.read_text())


def _af_matches_fasta(path: Path, acc: str) -> bool:
    fasta = CACHE / "fasta" / f"{acc}.fasta"
    if not path.exists() or path.stat().st_size <= 500:
        return False
    if not fasta.exists():
        return True
    seq = "".join(
        line.strip()
        for line in fasta.read_text().splitlines()
        if line and not line.startswith(">")
    ).replace("U", "C")
    residues = sum(
        1
        for line in path.read_text().splitlines()
        if line.startswith("ATOM") and line[12:16].strip() == "CA"
    )
    return residues == len(seq)


def fetch_af(acc: str) -> Path | None:
    dest = CACHE / "af" / f"AF-{acc}.pdb"
    if dest.exists() and dest.stat().st_size > 500 and _af_matches_fasta(dest, acc):
        return dest
    api_path = CACHE / "afmeta" / f"{acc}.json"
    if not download(f"https://alphafold.ebi.ac.uk/api/prediction/{acc}", api_path):
        return None
    fasta = CACHE / "fasta" / f"{acc}.fasta"
    want = ""
    if fasta.exists():
        want = "".join(
            line.strip()
            for line in fasta.read_text().splitlines()
            if line and not line.startswith(">")
        ).replace("U", "C")
    pdb_url = None
    try:
        meta = json.loads(api_path.read_text()) or []
        chosen = None
        for row in meta:
            seq = (row.get("uniprotSequence") or "").replace("U", "C")
            start = row.get("uniprotStart") or row.get("sequenceStart") or 1
            if want and seq == want and int(start) == 1:
                chosen = row
                break
        if chosen is None and meta:
            # Prefer a full-length model over an isoform fragment.
            chosen = max(
                meta,
                key=lambda row: len(row.get("uniprotSequence") or ""),
            )
        pdb_url = chosen.get("pdbUrl") if chosen else None
    except Exception:
        pdb_url = None
    if dest.exists():
        dest.unlink()
    if pdb_url and download(pdb_url, dest):
        raw = dest.read_bytes()
        if raw[:2] == b"\x1f\x8b":
            dest.write_bytes(gzip.decompress(raw))
        return dest
    for template in AF_URLS:
        if download(template.format(acc=acc), dest):
            return dest
    return None


def fasta_id(virus: str, row: dict) -> str:
    gene = str(row["id"]).replace("/", "-").replace(" ", "")
    return f"{virus}_{gene}_{row['uniprot']}"


def write_seqs_fasta(members: dict[str, dict], seqs: dict[str, str], path: Path) -> None:
    recs = []
    for virus in VIRUS_ORDER:
        if virus not in members:
            continue
        recs.append(
            SeqRecord(
                Seq(seqs[virus]),
                id=fasta_id(virus, members[virus]),
                description="",
            )
        )
    path.parent.mkdir(parents=True, exist_ok=True)
    SeqIO.write(recs, path, "fasta")


def alignment_maps(afa: Path, rec_ids: dict[str, str]):
    aln = AlignIO.read(afa, "fasta")
    records = {rec.id: str(rec.seq) for rec in aln}
    maps, gapped = {}, {}
    for virus, rid in rec_ids.items():
        seq = records[rid]
        pos = []
        i = 0
        for char in seq:
            if char == "-":
                pos.append(None)
            else:
                pos.append(i)
                i += 1
        maps[virus] = pos
        gapped[virus] = seq
    return aln.get_alignment_length(), maps, gapped


def column_of(index_map, residue_1based: int) -> int:
    target = residue_1based - 1
    for col, idx in enumerate(index_map):
        if idx == target:
            return col
    raise KeyError(residue_1based)


def plddt_island(plddt: dict[int, float], min_len=60, cutoff=70.0) -> tuple[int, int] | None:
    if not plddt:
        return None
    lo, hi = min(plddt), max(plddt)
    best = None
    start = None
    for n in range(lo, hi + 2):
        ok = plddt.get(n, 0) >= cutoff
        if ok and start is None:
            start = n
        if (not ok or n == hi + 1) and start is not None:
            end = n - 1
            if end - start + 1 >= min_len:
                if best is None or (end - start) > (best[1] - best[0]):
                    best = (start, end)
            start = None
    return best


def uniprot_features(entry: dict) -> list[dict]:
    feats = []
    wanted = {
        "Domain",
        "Motif",
        "Binding site",
        "Zinc finger",
        "Transmembrane",
        "Signal",
        "Coiled coil",
        "Repeat",
        "Region",
        "Active site",
        "Nucleotide binding",
    }
    for feat in entry.get("features") or []:
        kind = feat.get("type")
        if kind not in wanted:
            continue
        loc = feat.get("location") or {}
        start = (loc.get("start") or {}).get("value")
        end = (loc.get("end") or {}).get("value")
        if not start or not end:
            continue
        desc = feat.get("description") or kind
        feats.append({"start": int(start), "end": int(end), "kind": kind, "title": desc})
    feats.sort(key=lambda f: (f["start"], f["end"]))
    return feats


def merge_sections(priority_len: int, features: list[dict], island: tuple[int, int] | None) -> list[dict]:
    """Cover 1..N with UniProt features, filling gaps as predicted scaffold."""
    covered = []
    for feat in features:
        if feat["end"] < 1 or feat["start"] > priority_len:
            continue
        covered.append(
            {
                "id": f"up-{feat['kind'][:3].lower()}-{feat['start']}",
                "title": f"{feat['kind']}: {feat['title']}"[:80],
                "group": "uniprot",
                "start": max(1, feat["start"]),
                "end": min(priority_len, feat["end"]),
                "confidence": "uniprot",
            }
        )
    # fill uncovered residues
    tagged = [False] * (priority_len + 1)
    for seg in covered:
        for n in range(seg["start"], seg["end"] + 1):
            tagged[n] = True
    n = 1
    gap_i = 0
    while n <= priority_len:
        if tagged[n]:
            n += 1
            continue
        start = n
        while n <= priority_len and not tagged[n]:
            n += 1
        end = n - 1
        gap_i += 1
        title = "Unannotated stretch"
        conf = "predicted"
        if island and start <= island[0] <= end:
            title = f"High-pLDDT island {island[0]}–{island[1]} (predicted core)"
        covered.append(
            {
                "id": f"gap-{gap_i}",
                "title": title,
                "group": "predicted",
                "start": start,
                "end": end,
                "confidence": conf,
            }
        )
    covered.sort(key=lambda s: (s["start"], -s["end"]))
    # nested UniProt motifs can overlap; keep them. Gaps already exclude them.
    return covered


def window_stats(priority: str, start: int, end: int, maps, gapped, partner: str):
    first = column_of(maps[priority], start)
    last = column_of(maps[priority], end)
    compared = identical = sim = 0
    partner_res = []
    radical = []
    inserts = 0
    for col in range(first, last + 1):
        ei = maps[priority][col]
        pi = maps[partner][col]
        if ei is None and pi is not None:
            inserts += 1
            continue
        if ei is None or pi is None:
            continue
        a = gapped[priority][col]
        b = gapped[partner][col]
        compared += 1
        partner_res.append(pi + 1)
        if a == b:
            identical += 1
            sim += 1
            continue
        if similar(a, b):
            sim += 1
        radical.append(
            {
                "ebv": ei + 1 if priority == "ebv" else None,
                "priority": ei + 1,
                "priorityAa": a,
                "partner": pi + 1,
                "partnerAa": b,
                "score": blosum(a, b),
                "reason": reason_for(a, b),
            }
        )
        # TK-shaped keys when priority is EBV
        radical[-1]["ebv"] = ei + 1
        radical[-1]["ebvAa"] = a
    radical.sort(key=lambda r: (r["priority"], r["score"]))
    identity = round(100 * identical / compared, 1) if compared else None
    similarity = round(100 * sim / compared, 1) if compared else None
    rng = [min(partner_res), max(partner_res)] if partner_res else None
    return {
        "n": compared,
        "identity": identity,
        "similarity": similarity,
        "inserts": inserts,
        "residues": partner_res,
        "range": rng,
        "radical": radical,
    }


def paired_core(priority_res, other_res, maps, priority, other, core_lo, core_hi):
    mobile, target, seed = [], [], []
    for n in range(core_lo, core_hi + 1):
        if n not in priority_res:
            continue
        col = column_of(maps[priority], n)
        oi = maps[other][col]
        if oi is None:
            continue
        on = oi + 1
        if on not in other_res:
            continue
        mobile.append(ca_of(other_res[on]))
        target.append(ca_of(priority_res[n]))
        seed.append(plddt_of(priority_res[n]) >= 70 and plddt_of(other_res[on]) >= 70)
    if len(mobile) < 3:
        return None
    return np.asarray(mobile), np.asarray(target), np.asarray(seed, dtype=bool)


def partner_at(maps, gapped, key, col: int):
    idx = maps[key][col]
    if idx is None:
        return None
    return idx + 1, gapped[key][col]


def build_one(catalog: dict, gene_id: str, force: bool = False) -> None:
    members = trio_members(catalog, gene_id)
    trio_id = gene_row(catalog, gene_id)["trioId"]
    if trio_id in LOCKED and not force:
        raise SystemExit(
            f"{trio_id} is locked. Copy it with python3 -m pipeline.lock_bxlf1; "
            "refusing to overwrite overlay PDBs."
        )

    priority = "ebv" if "ebv" in members else ("kshv" if "kshv" in members else "hsv")
    work = WORK / trio_id
    work.mkdir(parents=True, exist_ok=True)
    struct = STRUCT / trio_id
    struct.mkdir(parents=True, exist_ok=True)

    seqs, af_paths, uni = {}, {}, {}
    for virus, row in members.items():
        seqs[virus] = fetch_fasta(row["uniprot"])
        if len(seqs[virus]) != row["length"]:
            print(
                "length mismatch",
                virus,
                row["id"],
                "uniprot table",
                row["length"],
                "fasta",
                len(seqs[virus]),
            )
        af_paths[virus] = fetch_af(row["uniprot"])
        if af_paths[virus] is None:
            print("no AlphaFold model", virus, row["uniprot"])
        uni[virus] = fetch_uniprot(row["uniprot"])

    rec_ids = {virus: fasta_id(virus, members[virus]) for virus in members}
    fasta = work / "seqs.fasta"
    write_seqs_fasta(members, seqs, fasta)
    maps = gapped = None
    if len(members) >= 2:
        afa = work / "msa.afa"
        mafft_align(fasta, afa)
        _, maps, gapped = alignment_maps(afa, rec_ids)

    models = {}
    for virus, path in af_paths.items():
        if path is None:
            continue
        models[virus] = load_resmap(path)

    priority_plddt = {}
    if priority in models:
        _, res = models[priority]
        priority_plddt = {n: plddt_of(r) for n, r in res.items()}
    island = plddt_island(priority_plddt)
    core = members[priority].get("core")
    if core:
        core_lo, core_hi = core
    elif island:
        core_lo, core_hi = island
    else:
        core_lo = core_hi = None

    fit_out = {
        "trioId": trio_id,
        "priority": priority,
        "core": [core_lo, core_hi] if core_lo else None,
        "coreSource": "literature" if members[priority].get("core") else ("plddt_island" if island else None),
        "homologs": {},
        "note": None,
    }

    pdb_paths = {}
    if priority in models:
        save_pdb(models[priority][0], struct / "priority.pdb")
        pdb_paths[priority] = f"/structures/{trio_id}/priority.pdb"

    if core_lo and maps is not None and priority in models:
        _, pref = models[priority]
        for virus in members:
            if virus == priority or virus not in models:
                continue
            packed = paired_core(
                pref, models[virus][1], maps, priority, virus, core_lo, core_hi
            )
            if packed is None:
                fit_out["homologs"][virus] = {"n": 0, "rmsd": None, "error": "no paired Cα"}
                continue
            mobile, target, seed = packed
            fit = iterative_fit(mobile, target, seed)
            apply_transform(models[virus][0], fit["R"], fit["mc"], fit["tc"])
            out_name = f"homolog_{virus}.pdb"
            save_pdb(models[virus][0], struct / out_name)
            pdb_paths[virus] = f"/structures/{trio_id}/{out_name}"
            fit_out["homologs"][virus] = {
                "n": fit["core_n"],
                "rmsd": round(fit["core_rmsd"], 2) if fit["core_rmsd"] is not None else None,
            }
        fit_out["note"] = (
            f"Homolog AlphaFold models superimposed on {priority} {members[priority]['id']} "
            f"core {core_lo}–{core_hi} (Cα of MSA-paired residues, iterative 3.5 Å cutoff). "
            "Residues outside that window ride along in AlphaFold geometry."
        )
    else:
        fit_out["note"] = "No shared globular core — models are not overlaid."
        for virus in members:
            if virus != priority and virus in models:
                out_name = f"homolog_{virus}.pdb"
                save_pdb(models[virus][0], struct / out_name)
                pdb_paths[virus] = f"/structures/{trio_id}/{out_name}"

    (work / "fit.json").write_text(json.dumps(fit_out, indent=2) + "\n")

    features = uniprot_features(uni.get(priority) or {})
    sections = merge_sections(len(seqs[priority]), features, island)
    residue_segment = {}
    # last overlapping feature wins for residue→section; prefer motifs (shorter) later
    sections_by_span = sorted(sections, key=lambda s: (s["end"] - s["start"]), reverse=True)
    for i, seg in enumerate(sections_by_span):
        seg["color"] = COLORS[i % len(COLORS)]
        for n in range(seg["start"], seg["end"] + 1):
            residue_segment[n] = seg["id"]

    segments_out = []
    for seg in sorted(sections, key=lambda s: (s["start"], s["end"])):
        homology = {}
        ranges = {priority: [seg["start"], seg["end"]]}
        residues_by = {}
        if maps is not None:
            for virus in members:
                if virus == priority or virus not in maps:
                    continue
                try:
                    st = window_stats(priority, seg["start"], seg["end"], maps, gapped, virus)
                except KeyError as exc:
                    print("window_stats skip", virus, seg["id"], exc)
                    continue
                homology[virus] = {
                    "identity": st["identity"],
                    "similarity": st["similarity"],
                    "n": st["n"],
                    "inserts": st["inserts"],
                    "radical": st["radical"],
                }
                ranges[virus] = st["range"]
                residues_by[virus] = st["residues"]
        item = {
            "id": seg["id"],
            "title": seg["title"],
            "group": seg["group"],
            "color": seg["color"],
            "confidence": seg["confidence"],
            "function": "",
            "homologNote": "",
            "ebv": ranges.get("ebv"),
            "kshv": ranges.get("kshv"),
            "hsv": ranges.get("hsv"),
            "kshvResidues": residues_by.get("kshv", []),
            "hsvResidues": residues_by.get("hsv", []),
            "homology": {
                "kshv": homology.get("kshv", {"identity": None, "similarity": None, "n": 0, "inserts": 0, "radical": []}),
                "hsv": homology.get("hsv", {"identity": None, "similarity": None, "n": 0, "inserts": 0, "radical": []}),
            },
        }
        segments_out.append(item)

    plddt_maps = {}
    for virus, pair in models.items():
        plddt_maps[virus] = {n: plddt_of(r) for n, r in pair[1].items()}

    residues = []
    for n, aa in enumerate(seqs[priority], start=1):
        rec = {
            "i": n,
            "aa": aa,
            "plddt": round(plddt_maps.get(priority, {}).get(n, 0.0), 1),
            "segment": residue_segment.get(n) or (sections[0]["id"] if sections else "gap-1"),
            "kshv": None,
            "hsv": None,
        }
        if maps is not None:
            col = column_of(maps[priority], n)
            for virus in ("kshv", "hsv"):
                if virus not in members or virus not in maps:
                    continue
                pair = partner_at(maps, gapped, virus, col)

                def pack(p, vir):
                    if p is None:
                        return None
                    i, b = p
                    return {
                        "i": i,
                        "aa": b,
                        "plddt": round(plddt_maps.get(vir, {}).get(i, 0.0), 1),
                        "identical": aa == b,
                        "similar": similar(aa, b),
                        "score": blosum(aa, b),
                    }

                rec[virus] = pack(pair, virus)
        residues.append(rec)

    proteins = {}
    for virus, row in members.items():
        proteins[virus] = {
            "id": virus,
            "name": f"{virus.upper()} {row['id']}",
            "gene": row["id"],
            "uniprot": row["uniprot"],
            "length": len(seqs[virus]),
            "color": {"ebv": "#C9A227", "kshv": "#C0392B", "hsv": "#C084FC"}[virus],
            "pdb": pdb_paths.get(virus, ""),
        }

    viewer_fit = None
    if core_lo:
        viewer_fit = {
            "core": [core_lo, core_hi],
            "kshv": fit_out["homologs"].get("kshv", {"n": 0, "rmsd": None}),
            "hsv": fit_out["homologs"].get("hsv", {"n": 0, "rmsd": None}),
            "note": fit_out["note"],
        }

    payload = {
        "priority": priority,
        "trioId": trio_id,
        "proteins": proteins,
        "fit": viewer_fit,
        "sequences": seqs,
        "msa": gapped or {v: seqs[v] for v in seqs},
        "segments": segments_out,
        "residues": residues,
        "ligands": {},
        "sources": (
            "AlphaFold DB models (EBI) on UniProt accessions from proteomes "
            "UP000153037 / UP000000942 / UP000009294. MAFFT L-INS-i. "
            "Sections seeded from UniProt features and pLDDT islands; function text left empty."
        ),
    }
    TRIOS.mkdir(parents=True, exist_ok=True)
    dest = TRIOS / f"{trio_id}.json"
    if dest.exists():
        previous = json.loads(dest.read_text())
        if previous.get("annotation") == "literature":
            payload["segments"] = previous.get("segments") or payload["segments"]
            if previous.get("segmentsByPriority"):
                payload["segmentsByPriority"] = previous["segmentsByPriority"]
            payload["annotation"] = "literature"
            payload["hasCore"] = previous.get("hasCore", payload.get("hasCore"))
            payload["coreGroup"] = previous.get("coreGroup", "core")
            payload["ligands"] = previous.get("ligands") or {}
            payload["sources"] = previous.get("sources") or payload["sources"]
            if previous.get("fit") and payload.get("fit") and previous["fit"].get("note"):
                payload["fit"]["note"] = previous["fit"]["note"]
            old_seg = {r["i"]: r.get("segment") for r in previous.get("residues") or []}
            if len(old_seg) == len(payload["residues"]):
                for rec in payload["residues"]:
                    if rec["i"] in old_seg and old_seg[rec["i"]]:
                        rec["segment"] = old_seg[rec["i"]]
    dest.write_text(json.dumps(payload, separators=(",", ":")))
    print(
        "wrote",
        dest,
        "fit",
        json.dumps(fit_out["homologs"]),
        "core",
        fit_out["core"],
        "sections",
        len(segments_out),
        "pdbs",
        list(pdb_paths),
    )


def remaining_ids(catalog: dict) -> list[str]:
    done = {p.stem for p in TRIOS.glob("*.json")}
    ids = []
    for trio in catalog["trios"]:
        tid = trio["id"]
        if tid in done or tid in LOCKED:
            continue
        ids.append(tid)
    return ids


def main() -> None:
    parser = argparse.ArgumentParser()
    parser.add_argument("--gene", help="Catalog gene id (e.g. BGLF4, BALF5)")
    parser.add_argument("--genes", nargs="*", help="Several genes")
    parser.add_argument(
        "--remaining",
        action="store_true",
        help="Build every catalog trio that does not yet have public/data/trios/{id}.json",
    )
    parser.add_argument("--limit", type=int, default=0, help="Stop after N genes (0 = all)")
    parser.add_argument("--force", action="store_true", help="Allow overwriting a locked trio (do not use for BXLF1)")
    args = parser.parse_args()
    catalog = load_catalog()
    genes = []
    if args.gene:
        genes.append(args.gene)
    if args.genes:
        genes.extend(args.genes)
    if args.remaining:
        genes.extend(remaining_ids(catalog))
    if not genes:
        raise SystemExit("pass --gene BGLF4 or --remaining")
    if args.limit:
        genes = genes[: args.limit]
    failed = []
    for gene in genes:
        print("===", gene)
        try:
            build_one(catalog, gene, force=args.force)
        except SystemExit as exc:
            print("FAILED", gene, exc)
            failed.append((gene, str(exc)))
        except Exception as exc:
            print("FAILED", gene, type(exc).__name__, exc)
            failed.append((gene, f"{type(exc).__name__}: {exc}"))
    if failed:
        print("failures", len(failed))
        for gene, msg in failed:
            print(" -", gene, msg)
        raise SystemExit(1)


if __name__ == "__main__":
    main()
