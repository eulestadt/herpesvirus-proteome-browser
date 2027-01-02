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

Cairns et al. 2005, DOI 10.1016/j.virol.2004.12.006: the accessible abstract says substitution of any of the four gL1 cysteine residues destroyed gH binding and function. That abstract does not print residue numbers 44, 76, 149, or 160. Those numbered Cairns windows were not landed.

Klyachkin et al. 2006, DOI 10.1099/vir.0.81563-0, printed gL168, gL161, gL155, gL150, gL147, and window 155–161. The paper names HSV-1(KOS) gL. Catalog residue 161 is V and 168 is P. Catalog 155–161 SRTRRCV.

Klyachkin & Geraghty 2008, DOI 10.1016/j.virol.2007.11.014, printed C160A, R156A, R158A, and R156/158/159A. Catalog 156–160 RTRRC.

These are KOS numbering whose named residues match strain 17. KOS S22 and H109 were not copied onto P10185. Catalog residue 22 is P and residue 109 is Y. EBV disulfide numbers were not copied.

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
| gl168 | 1–168 | gL168 truncation | literature |
| gl161 | 1–161 | gL161 truncation | literature |
| gl155 | 1–155 | gL155 truncation | literature |
| gl150 | 1–150 | gL150 truncation | literature |
| gl147 | 1–147 | gL147 truncation | literature |
| w155 | 155–161 | Critical window 155–161 | literature |
| c160a | 160 | C160A substitution | literature |
| r156a | 156 | R156A substitution | literature |
| r158a | 158 | R158A substitution | literature |
| r1563 | 156–159 | R156/158/159A substitution | literature |

function domain: UniProt bounds. Chowdary 2010 describes HSV-2 gL fold; that is HSV-2.

homologNote: EBV disulfides are C28–C56 and C29–C79 (UniProt P03212). MSA does not pair the EBV CC pair onto HSV C44. Do not copy EBV disulfide numbers onto UL1.

## Gaps

- No strain 17 UL1 experimental structure.
- 3M1C is HSV-2 P28278.
- Cairns et al. 2005 numbered cysteines 44, 76, 149, and 160 were not landed: the accessible primary abstract does not print those residue numbers.
- KOS S22 and H109 were not copied onto P10185.
- Catalog hasCore is true on BKRF2 and UL1.
- Pipeline HSV overlay n = 6, RMSD 1.32 Å.

## Citations

- Cairns et al. 2005. Virology 332:550–562. DOI 10.1016/j.virol.2004.12.006. PMID 15680420. Abstract read; numbered cysteine windows not landed.
- Chowdary et al. 2010. Nat Struct Mol Biol. DOI 10.1038/nsmb.1837. PMID 20601960. PDB 3M1C. HSV-2 only.
- Klyachkin et al. 2006. J Gen Virol 87:759–767. DOI 10.1099/vir.0.81563-0. PMID 16528023.
- Klyachkin & Geraghty 2008. Virology 374:23–32. DOI 10.1016/j.virol.2007.11.014. PMID 18222518.
- EBV papers: BKRF2.md.
