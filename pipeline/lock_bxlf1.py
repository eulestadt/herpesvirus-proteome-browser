#!/usr/bin/env python3
"""Copy the locked BXLF1 overlay from the TK browser. Do not Kabsch it again."""

from __future__ import annotations

import json
import shutil
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
TRIOS = ROOT / "public" / "data" / "trios"
STRUCT = ROOT / "public" / "structures" / "BXLF1"
WORK = ROOT / "pipeline" / "work" / "BXLF1"

TK_CANDIDATES = [
    Path("/workspace"),
    Path("/agent/repos/ebv-tk-browser"),
    ROOT.parent / "ebv-tk-browser",
]


def find_tk() -> Path:
    for base in TK_CANDIDATES:
        if (base / "public" / "structures" / "ebv.pdb").exists() and (
            base / "public" / "data" / "viewer.json"
        ).exists():
            return base
    raise SystemExit(
        "Cannot find eulestadt/ebv-tk-browser overlay PDBs. Clone it next to this repo."
    )


def main() -> None:
    tk = find_tk()
    STRUCT.mkdir(parents=True, exist_ok=True)
    WORK.mkdir(parents=True, exist_ok=True)
    copies = {
        tk / "public" / "structures" / "ebv.pdb": STRUCT / "priority.pdb",
        tk / "public" / "structures" / "kshv_on_ebv.pdb": STRUCT / "homolog_kshv.pdb",
        tk / "public" / "structures" / "hsv_on_ebv.pdb": STRUCT / "homolog_hsv.pdb",
        tk / "public" / "structures" / "thymidine.pdb": STRUCT / "thymidine.pdb",
        tk / "public" / "structures" / "adp.pdb": STRUCT / "adp.pdb",
    }
    afa = tk / "tk_structure" / "data" / "herpes_tk_mafft.afa"
    if afa.exists():
        copies[afa] = WORK / "msa.afa"
    for src, dest in copies.items():
        if not src.exists():
            print("missing", src)
            continue
        dest.parent.mkdir(parents=True, exist_ok=True)
        shutil.copy2(src, dest)
        print("copied", src.name, "->", dest.relative_to(ROOT))

    viewer = json.loads((tk / "public" / "data" / "viewer.json").read_text())
    proteins = viewer["proteins"]
    proteins["ebv"]["pdb"] = "/structures/BXLF1/priority.pdb"
    proteins["kshv"]["pdb"] = "/structures/BXLF1/homolog_kshv.pdb"
    proteins["hsv"]["pdb"] = "/structures/BXLF1/homolog_hsv.pdb"
    if viewer.get("ligand"):
        viewer["ligand"]["pdb"] = "/structures/BXLF1/thymidine.pdb"
    ligands = viewer.get("ligands") or {}
    if "thymidine" in ligands:
        ligands["thymidine"]["pdb"] = "/structures/BXLF1/thymidine.pdb"
    if "atp" in ligands:
        ligands["atp"]["pdb"] = "/structures/BXLF1/adp.pdb"
    viewer["trioId"] = "BXLF1"
    viewer["priority"] = "ebv"
    viewer["locked"] = True
    for seg in viewer.get("segments") or []:
        seg.setdefault("confidence", "literature")
    TRIOS.mkdir(parents=True, exist_ok=True)
    dest = TRIOS / "BXLF1.json"
    dest.write_text(json.dumps(viewer, separators=(",", ":")))

    fit = {
        "trioId": "BXLF1",
        "priority": "ebv",
        "core": viewer["fit"]["core"],
        "coreSource": "literature",
        "locked": True,
        "homologs": {
            "kshv": viewer["fit"]["kshv"],
            "hsv": viewer["fit"]["hsv"],
        },
        "note": viewer["fit"]["note"],
        "copiedFrom": "eulestadt/ebv-tk-browser public/structures (not recomputed)",
    }
    (WORK / "fit.json").write_text(json.dumps(fit, indent=2) + "\n")
    print(
        "wrote",
        dest,
        "KSHV",
        viewer["fit"]["kshv"],
        "HSV",
        viewer["fit"]["hsv"],
        dest.stat().st_size,
        "bytes",
    )
    k, h = viewer["fit"]["kshv"], viewer["fit"]["hsv"]
    if abs(k["rmsd"] - 0.93) > 0.05 or abs(k["n"] - 263) > 5:
        raise SystemExit(f"BXLF1 KSHV fit drifted: {k}")
    if abs(h["rmsd"] - 1.44) > 0.05 or abs(h["n"] - 170) > 5:
        raise SystemExit(f"BXLF1 HSV fit drifted: {h}")


if __name__ == "__main__":
    main()
