# EBV EBNA3 — nuclear antigen 3A

Literature pass for the herpesvirus proteome browser. EBV papers only. Catalog gene EBNA3 is EBNA-3A. EBNA4 (EBNA-3B) and EBNA6 (EBNA-3C) are distinct proteins and have their own notes. Do not collapse the three.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Catalog id | EBNA3 |
| Common name | EBNA-3A / EBNA3A |
| UniProt | P12977, 944 aa, reviewed |
| Sequence source | UniProt P12977 |

UniProt FUNCTION: essential for B-cell activation and immortalization; represses TP1 and Cp through RBPJ; inhibits EBNA2-mediated activation. Pairwise identity to EBNA4 33.6% (n=825) and to EBNA6 32.6% (n=862) on ungapped global alignment of the catalog sequences. Those are family similarities, not a license to reuse 3C residue numbers on 3A.

## Homolog call

**none.** Catalog lists only `ebv: EBNA3`. No KSHV or HSV-1 homolog.

## Published domain / core cut

No full-length EBNA3 crystal. PDBs 1M05, 1XR8, 5WMO, and 6VMX are HLA complexes with short EBNA3 peptides (UniProt: 325–333, 406–414, 379–387). Those are antigen-presentation structures, not a regulatory fold.

Published EBV cuts on P12977:

- Hennessy et al. 1986: identification of the EBNA3 family member. DOI 10.1073/pnas.83.15.5693
- Robertson et al. 1996: EBNA3A aa 1–138 sufficient for RBPJ interaction. DOI 10.1128/jvi.70.5.3068-3074.1996
- Maruo et al. 2005: NLS 146–155 necessary and sufficient; RBPJ association window 125–240; TLGC 199–202 critical; repression window 1–386; acidic tail 841–944. DOI 10.1128/jvi.79.16.10171-10179.2005
- Hickabottom et al. 2002: two nonconsensus CtBP sites cooperate. DOI 10.1074/jbc.m208116200
- Tomkinson et al. 1993: EBNA-3A is essential for B-lymphocyte growth transformation. DOI 10.1128/jvi.67.4.2014-2025.1993

Sequence on P12977: NLS 146–155 is RDRRRNPASR; 199–202 is TLGC.

**Recommended overlay core:** none. Current trio JSON has `fit` null.

## Ligands

HLA peptide complexes only. Not a regulatory ligand toggle.

## Sections (EBV EBNA3 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| rbpj | 1–138 | RBPJ-interaction window | literature |
| nls | 146–155 | Nuclear localization signal | literature |
| tlgc | 199–202 | TLGC RBPJ motif | literature |
| hom | 90–320 | Family homology region | literature |
| rep | 1–386 | Cp-repression window | literature |
| ctb | CtBP sites | CtBP interaction | literature |
| acid | 841–944 | Acidic C-terminus | literature |

CtBP sites: Hickabottom 2002 mapped two nonconsensus sites; this pass did not remap both residue numbers onto P12977, so the section is named without a guessed range.

### rbpj 1–138 and tlgc 199–202

function: Robertson et al. 1996: EBNA3A 1–138 sufficient for RBPJ binding. Maruo et al. 2005: 125–240 stably associates with RBPJ; T199, L200, and C202 are critical. Sequence 199–202 is TLGC.

homologNote: EBNA4 and EBNA6 also bind RBPJ through their own N-terminal windows (Robertson 1996). Those are separate proteins.

### nls 146–155 — Nuclear localization signal

function: Maruo et al. 2005: aa 146–155 necessary and sufficient for EBNA3A nuclear localization. Sequence RDRRRNPASR.

homologNote: No catalog homolog.

### Whole-protein EBV function

EBNA-3A is required for LCL outgrowth (Tomkinson 1993; Maruo 2005). It binds RBPJ and represses EBNA2-activated promoters (Robertson 1996). It binds CtBP (Hickabottom 2002) and the USP46/USP12 complex with the other EBNA3 proteins (Ohashi et al. 2015). Wang et al. 2016: EBNA3 proteins regulate EBNA2 binding to distinct RBPJ genomic sites.

## Gaps

- No full-length structure.
- CtBP site residue numbers were not remapped here.
- Distinct from EBNA4 and EBNA6.

## Citations

- Hennessy et al. 1986. Proc Natl Acad Sci USA 83:5693–5697. DOI 10.1073/pnas.83.15.5693
- Hickabottom et al. 2002. J Biol Chem 277:47197–47204. DOI 10.1074/jbc.m208116200
- Maruo et al. 2005. J Virol 79:10171–10179. DOI 10.1128/jvi.79.16.10171-10179.2005
- Ohashi et al. 2015. PLoS Pathog 11:e1004822. DOI 10.1371/journal.ppat.1004822
- Petti, Sample & Kieff 1990. Virology 176:563–574. DOI 10.1016/0042-6822(90)90027-o
- Robertson, Lin & Kieff 1996. J Virol 70:3068–3074. DOI 10.1128/jvi.70.5.3068-3074.1996
- Tomkinson, Robertson & Kieff 1993. J Virol 67:2014–2025. DOI 10.1128/jvi.67.4.2014-2025.1993
- Wang et al. 2016. J Virol 90:2906–2919. DOI 10.1128/jvi.02737-15
