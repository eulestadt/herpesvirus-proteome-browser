"""Run MAFFT L-INS-i with the portable binary if system mafft is missing."""

from __future__ import annotations

import os
import shutil
import subprocess
from pathlib import Path

ROOT = Path(__file__).resolve().parent.parent
PORTABLE = Path("/tmp/mafft-linux64/mafftdir")


def mafft_env() -> dict[str, str]:
    env = os.environ.copy()
    if (PORTABLE / "bin" / "mafft").exists():
        env["PATH"] = str(PORTABLE / "bin") + os.pathsep + env.get("PATH", "")
        env["MAFFT_BINARIES"] = str(PORTABLE / "libexec")
    return env


def mafft_bin() -> str:
    env = mafft_env()
    found = shutil.which("mafft", path=env["PATH"])
    if not found:
        raise SystemExit(
            "mafft not on PATH. Install it, or unpack "
            "https://mafft.cbrc.jp/alignment/software/mafft-7.526-linux.tgz "
            "to /tmp/mafft-linux64"
        )
    return found


def align(fasta: Path, afa: Path) -> None:
    afa.parent.mkdir(parents=True, exist_ok=True)
    cmd = [
        mafft_bin(),
        "--amino",
        "--localpair",
        "--maxiterate",
        "1000",
        str(fasta),
    ]
    with afa.open("w") as out:
        proc = subprocess.run(
            cmd,
            stdout=out,
            stderr=subprocess.PIPE,
            env=mafft_env(),
            text=True,
            check=False,
        )
    if proc.returncode != 0 or afa.stat().st_size == 0:
        raise SystemExit(f"mafft failed ({proc.returncode}): {proc.stderr[-2000:]}")
