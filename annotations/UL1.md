# HSV-1 UL1 / gL literature annotation

Priority chain: HSV-1 strain 17 UL1 / envelope glycoprotein L, UniProt P10185, 224 aa.
Homologs: EBV BKRF2 P03212; KSHV ORF47 F5HDB7.
This file is HSV-1-priority. EBV gH/gL/gp42 tropism is EBV biology.

## Homolog call

Same gL set as BKRF2.md. ViralZone: UL1 · BKRF2 · ORF47.

MSA: HSV–EBV 30.5% id / 40.0% sim, n=105; HSV–KSHV 20.9% id / 31.8% sim, n=129.

Catalog `hasCore` is true. Current BKRF2 trio `fit.core` is `[24, 131]`. HSV overlay n = 6, RMSD 1.32 Å.

## Domain / core cut

UniProt P10185: signal 1–19; chain 20–224; alphaherpesvirus gL domain 23–201; gH interaction 20–161; disordered 161–224; disulfides 44–76 and 149–160.

No RCSB hit and no PDBe mapping for P10185. HSV-2 gH/gL crystal 3M1C maps to HSV-2 gL UniProt P28278 (Chowdary et al. 2010, DOI 10.1038/nsmb.1837). 3M1C is not a strain 17 UL1 structure.

## Ligands

None for P10185. PDB 3M1C is HSV-2 gH/gL and is not seated on the strain 17 UL1 chain.

## Sections (HSV-1 numbering)

| id | HSV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–19 | Signal peptide | uniprot |
| domain | 23–201 | Alphaherpesvirus gL domain | uniprot |
| cys | 44–76 | Disulfide 44–76 | uniprot |
| cys2 | 149–160 | Disulfide 149–160 | uniprot |
| ctail | 161–224 | Disordered C-terminus | uniprot |

function domain: UniProt bounds. Chowdary 2010 describes HSV-2 gL fold; that is HSV-2.

homologNote: EBV disulfides are C28–C56 and C29–C79 (UniProt P03212). MSA does not pair the EBV CC pair onto HSV C44. Do not copy EBV disulfide numbers onto UL1.

## Gaps

- No strain 17 UL1 experimental structure.
- 3M1C is HSV-2 P28278.
- Catalog hasCore is true on BKRF2 and UL1.
- Pipeline HSV overlay n = 6, RMSD 1.32 Å.

## Citations

- Chowdary et al. 2010. Nat Struct Mol Biol. DOI 10.1038/nsmb.1837. PMID 20601960. PDB 3M1C. HSV-2 only.
- EBV papers: BKRF2.md.
