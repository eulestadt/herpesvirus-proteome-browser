# KSHV ORF72 / vCyclin literature annotation

Priority chain: KSHV GK18 ORF72 / v-cyclin, UniProt Q77Q36, 257 aa (sequence version 1).
Homolog call: **none** versus EBV or HSV-1. Cellular cyclin D and HVS v-cyclin are analogs, not catalog herpesvirus homolog edges for this browser.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF72 / vCyclin | Q77Q36 | GK18 | 257 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges:

- Li et al. 1997: KSHV ORF72 has 31% identity to human cyclin D2 and 32% identity to HVS v-cyclin. DOI 10.1128/jvi.71.3.1984-1991.1997
- Jung et al. 1994 described a virus-encoded cyclin in HVS, not an EBV or HSV-1 ORF72 ortholog. DOI 10.1128/mcb.14.11.7235-7244.1994

Why the call is none:

- Catalog `homologs` for ORF72 lists only `kshv: ORF72`. `homologSource` is null.
- EBV and HSV-1 do not encode a cyclin D ortholog in this catalog.

Current trio JSON `ORF72.json`: `fit.core` is `[13, 212]` with note “No shared globular core — models are not overlaid.” That window is not the crystal observed range. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts:

- Jeffrey, Tong & Pavletich 2000: crystal of p18–CDK6–K-cyclin (PDB 1G3N). K-cyclin consists of two tandem cyclin repeats plus an N-terminal α helix. DOI 10.1101/gad.851100. PMID 11124804. RCSB maps the v-cyclin entity to UniProt Q98147, not Q77Q36. Q98147 differs from Q77Q36 at residue 163 (Val versus Leu). Chain C unobserved residues: 1–15, 214–218, 254–257. Modeled count 233.
- UniProt Q77Q36 has no domain features.

Recommended overlay core for a later rebuild: none. The ordered island is the cyclin fold, approximately the 1G3N modeled residues. That island has no EBV or HSV-1 homolog to fit.

## Ligands

Experimental complexes only. Do not seat a docked pose.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1G3N | X-ray 2.90 Å | CDK6 + p18INK4c | Jeffrey 2000. UniProt Q98147. No nucleotide in the entry. Host kinase and INK4 are partners. |

No ATP or substrate peptide is present in 1G3N. CDK6 is the physiological partner.

## Sections (KSHV ORF72 numbering)

Ranges are inclusive on Q77Q36. Homolog windows: none.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–15 | N-terminus missing from the 1G3N model | literature |
| fold | 16–253 | Cyclin fold observed in 1G3N, with an internal gap | literature |
| gap | 214–218 | Unobserved loop in 1G3N (nested) | literature |
| ctail | 254–257 | C-terminus missing from the 1G3N model | literature |

### nterm 1–15 — N-terminus missing from the 1G3N model

function: RCSB 1G3N chain C unobserved 1–15. Jeffrey et al. 2000: K-cyclin has an additional N-terminal α helix used in CDK6 binding.

homologNote: No homolog window.

### fold 16–253 — Cyclin fold observed in 1G3N, with an internal gap

function: Jeffrey et al. 2000: two tandem five-helix cyclin repeats; first repeat contacts the CDK6 N lobe and PSTAIRE helix. In the p18 complex the CDK6–cyclin interface is smaller than in active Cdk2–cyclin A, and catalytic residues are misaligned. Li et al. 1997: v-cyclin–CDK6 phosphorylates Rb and histone H1. Swanton et al. 1997: viral cyclin–CDK6 complexes resist p16, p21, and p27. DOI 10.1038/36606. Godden-Kent et al. 1997 reported p27 sensitivity in cell extracts. DOI 10.1128/jvi.71.6.4193-4198.1997. Jeffrey et al. 2000: unphosphorylated CDK6–K-cyclin is p18-sensitive; phosphorylated CDK6–K-cyclin is resistant. Both the Swanton and Godden-Kent results are recorded.

homologNote: No homolog window. Do not overlay human cyclin D.

### gap 214–218 — Unobserved loop in 1G3N (nested)

function: RCSB unobserved residues 214–218 on chain C. No published point mutant of this loop was read here.

homologNote: No homolog window.

### ctail 254–257 — C-terminus missing from the 1G3N model

function: RCSB unobserved 254–257. Sequence DFDLRILDSY ends at Y257 on Q77Q36. No published point mutant was read here.

homologNote: No homolog window.

## Whole-protein KSHV function

v-cyclin binds CDK6 and drives Rb phosphorylation and S-phase entry (Li et al. 1997; Godden-Kent et al. 1997). The kinase complex can resist CDK inhibitors (Swanton et al. 1997; Jeffrey et al. 2000). v-cyclin–CDK6 phosphorylates Bcl-2 and can trigger apoptosis (Ojala et al. 2000). UniProt also records cyclin A induction (Duro et al. 1999) and CDK6-high apoptosis (Ojala et al. 1999, PMID 10519412, no DOI on the PubMed record).

## Gaps

- Homolog call is none versus EBV and HSV-1.
- 1G3N maps to UniProt Q98147, which differs from GK18 Q77Q36 at residue 163.
- Pipeline `fit.core` is `[13, 212]`. Models are not overlaid. That window is not the crystal observed range.
- p27 sensitivity debate (Swanton 1997 versus Godden-Kent 1997) is recorded, not settled. Jeffrey 2000 ties INK4 resistance to CDK6 phosphorylation.
- Ojala 1999 Cancer Res has PMID 10519412 and no DOI on the PubMed record.
- Current trio JSON has one predicted section with empty function text. This file does not rewrite `public/data/trios/ORF72.json`.

## Citations

- Duro et al. 1999. J Gen Virol 80:549–555. DOI 10.1099/0022-1317-80-3-549. PMID 10091992.
- Glenn et al. 1999. J Virol 73:6953–6963. DOI 10.1128/jvi.73.8.6953-6963.1999. PMID 10400794.
- Godden-Kent et al. 1997. J Virol 71:4193–4198. DOI 10.1128/jvi.71.6.4193-4198.1997.
- Jeffrey, Tong & Pavletich 2000. Genes Dev 14:3115–3125. DOI 10.1101/gad.851100. PMID 11124804. PDB 1G3N.
- Jung, Stäger & Desrosiers 1994. Mol Cell Biol 14:7235–7244. DOI 10.1128/mcb.14.11.7235-7244.1994. PMID 7935438. Analog note.
- Li et al. 1997. J Virol 71:1984–1991. DOI 10.1128/jvi.71.3.1984-1991.1997.
- Ojala et al. 1999. Cancer Res 59:4984–4989. PMID 10519412. No DOI on the PubMed record.
- Ojala et al. 2000. Nat Cell Biol 2:819–825. DOI 10.1038/35041064. PMID 11056537.
- Swanton et al. 1997. Nature. DOI 10.1038/36606.

PDB DOI: 10.2210/pdb1G3N/pdb.
