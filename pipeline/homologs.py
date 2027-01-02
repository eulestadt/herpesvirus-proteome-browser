"""Curated homolog edges that UniProt recommended names do not already equate.

Sources (not BLAST):
- ViralZone tegument table https://viralzone.expasy.org/5636
- ViralZone capsid table https://viralzone.expasy.org/5796
- ViralZone glycoprotein table https://viralzone.expasy.org/5816
- Kuny et al. 2010 CHPK table (UL13 / BGLF4 / ORF36), PMC2936540
- UniProt recommended names that already match 1:1 are applied in build_catalog.py
- RTA BRLF1–ORF50 is gamma-only (no HSV-1 ortholog)
- EBNA1 and LANA/ORF73 are genome-maintenance analogs, NOT sequence orthologs — omitted
"""

from __future__ import annotations

# (ebv, kshv, hsv, group, source) — None if that virus has no ortholog.
EXTRA_TRIADS: list[tuple[str | None, str | None, str | None, str, str]] = [
    ("BGLF4", "ORF36", "UL13", "tegument", "ViralZone tegument; Kuny 2010 CHPK"),
    ("BMRF1", "ORF59", "UL42", "replication", "UniProt processivity factor; ViralZone replication fork"),
    ("BMLF1", "ORF57", "UL54", "ie", "UniProt ICP27 homolog / MTA"),
    ("BGLF5", "ORF37", "UL12", "nucleotide", "Shutoff alkaline exonuclease / HSV UL12 alkaline nuclease"),
    ("BFLF1", "ORF68", "UL32", "capsid", "UniProt packaging protein UL32 homolog"),
    ("BXRF1", "ORF20", "UL24", "other", "UniProt protein UL24 homolog"),
    ("BRLF1", "ORF50", None, "ie", "UniProt RTA; gammaherpesvirus-only"),
    ("BLLF3", "ORF54", "UL50", "nucleotide", "dUTPase (UniProt DUT); ViralZone marks UL50 alpha-wide, gammas keep DUT"),
]

# Literature core windows on the EBV (or singleton) sequence, 1-based inclusive.
LITERATURE_CORES: dict[str, list[int]] = {
    "BXLF1": [291, 561],
    # BALF3 MSA map of HSV-1 UL28 modeled Cα from PDB 6M5R chain B; homolog structure map, not an EBV crystal.
    # Envelope 2–679; internal unmapped gaps omitted from Kabsch.
    "BALF3": [2, 679],
    # BALF5 polymerase body: Narita 2015 / Rosemarie 2023 windows; HSV domain map is labeled homology.
    "BALF5": [88, 1013],
    # BMRF1 crystal construct 1–299 (Murayama 2009); C-terminal tail omitted from the fit.
    "BMRF1": [1, 299],
    # BLLF3 ordered crystal span (Tarbouriech 2005); motif V tail omitted from the fit.
    "BLLF3": [4, 256],
    # BKRF3 Géoui 2J8X chain A modeled Cα 26–255; residue 25 has no Cα. DBREF construct is 25–255.
    "BKRF3": [26, 255],
    # BcLF1 upper domain (Liu et al. 2020).
    "BcLF1": [484, 1042],
    # BALF4 3FVC chain A deposited Cα envelope 42–679 (Backovic 2009); gaps 72–74, 391–447, 544–549, 562–564, and 580–589 omitted from Kabsch.
    "BALF4": [42, 679],
    # BORF2 7RW6 modeled span (Shaban et al. 2022); 1–5 and 731–826 omitted.
    "BORF2": [6, 730],
    # BBLF4 MSA map of HSV-1 UL5 33–882; homolog structure map, not an EBV crystal.
    "BBLF4": [13, 809],
    # BSLF1 MSA map of HSV-1 UL52 15–1045 modeled in 9NQP; homolog structure map, not an EBV crystal.
    "BSLF1": [2, 835],
    # BXLF2 3PHF modeled ectodomain (Matsuura et al. 2010).
    "BXLF2": [20, 672],
    # BRLF1 Manet et al. 1991 dimerization window; no BRLF1 crystal exists.
    "BRLF1": [1, 232],
    # BALF2 NTD 9–981 from the Nicholls/Tolun/Brewster 9BYP annealing model; CTD omitted.
    "BALF2": [9, 981],
    # BGLF5 modeled crystal body in 2W45 (Buisson et al. 2009); residues 1–6 and 467–470 omitted.
    "BGLF5": [7, 466],
    # BPLF1 peptidase C76 41–258 (UniProt plus Whitehurst 2009 N-terminal DUB activity), not a crystal.
    "BPLF1": [41, 258],
    # BKRF2 / gL modeled body in the 3PHF gH/gL crystal (Matsuura et al. 2010).
    "BKRF2": [24, 131],
    # BORF1 trunk (Liu et al. 2020).
    "BORF1": [89, 228],
    # BDLF1 clamp plus trunk (Liu et al. 2020): Kabsch set 1–191 and 282–299.
    # Catalog stores [1, 191] because LITERATURE_CORES is one contiguous pair;
    # 1–299 would include embracing arm 192–281, which stays outside the fit.
    "BDLF1": [1, 191],
    # Buisson et al. 2002 1O6E chain A deposited Cα envelope 4–235; residues 1–3 have no Cα; gap 187–193 omitted from Kabsch.
    "BVRF2": [4, 235],
    # Li et al. 2020 7BQT chain A deposited Cα envelope 18–571; gaps 93–95 and 288–433 omitted from Kabsch.
    "BBRF1": [18, 571],
    # Li et al. 2020 7BQX chain C deposited Cα envelope 1–504; gaps omitted from Kabsch.
    "BGLF1": [1, 504],
    # Li et al. 2020 CATC upper-copy modeled N-terminal fragment; 7BQX chain G Cα 10–93.
    "BVRF1": [10, 93],
    # Thorsen et al. 2022 7T7I chain D deposited Cα span 77–318; 66–76 have no Cα.
    "BFLF2": [77, 318],
    # Thorsen et al. 2022 7T7I modeled NEC2 span on the complete chains; residue 195 has no deposited Cα.
    "BFRF1": [1, 194],
    # MSA map of HSV-1 UL54 241–512 / KSHV ORF57 crystal body.
    "BMLF1": [207, 478],
    # Didychuk et al. 2021 6XFA deposited Cα envelope 44–525; gaps 221–281 and 305–319 omitted from Kabsch.
    "BFLF1": [44, 525],
    # He et al. 2020 6LQN chain A deposited Cα envelope 17–277; gap 174–178 omitted from Kabsch. Residue 278 has no Cα.
    "BBRF2": [17, 277],
    # BOLF1 MSA map of HSV-1 UL37N PDB 5VYL modeled Cα; homolog structure map, not an EBV crystal.
    # Envelope 18–544; internal unmapped gaps omitted from Kabsch.
    "BOLF1": [18, 544],
    # BGRF1 MSA map of HSV-1 UL15 modeled Cα from PDB 6M5R chain A; homolog structure map, not an EBV crystal.
    # Envelope 24–685; internal unmapped gaps omitted from Kabsch.
    "BGRF1": [24, 685],
}

LOCKED = {"BXLF1"}

# Seated toggle ids from public/data/trios/*.json. Homolog genes list the same
# seated ids they display from the shared trio JSON. Homolog-virus complexes keep
# the existing seated id (hsv_zn, hsv_dna, orf46_dna, ...); this dict does not
# invent a homolog-specific crystal.
LIGANDS: dict[str, list[str]] = {
    "BXLF1": ["thymidine", "atp"],
    "ORF21": ["thymidine", "atp"],
    "UL23": ["thymidine", "atp"],
    "BLLF3": ["dump", "iminodutp"],
    "ORF54": ["dump", "iminodutp"],
    "UL50": ["dump", "iminodutp"],
    "BALF2": ["zinc", "ssdna", "hsv_zn", "hsv_ssdna"],
    "ORF6": ["zinc", "ssdna", "hsv_zn", "hsv_ssdna"],
    "UL29": ["zinc", "ssdna", "hsv_zn", "hsv_ssdna"],
    "BVRF2": ["isp"],
    "ORF17": ["isp"],
    "UL26": ["isp"],
    "ORF70": ["dump", "raltitrexed"],
    "BFLF1": ["zinc"],
    "ORF68": ["zinc"],
    "UL32": ["zinc"],
    "BFLF2": ["zinc"],
    "ORF69": ["zinc"],
    "UL31": ["zinc"],
    "BKRF3": ["ugi", "saugi", "orf46_dna", "orf46_saugi", "hsv_ura", "hsv_dna", "hsv_saugi", "hsv_p56"],
    "ORF46": ["ugi", "saugi", "orf46_dna", "orf46_saugi", "hsv_ura", "hsv_dna", "hsv_saugi", "hsv_p56"],
    "UL2": ["ugi", "saugi", "orf46_dna", "orf46_saugi", "hsv_ura", "hsv_dna", "hsv_saugi", "hsv_p56"],
    "BORF2": ["a3b"],
    "ORF61": ["a3b"],
    "UL39": ["a3b"],
    "BHRF1": ["bak", "bid", "puma"],
    "EBNA1": ["dna", "qx4"],
    "BZLF1": ["dna"],
    "ORF73": ["dna"],
    "BARF1": ["csf1"],
    "BBRF2": ["bsrf1"],
    "ORF42": ["bsrf1"],
    "UL7": ["bsrf1"],
    "ORF74": ["cxcl1"],
    "BLLF1": ["cr2"],
    "BMLF1": ["orf57_zn", "hsv_zn"],
    "ORF57": ["orf57_zn", "hsv_zn"],
    "UL54": ["orf57_zn", "hsv_zn"],
    "BZLF2": ["hladr1"],
    "BBLF4": ["hsv_dna"],
    "ORF44": ["hsv_dna"],
    "UL5": ["hsv_dna"],
    "ORF71": ["ikkg", "nemo"],
    "K3": ["zn"],
    "ORF16": ["bid", "puma"],
    "vIRF-1": ["dna"],
}

GROUP_KEYWORDS: list[tuple[str, tuple[str, ...]]] = [
    ("latency", ("nuclear antigen", "latent membrane", "lana", "ebna", "lmp", "vflip", "vcyclin")),
    ("immune", ("vIRF", "interferon", "chemokine", "complement", "MHC", "TAP", "K3", "K5", "K1", "K15")),
    ("ie", ("replication and transcription activator", "lytic switch", "immediate-early", "RTA", "BZLF")),
    ("nucleotide", ("thymidine kinase", "dUTPase", "ribonucleoside", "thymidylate", "UNG", "uracil")),
    ("replication", ("dna polymerase", "helicase", "primase", "dna-binding", "processivity", "origin-binding")),
    ("capsid", ("capsid", "portal", "terminase", "scaffolding", "triplex", "packaging")),
    ("envelope", ("envelope glycoprotein", "glycoprotein", "virion spike")),
    ("tegument", ("tegument", "envelopment protein", "deneddylase", "inner tegument")),
]
