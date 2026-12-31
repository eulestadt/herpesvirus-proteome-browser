# EBV BDLF1 literature annotation

Priority chain: EBV B95-8 BDLF1 / Tri2 / TRX2, UniProt P25214, 301 aa (sequence version 1).
Homologs: KSHV GK18 ORF26, UniProt F5HGN8, 305 aa; HSV-1 strain 17 UL18 / VP23, UniProt P10202, 318 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

## Homolog call

Triplex-dimer orthologs. Two Tri2 copies plus one Tri1 copy form each triplex.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BDLF1 (Tri2) | P25214 | B95-8 | 301 |
| KSHV | ORF26 | F5HGN8 | GK18 | 305 |
| HSV-1 | UL18 (VP23) | P10202 | 17 | 318 |

Sources for the pairing:

- Zmasek et al. 2019 DAIO Table 2: Triplex dimer protein_ABG is UL18 / VP23 / BDLF1 / ORF26, Pfam Herpes_V23. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Henson et al. 2009 Table 1: BDLF1 Triplex 2, KSHV ORF26, HSV-1 VP23. DOI 10.1128/jvi.01733-08. PMID 19158247.
- UniProt P25214, F5HGN8, and P10202 recommended name Triplex capsid protein 2; similarity line herpesviridae TRX2 protein family.
- Baer et al. 1984, DOI 10.1038/310207a0. PMID 6087149.
- McGeoch et al. 1988, DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.

Pairwise identity / similarity on `pipeline/work/BDLF1/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 49.5% id / 69.4% sim, n=301
- EBV–HSV-1: 20.3% id / 44.0% sim, n=291
- KSHV–HSV-1: 19.7% id / 38.6% sim, n=295

Catalog currently records the homolog edge as “UniProt recommended name identity: triplex capsid protein 2.”

## Domain / core cut

Liu et al. 2020 (PDB 6W19, 6W2D, 6W2E):

- Clamp: 1–89
- Trunk: 90–191 and 282–299
- Embracing arm: 192–281
- Tri2A and Tri2B embracing arms differ by about 45°
- DOI 10.1038/s41564-020-0758-1. PMID 32719506.

Li et al. 2020 (PDB 7BQX, 7BR7, 7BR8, 7BSI):

- Clamp: 1–89
- Trunk: 90–192 and 282–301
- Embracing arm: 193–281
- DOI 10.1038/s41422-020-0363-0. PMID 32620850.

Section cuts below follow Liu et al. 2020.

UniProt P25214 lists chain 1–301 and no domain or mutagenesis features.

Published experimental cuts other than the structure papers:

- Henson et al. 2009: BDLF1 is required for closed EBV capsids in insect cells.
- Wang et al. 2015: HA-BDLF1 is dispersed through the cell when expressed alone and colocalizes with PML-NBs when BORF1 is present. DOI 10.1128/jvi.01114-15. PMID 26085145.
- Johannsen et al. 2004: BDLF1 among proteins of purified EBV virions. DOI 10.1073/pnas.0407320101. PMID 15534216.

Computational / pipeline cut:

- Pipeline `fit.json` uses core 2–230 from a pLDDT island. That window covers clamp, most of the trunk N-segment, and part of the embracing arm. It is not a Liu 2020 or Li 2020 domain bound.

Recommended overlay core for a later rebuild: EBV 1–89 plus 90–191, the Liu 2020 clamp and first trunk segment, or the full chain if the embracing-arm conformers must stay visible. If the pipeline keeps 2–230, the fit note must say pLDDT island.

## Ligands

No small-molecule ligand. RCSB UniProt search for P25214 returned 6W19, 6W2D, 6W2E, 7BQX, 7BR7, 7BR8, and 7BSI. Nonpolymer and branched counts are 0.

| PDB | Method | Resolution | Citation |
| --- | --- | --- | --- |
| 7BR8 | cryo-EM | 3.80 Å | Li et al. 2020 |
| 6W2D | cryo-EM | 4.00 Å | Liu et al. 2020 |
| 7BSI | cryo-EM | 4.10 Å | Li et al. 2020 |
| 7BQX | cryo-EM | 4.20 Å | Li et al. 2020 |
| 7BR7 | cryo-EM | 4.30 Å | Li et al. 2020 |
| 6W2E | cryo-EM | 4.40 Å | Liu et al. 2020 |
| 6W19 | cryo-EM | 5.50 Å | Liu et al. 2020 |

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| clamp | 1–89 | Clamp | literature |
| trunkn | 90–191 | Trunk, N-terminal segment | literature |
| arm | 192–281 | Embracing arm | literature |
| trunkc | 282–301 | Trunk, C-terminal segment | literature |

### clamp 1–89 — Clamp

function: Liu et al. 2020 and Li et al. 2020 both place the clamp at 1–89. Li et al. 2020: clamp and trunk are essentially identical between Tri2A and Tri2B. No EBV clamp point mutant was read.

homologNote: MSA pairs EBV 1–89 with KSHV 1–91 and HSV 1–92. Dai & Zhou 2018 HSV-1 VP23 trunk is 1–144 and 290–318, a different cut from EBV clamp/trunk.

### trunkn 90–191 — Trunk, N-terminal segment

function: Liu et al. 2020 trunk N-segment is 90–191. Li et al. 2020 use 90–192. Pipeline pLDDT core 2–230 overlaps this window. No EBV trunk point mutant was read.

homologNote: MSA pairs EBV 90–191 with KSHV 92–193 and HSV 93–198.

### arm 192–281 — Embracing arm

function: Liu et al. 2020 embracing arm is 192–281. Li et al. 2020 use 193–281. Liu et al. 2020: Tri2A and Tri2B embracing arms project at angles that differ by about 45°. Li et al. 2020: CATC BGLF1 accommodates Tri2A loop 163–167 of triplex Ta; that loop is in the trunk, not this arm. Liu et al. 2020: CVC1 1–14 binds a groove formed by the embracing-arm of Tri2B in Ta. No EBV arm point mutant was read.

homologNote: MSA pairs EBV 192–281 with KSHV 194–283 and HSV 199–292. Dai & Zhou 2018 HSV-1 embracing-arm is 145–289. Gong et al. 2019 KSHV Tri2-A216R/L217R double mutant abolished detectable virion production. Those residue numbers are KSHV ORF26.

### trunkc 282–301 — Trunk, C-terminal segment

function: Liu et al. 2020 trunk C-segment is 282–299, leaving 300–301 outside that table. Li et al. 2020 trunk C-segment is 282–301. UniProt chain ends at 301. Section range uses 282–301 so the chain is covered; the Liu 2020 bound is named here. No EBV point mutant was read.

homologNote: MSA pairs EBV 282–301 with KSHV 284–305 and HSV 293–318. Dai & Zhou 2018 HSV-1 Cys298 of Tri2B disulfides to Tri1 Cys266.

## Whole-protein EBV function

Liu et al. 2020 and Li et al. 2020: two BDLF1 conformers plus one BORF1 form each triplex. Henson et al. 2009: BDLF1 required for closed capsids. Wang et al. 2015: BDLF1 nuclear speckle localization depends on BORF1. UniProt P25214 FUNCTION is the family triplex text.

## Gaps

- Liu 2020 trunk C-segment ends at 299; Li 2020 ends at 301. Section table covers 282–301 and names both.
- UniProt P25214 has no domain or mutagenesis features.
- No published EBV BDLF1 point-mutant paper was read.
- Pipeline core 2–230 is a pLDDT island.
- HSV-1 6CGR maps Tri2 to UniProt G8H8D9, not catalog P10202. RCSB search for P10202 returned no entries.
- KSHV 6B43 maps Tri2 to C7E5A9. Catalog F5HGN8 is on 6PPB; 6PPD and 6PPH map Tri2 to C7E5A9.
- No small-molecule ligand.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Dai et al. 2018. Nature 553:521–525. DOI 10.1038/nature25438. PMID 29342139.
- Dai & Zhou 2018. Science 360:eaao7298. DOI 10.1126/science.aao7298. PMID 29622628.
- Gong et al. 2019. Cell. DOI 10.1016/j.cell.2019.07.035. PMID 31447177.
- Henson et al. 2009. J Virol 83:3877–3890. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Johannsen et al. 2004. Proc Natl Acad Sci U S A 101:16286–16291. DOI 10.1073/pnas.0407320101. PMID 15534216.
- Li et al. 2020. Cell Res 30:873–884. DOI 10.1038/s41422-020-0363-0. PMID 32620850.
- Liu et al. 2020. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- McGeoch et al. 1988. J Gen Virol 69:1531–1574. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.
- Wang et al. 2015. J Virol 89:8922–8931. DOI 10.1128/jvi.01114-15. PMID 26085145.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
