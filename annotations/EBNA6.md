# EBV EBNA6 — nuclear antigen 3C

Literature pass for the herpesvirus proteome browser. EBV papers only. Catalog gene EBNA6 is EBNA-3C. It is distinct from EBNA3 (EBNA-3A) and EBNA4 (EBNA-3B).

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Catalog id | EBNA6 |
| Common name | EBNA-3C / EBNA3C |
| UniProt | P03204, 992 aa, reviewed |
| Sequence source | UniProt P03204 |

UniProt FUNCTION: essential for B-cell activation and immortalization; represses TP1 and Cp through RBPJ; targets chromatin through RBPJ and IRF4; modulates cyclin A, MYC, RB, and p21. Repeats: 12 × PPAAG at 551–610; 3 × 13-aa repeats at 741–779.

## Homolog call

**none.** Catalog lists only `ebv: EBNA6`.

## Published domain / core cut

No full-length EBNA6 crystal. PDBs 1CG9, 2BSR, 3DX6, 3DX7, 3DX8, and 3DXA are HLA / TCR complexes with short EBNA6 peptides (UniProt: 98–106, 258–266, 281–290). Antigen-presentation structures only.

Published EBV cuts on P03204:

- Petti et al. 1988: EBNA3C expressed in latently infected growth-transformed lymphocytes. DOI 10.1128/jvi.62.4.1330-1338.1988
- Robertson et al. 1996: EBNA3C aa 1–183 sufficient for RBPJ interaction. DOI 10.1128/jvi.70.5.3068-3074.1996
- Sequence on P03204: 209–212 is TFGC; 227–229 is WTP.
- Calderwood et al. 2011: RBP/CSL-interacting residues within EBNA3C aa 211–233; 227-WTP-229; W227S impaired RBP/CSL beta-trefoil-domain binding. Flag-tagged EBNA3C aa 11–992 matches catalog P03204 length 992. DOI 10.1016/j.virol.2011.02.018. PMID 21440926.
- Touitou et al. 2001: CtBP interaction. EBNA3C includes a PLDLS motif (aa 728 to 732). Printed mutant P728A/L731A (ALDAS). Catalog P03204 728–732 is PLDLS. Engineered 899–903 was not landed: catalog 899–903 is PLQDS. DOI 10.1128/jvi.75.16.7749-7755.2001
- Knight et al. 2005: motif within amino acids 140–149; 141–145 (ILCFV) mutated to alanines; phenylalanine-144 to alanine. Catalog 140–149 is HILCFVMAAR; 141–145 is ILCFV; residue 144 is F. DOI 10.1073/pnas.0503886102
- Bajaj et al. 2008: EBNA3C residues 130 to 190 associate with c-Myc. DOI 10.1128/jvi.02500-07
- Banerjee et al. 2014: PIM1 interaction; UniProt region 130–159. DOI 10.1371/journal.ppat.1004304
- Tomkinson et al. 1993: EBNA-3C essential for transformation. DOI 10.1128/jvi.67.4.2014-2025.1993

**Recommended overlay core:** none. Current trio JSON `fit` is null. Not a published domain cut.

## Ligands

HLA peptide complexes only.

## Sections (EBV EBNA6 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| rbpj | 1–183 | RBPJ-interaction window | literature |
| myc130 | 130–190 | c-Myc interaction window 130–190 | literature |
| pim | 130–159 | PIM1 interaction window | literature |
| rb140 | 140–149 | Rb motif 140–149 | literature |
| ilcfv | 141–145 | ILCFV 141–145 | literature |
| f144 | 144 | F144 Rb-associated residue | literature |
| pldls | 728–732 | CtBP PLDLS motif 728–732 | literature |
| tfgc | 209–212 | TFGC RBPJ motif | literature |
| rbp211 | 211–233 | RBP/CSL-interacting window 211–233 | literature |
| w227 | 227 | W227 RBPJ-associated residue | literature |
| rep1 | 551–610 | PPAAG tandem repeats | uniprot |
| rep2 | 741–779 | 13-aa tandem repeats | uniprot |
| ctail | 780–992 | C-terminal body after the repeats | predicted |

### rbpj 1–183 and tfgc 209–212

function: Robertson et al. 1996: EBNA3C 1–183 sufficient for RBPJ binding. Sequence 209–212 is TFGC, the EBNA3C equivalent of the EBNA3A TLGC motif. Calderwood et al. 2011 mapped RBP/CSL-interacting residues to EBNA3C aa 211–233, including 227-WTP-229. W227S impaired binding to the RBP/CSL beta-trefoil domain. Catalog P03204 residue 227 is W. Nested literature window rbp211 records 211–233. Catalog P03204 211–233 is GCQNAARTLNTFSATVWTPPHAG.

homologNote: EBNA3A and EBNA3B have their own RBPJ windows. Do not copy 1–183 onto those proteins.

### rbp211 211–233 — RBP/CSL-interacting window

function: Calderwood et al. 2011 mapped RBP/CSL-interacting residues to EBNA3C aa 211–233, including 227-WTP-229. Catalog P03204 211–233 is GCQNAARTLNTFSATVWTPPHAG. Flag-tagged EBNA3C aa 11–992 matches catalog length 992. Nested TFGC 209–212 and W227 stay on those finer cuts.

homologNote: Do not copy EBNA3A aa 128–204 onto EBNA6.

### pim 130–159 — PIM1 interaction window

function: Banerjee et al. 2014: EBNA3C augments Pim-1 phosphorylation and degradation of p21. UniProt region 130–159 interaction with host PIM1. Nested literature rows rb140, ilcfv, f144, and myc130 sit inside or overlap 130–159.

homologNote: No catalog homolog.

### Whole-protein EBV function

EBNA-3C is required for LCL outgrowth (Tomkinson 1993). It binds RBPJ (Robertson 1996), CtBP (Touitou 2001), MYC (Bajaj et al. 2008), and p73 (Sahu et al. 2014); promotes Rb degradation (Knight et al. 2005); attenuates H2AX (Jha et al. 2014); and binds CtBP-family metabolism sensor CtBP1 in a later study (Ohashi et al. 2021).

## Gaps

- No full-length structure.
- Calderwood et al. 2011 names window 211–233. That window is now literature segment rbp211. W227 remains confirmed on P03204.
- Touitou et al. 2001 PLDLS 728–732, Knight et al. 2005 Rb windows, and Bajaj et al. 2008 130–190 are nested literature rows. Engineered 899–903 PLDLS was refused because catalog 899–903 is PLQDS.
- Trio JSON `fit` is null.
- Distinct from EBNA3 and EBNA4.

## Citations

- Bajaj et al. 2008. J Virol 82:4082–4090. DOI 10.1128/jvi.02500-07
- Banerjee et al. 2014. PLoS Pathog 10:e1004304. DOI 10.1371/journal.ppat.1004304
- Calderwood et al. 2011. Virology 414:19–25. DOI 10.1016/j.virol.2011.02.018. PMID 21440926.
- Jha et al. 2014. J Virol 88:3776–3788. DOI 10.1128/jvi.03568-13
- Knight et al. 2005. Proc Natl Acad Sci USA 102:18562–18566. DOI 10.1073/pnas.0503886102
- Ohashi et al. 2021. PLoS Pathog 17:e1009419. DOI 10.1371/journal.ppat.1009419
- Petti, Sample & Kieff 1988. J Virol 62:1330–1338. DOI 10.1128/jvi.62.4.1330-1338.1988
- Robertson, Lin & Kieff 1996. J Virol 70:3068–3074. DOI 10.1128/jvi.70.5.3068-3074.1996
- Sahu et al. 2014. Virology 448:333–343. DOI 10.1016/j.virol.2013.10.023
- Tomkinson, Robertson & Kieff 1993. J Virol 67:2014–2025. DOI 10.1128/jvi.67.4.2014-2025.1993
- Touitou et al. 2001. J Virol 75:7749–7755. DOI 10.1128/jvi.75.16.7749-7755.2001
- Wang et al. 2016. J Virol 90:2906–2919. DOI 10.1128/jvi.02737-15
