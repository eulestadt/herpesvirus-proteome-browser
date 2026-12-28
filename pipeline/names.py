"""Locus-style gene ids from UniProt gene_names fields."""

from __future__ import annotations

import re

EBV_BAMHI = re.compile(
    r"\b(B[A-Za-z]{0,2}[RL]F[\dA-Z]+|EBNA-?(?:LP|[1-6])?|LMP[12]?|LF[12]|RPMS1|A73)\b"
)
KSHV_ORF = re.compile(r"\b(ORF\d+[A-Z]?|K\d+)\b", re.I)
HSV_UL_DOT = re.compile(r"\b((?:UL|US|RL|RS)\d+\.\d+)\b", re.I)
HSV_UL = re.compile(r"\b((?:UL|US|RL|RS)\d+[A-Z]?)\b", re.I)

# UniProt gene_names sometimes store only a protein synonym.
FORCE = {
    "P06491": "UL19",  # HSV-1 MCP
    "P08393": "RL2",  # ICP0
    "F5HDB7": "ORF47",  # KSHV gL
    "P90463": "ORF70",  # KSHV thymidylate synthase
}


def pick_gene(virus: str, accession: str, gene_names: str) -> str:
    if accession in FORCE:
        return FORCE[accession]
    names = gene_names or ""
    if virus == "ebv":
        m = EBV_BAMHI.search(names)
        if m:
            return m.group(1)
    elif virus == "kshv":
        m = KSHV_ORF.search(names)
        if m:
            return m.group(1).upper().replace("ORF", "ORF")
        m = re.search(r"\bORF(\d+[A-Z]?)\b", names, re.I)
        if m:
            return "ORF" + m.group(1).upper() if False else "ORF" + m.group(1)
        # "gL 47" → ORF47
        m = re.search(r"\b(\d{1,3}[A-Z]?)\b", names)
        if m and names.lower().startswith("g"):
            return "ORF" + m.group(1)
    elif virus == "hsv":
        m = HSV_UL_DOT.search(names) or HSV_UL.search(names)
        if m:
            return m.group(1).upper()
    tokens = names.split()
    return tokens[0] if tokens else accession
