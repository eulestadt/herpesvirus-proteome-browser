# HSV-1 UL4 literature annotation

Priority chain: HSV-1 strain 17 UL4, UniProt P10188, 199 aa (sequence version 1).
Homolog call: **none**. Catalog `homologs` lists only `hsv: UL4`. `homologSource` is null.
This file is HSV-1-priority. Overlay PDBs were not edited.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| HSV-1 | UL4 | P10188 | 17 | 199 | single chain |
| EBV | — | — | — | — | no homolog |
| KSHV | — | — | — | — | no homolog |

Catalog `catalog.json` lists UL4 as an HSV-only singleton.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1 (HHV-1), strain 17 |
| Gene | UL4 |
| UniProt | P10188 (NP04_HHV11), 199 aa, reviewed, sequence version 1 |
| Protein | Nuclear protein UL4 |
| Sequence source | UniProt P10188; strain 17 proteome UP000009294 |

UniProt FUNCTION is absent. UniProt SUBCELLULAR LOCATION Host nucleus cites Eide et al. 1998, PubMed 9880019, strain 17 syn+. UniProt PE 3. UniProt VARIANT 107 S→I in HF10. UniProt P10188 has no PDB cross-reference and no AlphaFoldDB cross-reference. RCSB UniProt search returned HTTP 204. AlphaFold API returned HTTP 404. This repo holds a ColabFold `public/structures/UL4/priority.pdb` of 199 residues. Trio JSON `UL4.json` has `fit` null.

## Published domain / core cut

No experimental structure of HSV-1 UL4.

Published experimental cuts:

- Eide et al. 1998: strain 17 syn+ UL4 is a 25 kDa γ protein, nuclear by fractionation, absent from virions and light particles. DOI 10.1099/0022-1317-79-12-3033
- Jahedi, Markovitz, Filatov & Roizman 1999: UL4 is in cytoplasm and in ICP22-containing small dense nuclear bodies, not in replicative complexes. DOI 10.1128/jvi.73.6.5132-5136.1999
- Pan, Long, Xing & Zheng 2011: HSV-1 F UL4, 199 aa. NES 178VEVLREIQL186; N-terminal 19 aa required for the granule-like cytoplasmic pattern when expressed alone; 195KLLG198 did not act as an ER retention signal in that assay. Those windows match P10188. DOI 10.1007/s12250-011-3217-6
- Xing et al. 2011: UL4 binds UL3, not ICP22 or UL20.5, in transfection assays. DOI 10.1128/jvi.01730-10

Recommended overlay core: none. `hasCore` stays false.

## Ligands

None. No UL4 PDB.

## Sections (HSV-1 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| n19 | 1–19 | N-terminal 19 aa, cytoplasmic granule determinant | literature |
| body | 20–177 | Body between the N-terminus and the NES | predicted |
| nes | 178–186 | NES VEVLREIQL | literature |
| ctail | 187–199 | C-terminus, including 195–198 KLLG | literature |

### n19 (1–19)

function: Pan et al. 2011: deletion of residues 1–19 of HSV-1 F UL4-EYFP lost the granule-like cytoplasmic pattern. Strain 17 P10188 is also 199 aa and starts with the same N-terminal peptide in the UniProt sequence.

homologNote: none.

### nes (178–186) and ctail (187–199)

function: Pan et al. 2011 mapped the NES to 178–186 and showed CRM1-dependent export. The predicted 195KLLG198 motif did not retain UL4-EYFP on ER membranes in that study. Eide et al. 1998 used C-terminal oligopeptide antisera to identify the 25 kDa product; the abstract does not give a residue window.

homologNote: none.

### body (20–177)

function: No published HSV-1 point mutant in 20–177 was read. Jahedi et al. 1999 and Markovitz & Roizman 2000 place UL4 in small dense nuclear bodies with ICP22 during infection. Xing et al. 2011: UL4 reaches those bodies through UL3.

homologNote: none.

## Whole-protein HSV-1 function

Baines & Roizman 1991: UL4 is dispensable for replication in cell culture. Eide et al. 1998 identified the nuclear 25 kDa product in strain 17 syn+. Jahedi et al. 1999: cytoplasmic and dense-nuclear localization. Pan et al. 2011: when expressed alone, UL4-EYFP is cytoplasmic and uses NES 178–186. Xing et al. 2011: UL4–UL3 interaction. The molecular job of UL4 remains unassigned in the papers read here.

## Gaps

- No experimental structure and no experimental ligand.
- UniProt still calls UL4 a nuclear protein from Eide 1998 fractionation; later infection and transfection papers report cytoplasmic as well as nuclear pools.
- Pan 2011 used HSV-1 F. NES and length match P10188; a full F versus strain 17 alignment was not tabulated.
- Function of UL4 remains thin.

## Citations (DOI or PubMed verified)

1. McGeoch et al. 1988. J Gen Virol 69:1531–1574. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.
2. McGeoch, Dalrymple, Dolan, McNab, Perry, Taylor & Challberg 1988. J Virol 62:444–453. DOI 10.1128/jvi.62.2.444-453.1988. PMID 2826807.
3. Baines & Roizman 1991. J Virol 65:938–944. DOI 10.1128/jvi.65.2.938-944.1991.
4. Eide et al. 1998. J Gen Virol 79:3033–3038. DOI 10.1099/0022-1317-79-12-3033. PMID 9880019.
5. Jahedi, Markovitz, Filatov & Roizman 1999. J Virol 73:5132–5136. DOI 10.1128/jvi.73.6.5132-5136.1999.
6. Markovitz & Roizman 2000. J Virol 74:523–528. DOI 10.1128/jvi.74.1.523-528.2000.
7. Xing et al. 2011. J Virol 85:1881–1886. DOI 10.1128/jvi.01730-10.
8. Pan, Long, Xing & Zheng 2011. Virol Sin 26:347–356. DOI 10.1007/s12250-011-3217-6.
