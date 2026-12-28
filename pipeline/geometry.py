"""Shared scoring and rigid-body fit used by build_trio.py.

Kabsch / iterative 3.5 Å cutoff copied from
eulestadt/ebv-tk-browser tk_structure/build_viewer_data.py.
"""
from __future__ import annotations

import numpy as np
from Bio.Data.IUPACData import protein_letters_3to1
from Bio.PDB import PDBIO, PDBParser, Select

AA3 = {k.upper(): v for k, v in protein_letters_3to1.items()}

# BLOSUM62 scores used only for similarity (score > 0) and ranking substitutions.
BLOSUM62 = {
    ("A", "A"): 4, ("A", "R"): -1, ("A", "N"): -2, ("A", "D"): -2, ("A", "C"): 0,
    ("A", "Q"): -1, ("A", "E"): -1, ("A", "G"): 0, ("A", "H"): -2, ("A", "I"): -1,
    ("A", "L"): -1, ("A", "K"): -1, ("A", "M"): -1, ("A", "F"): -2, ("A", "P"): -1,
    ("A", "S"): 1, ("A", "T"): 0, ("A", "W"): -3, ("A", "Y"): -2, ("A", "V"): 0,
    ("R", "R"): 5, ("R", "N"): 0, ("R", "D"): -2, ("R", "C"): -3, ("R", "Q"): 1,
    ("R", "E"): 0, ("R", "G"): -2, ("R", "H"): 0, ("R", "I"): -3, ("R", "L"): -2,
    ("R", "K"): 2, ("R", "M"): -1, ("R", "F"): -3, ("R", "P"): -2, ("R", "S"): -1,
    ("R", "T"): -1, ("R", "W"): -3, ("R", "Y"): -2, ("R", "V"): -3,
    ("N", "N"): 6, ("N", "D"): 1, ("N", "C"): -3, ("N", "Q"): 0, ("N", "E"): 0,
    ("N", "G"): 0, ("N", "H"): 1, ("N", "I"): -3, ("N", "L"): -3, ("N", "K"): 0,
    ("N", "M"): -2, ("N", "F"): -3, ("N", "P"): -2, ("N", "S"): 1, ("N", "T"): 0,
    ("N", "W"): -4, ("N", "Y"): -2, ("N", "V"): -3,
    ("D", "D"): 6, ("D", "C"): -3, ("D", "Q"): 0, ("D", "E"): 2, ("D", "G"): -1,
    ("D", "H"): -1, ("D", "I"): -3, ("D", "L"): -4, ("D", "K"): -1, ("D", "M"): -3,
    ("D", "F"): -3, ("D", "P"): -1, ("D", "S"): 0, ("D", "T"): -1, ("D", "W"): -4,
    ("D", "Y"): -3, ("D", "V"): -3,
    ("C", "C"): 9, ("C", "Q"): -3, ("C", "E"): -4, ("C", "G"): -3, ("C", "H"): -3,
    ("C", "I"): -1, ("C", "L"): -1, ("C", "K"): -3, ("C", "M"): -1, ("C", "F"): -2,
    ("C", "P"): -3, ("C", "S"): -1, ("C", "T"): -1, ("C", "W"): -2, ("C", "Y"): -2,
    ("C", "V"): -1,
    ("Q", "Q"): 5, ("Q", "E"): 2, ("Q", "G"): -2, ("Q", "H"): 0, ("Q", "I"): -3,
    ("Q", "L"): -2, ("Q", "K"): 1, ("Q", "M"): 0, ("Q", "F"): -3, ("Q", "P"): -1,
    ("Q", "S"): 0, ("Q", "T"): -1, ("Q", "W"): -2, ("Q", "Y"): -1, ("Q", "V"): -2,
    ("E", "E"): 5, ("E", "G"): -2, ("E", "H"): 0, ("E", "I"): -3, ("E", "L"): -3,
    ("E", "K"): 1, ("E", "M"): -2, ("E", "F"): -3, ("E", "P"): -1, ("E", "S"): 0,
    ("E", "T"): -1, ("E", "W"): -3, ("E", "Y"): -2, ("E", "V"): -2,
    ("G", "G"): 6, ("G", "H"): -2, ("G", "I"): -4, ("G", "L"): -4, ("G", "K"): -2,
    ("G", "M"): -3, ("G", "F"): -3, ("G", "P"): -2, ("G", "S"): 0, ("G", "T"): -2,
    ("G", "W"): -2, ("G", "Y"): -3, ("G", "V"): -3,
    ("H", "H"): 8, ("H", "I"): -3, ("H", "L"): -3, ("H", "K"): -1, ("H", "M"): -2,
    ("H", "F"): -1, ("H", "P"): -2, ("H", "S"): -1, ("H", "T"): -2, ("H", "W"): -2,
    ("H", "Y"): 2, ("H", "V"): -3,
    ("I", "I"): 4, ("I", "L"): 2, ("I", "K"): -3, ("I", "M"): 1, ("I", "F"): 0,
    ("I", "P"): -3, ("I", "S"): -2, ("I", "T"): -1, ("I", "W"): -3, ("I", "Y"): -1,
    ("I", "V"): 3,
    ("L", "L"): 4, ("L", "K"): -2, ("L", "M"): 2, ("L", "F"): 0, ("L", "P"): -3,
    ("L", "S"): -2, ("L", "T"): -1, ("L", "W"): -2, ("L", "Y"): -1, ("L", "V"): 1,
    ("K", "K"): 5, ("K", "M"): -1, ("K", "F"): -3, ("K", "P"): -1, ("K", "S"): 0,
    ("K", "T"): -1, ("K", "W"): -3, ("K", "Y"): -2, ("K", "V"): -2,
    ("M", "M"): 5, ("M", "F"): 0, ("M", "P"): -2, ("M", "S"): -1, ("M", "T"): -1,
    ("M", "W"): -1, ("M", "Y"): -1, ("M", "V"): 1,
    ("F", "F"): 6, ("F", "P"): -4, ("F", "S"): -2, ("F", "T"): -2, ("F", "W"): 1,
    ("F", "Y"): 3, ("F", "V"): -1,
    ("P", "P"): 7, ("P", "S"): -1, ("P", "T"): -1, ("P", "W"): -4, ("P", "Y"): -3,
    ("P", "V"): -2,
    ("S", "S"): 4, ("S", "T"): 1, ("S", "W"): -3, ("S", "Y"): -2, ("S", "V"): -2,
    ("T", "T"): 5, ("T", "W"): -2, ("T", "Y"): -2, ("T", "V"): 0,
    ("W", "W"): 11, ("W", "Y"): 2, ("W", "V"): -3,
    ("Y", "Y"): 7, ("Y", "V"): -1,
    ("V", "V"): 4,
}

ACIDIC = set("DE")
BASIC = set("KR")
AROMATIC = set("FWY")


def blosum(a: str, b: str) -> int:
    a, b = a.upper(), b.upper()
    if (a, b) in BLOSUM62:
        return BLOSUM62[(a, b)]
    if (b, a) in BLOSUM62:
        return BLOSUM62[(b, a)]
    return 0


def similar(a: str, b: str) -> bool:
    return a == b or blosum(a, b) > 0


def reason_for(a: str, b: str) -> str:
    bits = []
    if a == "P" and b != "P":
        bits.append("Pro lost")
    if b == "P" and a != "P":
        bits.append("Pro gained")
    if a == "G" and b != "G":
        bits.append("Gly lost")
    if b == "G" and a != "G":
        bits.append("Gly gained")
    if a == "C" and b != "C":
        bits.append("Cys lost")
    if b == "C" and a != "C":
        bits.append("Cys gained")
    if a in AROMATIC and b not in AROMATIC:
        bits.append("aromatic lost")
    if b in AROMATIC and a not in AROMATIC:
        bits.append("aromatic gained")
    if (a in ACIDIC and b in BASIC) or (a in BASIC and b in ACIDIC):
        bits.append("charge reversal")
    elif (a in ACIDIC | BASIC) and b not in ACIDIC | BASIC:
        bits.append("charge lost")
    elif (b in ACIDIC | BASIC) and a not in ACIDIC | BASIC:
        bits.append("charge gained")
    score = blosum(a, b)
    if not bits:
        if score <= 0:
            bits.append(f"BLOSUM62 {score}")
        else:
            bits.append(f"conservative, BLOSUM62 {score:+d}")
    else:
        bits.append(f"BLOSUM62 {score:+d}")
    return ", ".join(bits)


SEGMENTS = [
    {
        "id": "front",
        "title": "Front half — disordered N-terminal domain",
        "group": "front",
        "color": "#C47A3A",
        "ebv": [1, 243],
        "function": (
            "Not required for thymidine phosphorylation or for reaching the centriole. "
            "Expressed alone it stays in the cytoplasm. Removing it leaves kinase activity "
            "and still refuses GCV, ACV, and dC. Without it the C-terminus makes elongated "
            "blades instead of a tight ring (Gustafson 1998; Gill 2007)."
        ),
        "homologNote": (
            "KSHV has the gamma N-terminal domain (experimental cut 1–253) but a different "
            "job: polyproline 141–175 tethers a cytoplasmic network and Y65/Y85/Y120 are "
            "autophosphorylated. HSV has no such domain — only a short NLS."
        ),
    },
    {
        "id": "ptap",
        "title": "PTAP tetrapeptide inside the front half",
        "group": "front",
        "color": "#E09A48",
        "ebv": [123, 126],
        "function": (
            "Gill noted retroviral Gag PTAP binds TSG101, then treated EBV TK PTAP as an "
            "analogy, not a measured interaction. The whole 1–243 block is dispensable for "
            "kinase activity and insufficient for centriole targeting."
        ),
        "homologNote": "KSHV has PTVP, not PTAP. HSV has no aligned residues in this window.",
    },
    {
        "id": "approach",
        "title": "Approach to the address",
        "group": "address",
        "color": "#6B3FA0",
        "ebv": [244, 266],
        "function": (
            "Polypeptide context for RVPI, not ATP/thymidine contacts. Constructs beginning "
            "at 244 or 266 still reach the centriole; RVPI alone fills the whole cell. "
            "N-terminal end of Gill’s 244–270 strict-targeting fragment."
        ),
        "homologNote": (
            "Aligned KSHV 192–227 still sits inside KSHV’s N-terminal domain and was never "
            "tested as an address. Aligned HSV 23–28 is the start of the NLS."
        ),
    },
    {
        "id": "rvpi",
        "title": "RVPI — the four-codon address word",
        "group": "address",
        "color": "#8E3A9D",
        "ebv": [267, 270],
        "function": (
            "Necessary and not sufficient for centriolar targeting. Starting at 271 abolishes "
            "centrosomal localization. An RVPI–GFP fusion fills the whole cell. CeHV-15 keeps "
            "RVPI and is centrosomal (Gill 2007)."
        ),
        "homologNote": (
            "KSHV AVPV is sequence-similar, not a centriole signal. HSV LRPR is inside the NLS."
        ),
    },
    {
        "id": "hinge",
        "title": "Last approach to the ATP loop",
        "group": "address",
        "color": "#5C4A9A",
        "ebv": [271, 290],
        "function": (
            "Hinge into GAPGVGKT. Starting the chain here (losing RVPI) abolishes centrosomal "
            "localization. Not a measured ATP or thymidine contact."
        ),
        "homologNote": (
            "KSHV 232–259 crosses Gill’s 253/254 domain cut. HSV 33–55 is scaffold after the NLS."
        ),
    },
    {
        "id": "ploop",
        "title": "ATP loop / Site 1 (P-loop)",
        "group": "kinase",
        "color": "#1F6F8B",
        "ebv": [291, 298],
        "function": (
            "ATP-binding motif GAPGVGKT. G294V loses ATP binding; K297E/Q/R lose ATP binding; "
            "T298A binds ATP but is inactive — the hydroxyl is for chemistry, not holding ATP "
            "(Wu, Hsu & Chen 2005)."
        ),
        "homologNote": (
            "Shared phosphate cradle. KSHV G260/263/265V is the kinase-dead mutant. HSV His58 "
            "is the nucleoside-site brace where EBV has Pro293."
        ),
    },
    {
        "id": "connector",
        "title": "Chain between ATP loop and catalytic base",
        "group": "kinase",
        "color": "#2A7A6E",
        "ebv": [299, 315],
        "function": "Holds the P-loop relative to Glu317. No published EBV point mutants in this window.",
        "homologNote": "Aligned scaffold in all three. Not a named nucleoside-contact site.",
    },
    {
        "id": "base",
        "title": "Catalytic-base loop / Site 2",
        "group": "kinase",
        "color": "#1A6B4A",
        "ebv": [316, 324],
        "function": (
            "Glu317 ≡ HSV-1 Glu83, the predicted general base that deprotonates the 5′-OH "
            "(Wild 1997). No published EBV Glu317 mutant."
        ),
        "homologNote": "PEPM and the catalytic Glu are conserved. KSHV Glu287; HSV Glu83.",
    },
    {
        "id": "wall",
        "title": "Wall of the thymidine pocket",
        "group": "kinase",
        "color": "#3D7A3A",
        "ebv": [325, 354],
        "function": (
            "Approaches the base-contact residues. His334 occupies the HSV Tyr101 column "
            "(3′-OH hydrogen bond in 1VTK). Truncated EBV TK still refuses GCV/ACV/dC, so "
            "the refusal lives in the kinase, which includes this wall."
        ),
        "homologNote": (
            "HSV Tyr101 is not conserved as Tyr in EBV/KSHV — a candidate for why the gammas "
            "refuse acyclic GCV/ACV. That residue has not been swapped in EBV/KSHV."
        ),
    },
    {
        "id": "qmkf",
        "title": "Glutamine and the first face of the stack",
        "group": "kinase",
        "color": "#6A8F2A",
        "ebv": [355, 358],
        "function": (
            "Gln355 ≡ HSV Gln125. Phe358 ≡ HSV Met128. First place the thymidine site is "
            "chemically unlike HSV-1. Candidate contributor to the ~22 μM versus ~0.5 μM "
            "thymidine Km gap."
        ),
        "homologNote": "KSHV QNKF keeps the gamma Phe. HSV QITM uses Met128 as the sandwich face.",
    },
    {
        "id": "to-drh",
        "title": "Approach to the DRH motif",
        "group": "kinase",
        "color": "#8A8A2A",
        "ebv": [359, 390],
        "function": "β-strand approach to HDRHL. Scaffold only; no published EBV mutation here.",
        "homologNote": "Aligned β-approach in all three. Different loop geometry into DRH.",
    },
    {
        "id": "drh",
        "title": "HDRHL / Site 3 (Mg and the second phosphoryl)",
        "group": "kinase",
        "color": "#B07A1A",
        "ebv": [391, 395],
        "function": (
            "Asp392, Arg393, His394. Only D392E and R393H retain activity among Site 3 "
            "substitutions; His394 cannot be replaced (Wu 2004). Mg coordination and the "
            "second phosphoryl transfer (dTMP→dTDP)."
        ),
        "homologNote": (
            "DRH core conserved. EBV has His391 where HSV/KSHV have Phe. HSV FDRHP ends in Pro."
        ),
    },
    {
        "id": "turn",
        "title": "Loop into the stacking helix",
        "group": "kinase",
        "color": "#C45A2A",
        "ebv": [396, 400],
        "function": "Positions Phe402 on thymidine. No independent EBV mutant in LSASV.",
        "homologNote": "Short aligned turn. Aims the Site 4 aromatic in all three.",
    },
    {
        "id": "stack",
        "title": "Stacking helix / Site 4",
        "group": "kinase",
        "color": "#C43A3A",
        "ebv": [401, 406],
        "function": (
            "VFPLML. F402Y keeps full activity; F402S keeps ~60% and loses competitiveness of "
            "AZT, IdU, and L-form substrates versus thymidine (Wu 2004). Together with Phe358, "
            "this is where the narrow gamma analog list is written."
        ),
        "homologNote": (
            "Conserved Pro; stacking aromatic is Phe in EBV/KSHV and Tyr in HSV-1. Tyr’s extra "
            "OH changes nucleoside contacts even though F/Y is BLOSUM-similar."
        ),
    },
    {
        "id": "crossover",
        "title": "Crossing the domain to the lid",
        "group": "kinase",
        "color": "#A03A5A",
        "ebv": [407, 444],
        "function": "Fold connector from nucleoside half-site to phosphate half-site. No EBV mutants assigned here.",
        "homologNote": "Aligned fold in all three. HSV takes a different path to the lid.",
    },
    {
        "id": "lid",
        "title": "Arginine lid / Site 5",
        "group": "kinase",
        "color": "#8A3A6A",
        "ebv": [445, 455],
        "function": (
            "Adenylate-kinase-like phosphoryl lid (Arg445/449/451). Cannot be the centriole "
            "signal: the lid is shared, the ring is lymphocryptovirus-specific."
        ),
        "homologNote": "Present in all herpes TKs. HSV with this lid is nuclear; KSHV is a cytoplasmic network.",
    },
    {
        "id": "body",
        "title": "Body of the kinase behind the lid",
        "group": "kinase",
        "color": "#4A5A7A",
        "ebv": [456, 517],
        "function": "Folded core (HAVYCA). No substrate side chain assigned. Hsu/Wu mutants sit in Sites 1/3/4, not here.",
        "homologNote": "EBV and KSHV share HAVYx; HSV diverges to YGLLANT.",
    },
    {
        "id": "site6",
        "title": "Remote helix / Site 6",
        "group": "kinase",
        "color": "#3A6A8A",
        "ebv": [518, 523],
        "function": (
            "1990 “site 6” is a conserved structural patch. The HSV structure puts it far "
            "from substrates. Not a Km site."
        ),
        "homologNote": (
            "Identity collapsed; similarity stays high — a remote helix can persist after "
            "sequence identity is gone."
        ),
    },
    {
        "id": "core-end",
        "title": "End of the kinase core",
        "group": "kinase",
        "color": "#2A5A7A",
        "ebv": [524, 561],
        "function": (
            "Gill’s “active kinase” annotation 244–561 ends here. TK244–561 still finds the "
            "centriole but leaks to nucleus/cytoplasm. Tight ring needs 562–607 as well."
        ),
        "homologNote": (
            "KSHV 254–531 localizes to the nucleus, like HSV-1 TK, not to centrioles. HSV is "
            "closing the crystallized kinase here."
        ),
    },
    {
        "id": "lobe",
        "title": "Closing lobe",
        "group": "address",
        "color": "#1A4A7A",
        "ebv": [562, 607],
        "function": (
            "Required for the tight pericentriolar ring (WTEIY at 571–575). Deleting it leaks "
            "the protein. Not mapped to thymidine or ATP kinetics. Not sufficient as a centriole "
            "tag: KSHV has WTEIY and is not centrosomal."
        ),
        "homologNote": (
            "KSHV 532–580 includes WTEIY and is dispensable for the reticular pattern. HSV has "
            "no WTEIY lobe; W571P is the residue that destroys the motif in the alignment."
        ),
    },
]




def three_to_one(resname: str) -> str:
    return AA3.get(resname.upper(), "X")


def load_resmap(path):
    structure = PDBParser(QUIET=True).get_structure(path.stem, str(path))
    chain = next(structure[0].get_chains())
    mapping = {}
    for res in chain:
        if res.id[0] != " ":
            continue
        if "CA" not in res:
            continue
        mapping[res.id[1]] = res
    return structure, mapping


def ca_of(res):
    return np.asarray(res["CA"].coord, dtype=float)


def plddt_of(res) -> float:
    return float(res["CA"].get_bfactor())


def kabsch(mobile, target):
    mc = mobile.mean(axis=0)
    tc = target.mean(axis=0)
    H = (mobile - mc).T @ (target - tc)
    U, _, Vt = np.linalg.svd(H)
    R = Vt.T @ U.T
    if np.linalg.det(R) < 0:
        Vt = Vt.copy()
        Vt[-1] *= -1
        R = Vt.T @ U.T
    fitted = (mobile - mc) @ R.T + tc
    return fitted, R, mc, tc


def transform_points(points, R, mc, tc):
    return (points - mc) @ R.T + tc


def iterative_fit(mobile, target, seed_mask=None, cutoff=3.5, rounds=12):
    n = len(mobile)
    mask = np.ones(n, dtype=bool) if seed_mask is None else seed_mask.copy()
    if mask.sum() < 3:
        mask = np.ones(n, dtype=bool)
    R = mc = tc = None
    for _ in range(rounds):
        _, R, mc, tc = kabsch(mobile[mask], target[mask])
        full = transform_points(mobile, R, mc, tc)
        dist = np.linalg.norm(full - target, axis=1)
        updated = dist <= cutoff
        if updated.sum() < 3:
            break
        if np.array_equal(updated, mask):
            mask = updated
            break
        mask = updated
    full = transform_points(mobile, R, mc, tc)
    dist = np.linalg.norm(full - target, axis=1)
    core = dist[mask]
    return {
        "fitted": full,
        "distance": dist,
        "mask": mask,
        "core_n": int(mask.sum()),
        "core_rmsd": float(np.sqrt(np.mean(core**2))) if len(core) else None,
        "R": R,
        "mc": mc,
        "tc": tc,
    }


class HeavyAtomSelect(Select):
    def accept_atom(self, atom):
        return atom.element != "H"


def apply_transform(structure, R, mc, tc):
    for atom in structure.get_atoms():
        atom.coord = transform_points(np.asarray(atom.coord, dtype=float).reshape(1, 3), R, mc, tc)[0]


def save_pdb(structure, path):
    io = PDBIO()
    io.set_structure(structure)
    io.save(str(path), HeavyAtomSelect())
