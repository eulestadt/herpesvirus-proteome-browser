# EBV BaRF1 literature annotation

Priority chain: EBV B95-8 BaRF1, UniProt P0CAP6, 302 aa (sequence version 1).
Homologs: KSHV GK18 ORF60, UniProt F5HAW0, 305 aa; HSV-1 strain 17 UL40, UniProt P10224, 340 aa.
This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes.

BaRF1 is the RNR small subunit. BARF1 (UniProt P03228) is a different EBV gene, the secreted CSF1R-binding protein. Do not merge those two names.

## Homolog call

Reciprocal RNR small-subunit positional orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BaRF1 | P0CAP6 | B95-8 | 302 |
| KSHV | ORF60 | F5HAW0 | GK18 | 305 |
| HSV-1 | UL40 | P10224 | 17 | 340 |

Sources for the pairing:

- ICTV Orthoherpesviridae Table 2: ribonucleotide reductase subunit 2 is UL40 (HSV-1), lost in HCMV, ORF60 (KSHV). https://ictv.global/report/chapter/orthoherpesviridae/orthoherpesviridae. DOI 10.1099/jgv.0.001673.
- Gibson et al. 1984: the EBV 38K-homolog gene is the HSV RNR small-subunit counterpart. DOI 10.1093/nar/12.12.5087.
- Zmasek et al. 2019 DAIO Table 2 lists the large-subunit SOG UL39 / BORF2 / ORF61. This pass did not find a separate DAIO row for the small subunit in the extracted table. Pairing of BaRF1 / ORF60 / UL40 therefore uses ICTV, Gibson 1984, and UniProt recommended-name identity, not a DAIO small-subunit row.

MSA identity / similarity (`pipeline/work/BaRF1/msa.afa`, ungapped columns, BLOSUM62 > 0):

- EBV–KSHV: 57.3% id / 73.8% sim, n=302
- EBV–HSV-1: 37.4% id / 54.6% sim, n=302
- KSHV–HSV-1: 37.0% id / 56.1% sim, n=305

## Domain / core cut

No current experimental structure of BaRF1, ORF60, or UL40. RCSB UniProt searches for P0CAP6, F5HAW0, and P10224 returned no hits. PDBe best-structures returned 404 for all three.

Retracted / obsolete: Schmitzberger et al. 2012 reported EBV R2 crystals; the paper was retracted (DOI 10.1021/cb300098t) and PDB 4A5F was obsoleted. Those coordinates are not used.

Published experimental facts on BaRF1:

- Tomter et al. 2011: recombinant EBV R2 reconstituted with Fe2+ forms a tyrosyl radical, about one radical per dimer; the dimetal/radical site is more accessible and Fe2+ affinity is lower than E. coli R2. DOI 10.1371/journal.pone.0025022. The paper text read here does not name Tyr98; UniProt P0CAP6 lists active site 98.
- Cheng et al. 2019: BaRF1 co-IP with BORF2 does not require BORF2 residues 26–50 and is less dependent on BORF2 688–739. That is a BORF2 deletion result, not a BaRF1 residue map. DOI 10.1038/s41564-018-0284-6.
- Shaban et al. 2022: 7RW6 has no BaRF1; the BaRF1 site is predicted opposite the A3B face. DOI 10.1126/sciadv.abm2827.

Database cuts:

- UniProt P0CAP6: cofactor Fe cation; active site 98; binding sites 61, 91, 94, 154, 188, 191. UniProt also lists transmembrane helix 147–167. No paper read here supports a transmembrane assignment for BaRF1. Treat 147–167 as a UniProt feature only.
- AlphaFold of P0CAP6: longest pLDDT ≥ 70 island 4–275. Pipeline core is 4–275 (`plddt_island`).

Recommended overlay core for a later rebuild: EBV 4–275, labeled pLDDT island, because no experimental domain cut exists. Omit the C-terminal tail 276–302 from a later Kabsch fit if the tail is the low-pLDDT stretch.

## Ligands

None. No current RCSB complex. Do not seat iron, hydroxyurea, or a retracted crystal ligand.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| ntip | 1–3 | N-terminal tip before the pLDDT island | predicted |
| body-n | 4–60 | Core before Glu61 | predicted |
| e61 | 61 | Glu61, UniProt binding site | uniprot |
| iron | 62–97 | Approach to the radical tyrosine | uniprot |
| y98 | 98 | Tyr98, UniProt active site | uniprot |
| mid | 99–275 | Core after Tyr98 | predicted |
| ctail | 276–302 | Low-pLDDT C-terminal tail | predicted |
| r1bind | 296–302 | C-terminal seven residues | predicted |

### ntip 1–3 and body-n 4–60

function: No published BaRF1 point mutant in 1–60 was read. Pipeline island starts at 4. UniProt chain starts at 1.

homologNote: MSA pairs EBV 1–60 with KSHV 1–63 and HSV 31–93. UL40 has an N-terminal extension relative to BaRF1.

### e61 61, iron 62–97, y98 98

function: UniProt P0CAP6 lists Glu61 as a binding site and Tyr98 as the active site. Sequence at 61 is E and at 98 is Y. Tomter et al. 2011 measured the EBV R2 tyrosyl radical and iron reconstitution without naming those residue numbers in the text read here. Do not import the retracted 2012 crystal description of Glu61.

homologNote: MSA pairs EBV Glu61 with KSHV Glu64 and HSV Asp94. EBV Tyr98 pairs with KSHV Tyr101 and HSV Tyr131. Filatov et al. 1992 showed that HSV R2 can form a tyrosyl radical after C-terminal truncation; that is an HSV paper. DOI 10.1016/S0021-9258(19)49608-7.

### mid 99–275 and ctail 276–302

function: UniProt binding sites 154, 188, 191 fall in the mid window. AlphaFold pLDDT drops below 50 from 277. No published BaRF1 C-terminal truncation paper was found.

homologNote: Filatov et al. 1992: deleting the seven C-terminal residues GAVVNDL of HSV R2 abolishes R1 binding and enzyme activity while radical formation remains. Strain 17 UL40 ends GAVVNDL. BaRF1 ends MLVVDDL; ORF60 ends CVTDDL. MSA pairs EBV 296–302 with KSHV 299–305 and HSV 334–340. The Filatov result is HSV numbering.

## Whole-protein EBV function

BaRF1 is the EBV RNR small subunit (Gibson et al. 1984; UniProt P0CAP6). Tomter et al. 2011 reconstituted a tyrosyl radical in recombinant EBV R2. Cheng et al. 2019 used BaRF1 as the BORF2 partner in co-IP mapping. No EBV paper read here measured CDP reduction by a purified BORF2–BaRF1 complex.

## Gaps

- No current experimental structure.
- Retracted 2012 crystal paper and obsolete PDB 4A5F are excluded.
- UniProt transmembrane 147–167 is unsupported by the papers read here.
- Tomter 2011 did not name Tyr98 in the extracted text.
- No published BaRF1 C-terminal truncation.
- Pipeline core 4–275 is a pLDDT island.
- Zmasek 2019 extracted table did not list the small-subunit SOG.

## Citations

- Cheng et al. 2019. Nat Microbiol 4:78–88. DOI 10.1038/s41564-018-0284-6. PMID 30420783.
- Filatov, Ingemarson, Gräslund & Thelander 1992. J Biol Chem 267:15816–15822. DOI 10.1016/S0021-9258(19)49608-7. PMID 1322407. HSV comparator only.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Gibson, Stockwell, Ginsburg & Barrell 1984. DOI 10.1093/nar/12.12.5087. PMID 6330697.
- Schmitzberger, Gurmu, Dahlroth et al. 2012. Retraction notice. ACS Chem Biol. DOI 10.1021/cb300098t. Cited only as a retracted structure report.
- Shaban et al. 2022. DOI 10.1126/sciadv.abm2827. PMID 35476445.
- Tomter, Zoppellaro, Schmitzberger, Andersen, Barra, Engman, Nordlund & Andersson 2011. PLoS One 6:e25022. DOI 10.1371/journal.pone.0025022. PMID 21980375.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
