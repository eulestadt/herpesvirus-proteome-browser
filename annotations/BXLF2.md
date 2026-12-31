# EBV BXLF2 literature annotation

Priority chain: EBV B95-8 BXLF2 / gH, UniProt P03231, 706 aa (sequence version 1).
Homologs: KSHV GK18 ORF22, UniProt F5HAK9, 730 aa; HSV-1 strain 17 UL22, UniProt P06477, 838 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

Catalog ids confirmed in `public/data/catalog.json`: BXLF2 (trioId BXLF2), ORF22, UL22.

## Homolog call

Glycoprotein H orthologs. The pairing is the conserved gH/gL fusion-regulator job plus the Herpes_glycop_H domain.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BXLF2 (gH) | P03231 | B95-8 | 706 |
| KSHV | ORF22 (gH) | F5HAK9 | GK18 | 730 |
| HSV-1 | UL22 (gH) | P06477 | 17 | 838 |

Sources for the pairing:

- Zmasek et al. 2019 DAIO Table 2: Glycoprotein H_ABG is UL22 / BXLF2 / ORF22, Pfam Herpes_glycop_H. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- McGeoch & Davison 1986: HSV-1 gH gene; homologues identified in VZV and EBV. DOI 10.1093/nar/14.10.4281. PMID 3012465.
- Heineman, Gong, Sample & Kieff 1988: EBV gp85 is the BXLF2 product. DOI 10.1128/JVI.62.4.1101-1107.1988. PMID 2831372.
- UniProt P03231, F5HAK9, and P06477 recommended name Envelope glycoprotein H; similarity line herpesviridae glycoprotein H family.

Pairwise identity / similarity on `pipeline/work/BXLF2/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 27.0% id / 47.0% sim, n=692
- EBV–HSV-1: 21.3% id / 39.2% sim, n=630
- KSHV–HSV-1: 23.3% id / 42.1% sim, n=656

Catalog homolog edge is “UniProt recommended name identity: envelope glycoprotein h.”

## Domain / core cut

Matsuura, Kirschner, Longnecker & Jardetzky 2010 crystal of EBV gH/gL (PDB 3PHF). Construct context: soluble ectodomain; modeled gH residues 20–672. Residues 673–679 were not observed. Domain bounds from that paper, EBV numbering:

- D-I: gH 20–65, together with gL 24–131
- D-I/D-II linker helix: gH 66–74
- D-II: starts at the C-terminal end of that linker helix; D-III starts at S345, so D-II ends at 344
- D-III: S345–L529
- D-IV: P530–G672

DOI 10.1073/pnas.1011806108. PMID 21149717.

UniProt P03231 topology: signal 1–18; chain 19–706; virion surface 19–682; transmembrane 683–703; intravirion 704–706. Region 165–229 Interaction with gL (HAMAP). Disulfides 120–312, 278–335, 454–478, 534–587, 612–615. Glycosylation Asn60, Asn435, Asn549, Asn604, Asn664.

Published experimental cuts:

- Matsuura et al. 2010: L65A and L69A reduce fusion with B cells and epithelial cells; L55A and L74A enhance fusion. KGD integrin motif 188–190 sits in a D-II loop. D-IV crossover loop includes G594 and E595. CL59 epitope mapped to gH 501–628.
- Oda, Imai, Chiba & Takada 2000: EBV lacking gp85 cannot infect B cells or epithelial cells. DOI 10.1006/viro.2000.0531. PMID 11021994.
- Wang et al. 1998: EBV uses gH/gL versus gH/gL/gp42 for epithelial versus B-cell infection. DOI 10.1128/JVI.72.7.5552-5558.1998. PMID 9621012.
- Chen et al. 2018: EphA2 is a functional EBV entry receptor for gH/gL. DOI 10.1038/s41564-017-0081-7. PMID 29292384.
- Zhang et al. 2018: EphA2 is an epithelial receptor for EBV entry. DOI 10.1038/s41564-017-0080-8. PMID 29292383.

Pipeline `fit.json` core 51–386 is a pLDDT island (`coreSource: plddt_island`). That window overlaps D-I, the linker, D-II, and the start of D-III. It is not a Matsuura domain bound. HSV-1 UL22 is absent from the current overlay (`homologs` lists only KSHV).

Recommended overlay core for a later rebuild: EBV 20–672, the 3PHF modeled ectodomain. If the pipeline keeps 51–386, the fit note must say pLDDT island.

## Ligands

Verified experimental glycans only. gp42, EphA2, and antibodies are complex partners, not seated ligands. No docked peptide.

| PDB | Method | Resolution | Ligand | Notes |
| --- | --- | --- | --- | --- |
| 3PHF | X-ray | 3.58 Å | none deposited | UniProt P03231. gH 20–672. Matsuura et al. 2010. Paper reports extra density at Asn60, Asn435, Asn549, Asn604, Asn664; those glycans are not in the deposited model. PDB DOI 10.2210/pdb3PHF/pdb. |
| 5T1D | X-ray | 3.10 Å | none deposited | gH/gL/gp42/E1D1. Sathiyamoorthy et al. 2016. DOI 10.1038/ncomms13557. PMID 27929061. |
| 5W0K | X-ray | 3.10 Å | none deposited | gH/gL/CL40/gp42 N-domain. Sathiyamoorthy et al. 2017. DOI 10.1073/pnas.1704661114. PMID 28939750. |
| 6C5V | cryo-EM | 4.80 Å | NAG | AMMO1 complex. gL maps to UniProt Q1HVF6, not B95-8 P03212. Snijder et al. 2018. DOI 10.1016/j.immuni.2018.03.026. PMID 29669253. |
| 7CZE | X-ray | 3.00 Å | NAG | gH/gL + EphA2 LBD. Su et al. 2020. DOI 10.1038/s41467-020-19617-9. PMID 33235207. |
| 7S07 | X-ray | 3.29 Å | NAG | gH/gL/gp42-peptide + Fabs. Chen et al. 2022. DOI 10.1016/j.immuni.2022.10.003. PMID 36306784. |
| 7S1B | X-ray | 3.03 Å | NAG | same paper as 7S07. |
| 7YP1 | cryo-EM | 3.54 Å | none deposited | localized gH 20–220. Hong et al. 2023. DOI 10.1016/j.xcrm.2023.101296. PMID 37992686. |
| 7YP2 | cryo-EM | 3.52 Å | none deposited | localized gH 361–674. Same paper. |
| 8TNN | X-ray | 3.36 Å | NAG | gH/gL/gp42 + A10. Bu et al. 2024. DOI 10.1016/j.immuni.2024.02.008. PMID 38479361. |
| 8TNT | X-ray | 3.15 Å | NAG | gH/gL/gp42 + F-2-1 and 769C2. Same paper. |

RCSB UniProt search for P03231 returned those 11 entries. Do not seat an HSV-2 gH glycan or a KSHV EphA2 pose on BXLF2.

## Sections (EBV numbering)

Matsuura 2010 domains are contiguous. Nested KGD and linker windows sit inside parent slices. UniProt topology covers the membrane stem.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–18 | Signal peptide | uniprot |
| di | 19–65 | D-I, gL-binding N-terminus | literature |
| linker | 66–74 | D-I/D-II linker helix | literature |
| dii | 75–344 | D-II | literature |
| kgd | 188–190 | KGD integrin motif | literature |
| diii | 345–529 | D-III | literature |
| div | 530–672 | D-IV | literature |
| stem | 673–682 | Unresolved ectodomain C-terminus | literature |
| tm | 683–703 | Transmembrane helix | uniprot |
| ctail | 704–706 | Intravirion tail | uniprot |

### signal 1–18 and di 19–65

function: UniProt signal 1–18; chain starts at 19. Matsuura et al. 2010: D-I is gH 20–65 plus gL. L65 sits in D-I and contacts gL. Oda et al. 2000: gp85 is required for B-cell and epithelial infection.

homologNote: MSA pairs EBV 19–65 with KSHV 32–87 and HSV-1 98–136 (31 of 47 EBV residues paired to HSV-1). Su et al. 2020 KSHV D-I is A22–I87. Do not copy EBV 20–65 onto ORF22 or UL22.

### linker 66–74 and dii 75–344, kgd 188–190

function: Matsuura et al. 2010 linker helix 66–74. L69A reduces fusion; L74A enhances fusion. D-II runs to residue 344 because D-III starts at S345. KGD 188–190 is the integrin motif named in that paper. UniProt gL-interaction region 165–229 overlaps D-II.

homologNote: MSA pairs EBV 188–190 with KSHV 213–215 and HSV-1 301–303. Those homolog triplets were not shown here to be KGD. HSV-2 gH/gL domains are Chowdary et al. 2010, DOI 10.1038/nsmb.1837, on UniProt P89445, not HSV-1 P06477.

### diii 345–529 and div 530–672

function: Matsuura et al. 2010 D-III S345–L529, disulfide C454–C478. D-IV P530–G672, crossover loop 584–617, G594 and E595 named. CL59 epitope 501–628 covers the D-III/D-IV join.

homologNote: MSA pairs EBV 345–529 with KSHV 366–552 and HSV-1 438–645. Su et al. 2020 KSHV D-III is H366–I552 and D-IV is P553–A703. Those KSHV bounds are ORF22 numbers.

### stem, tm, ctail

function: Matsuura et al. 2010: gH 673–679 not observed. UniProt virion surface ends at 682; TM 683–703; intravirion 704–706.

homologNote: UniProt F5HAK9 TM is 707–727; P06477 TM is 804–824. Do not copy EBV 683–703 onto the homologs.

## Whole-protein EBV function

UniProt P03231 FUNCTION: gH/gL heterodimer required for fusion with gB; targets host EphA2. SUBUNIT: interacts with gL; gH/gL interacts with gp42/BZLF2. Heineman et al. 1988 identified gp85 as BXLF2. Wang et al. 1998: gH/gL versus gH/gL/gp42 tropism complexes. Oda et al. 2000: gp85-null virus fails B-cell and epithelial infection. Johannsen et al. 2004 catalogued gH on purified virions (UniProt P03231 SUBCELLULAR LOCATION citation; DOI 10.1073/pnas.0407320101. PMID 15534216).

## Gaps

- 3PHF is 3.58 Å; side chains of the KGD loop are not a high-resolution map.
- 6C5V gL is UniProt Q1HVF6, not B95-8 P03212.
- Pipeline core 51–386 is a pLDDT island. HSV-1 chain is missing from the current overlay.
- 7YP1 and 7YP2 are localized refinements, not full ectodomains.
- Integrin paper Chesnokova et al. 2009 is cited by Matsuura; this pass did not re-read that paper beyond the Matsuura KGD assignment.
- UniProt P03231 FUNCTION EphA2 line cites PubMed 29292384; the matching Nature Microbiology papers are Chen 2018 and Zhang 2018.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Bu et al. 2024. Immunity 57:559–573.e6. DOI 10.1016/j.immuni.2024.02.008. PMID 38479361.
- Chen et al. 2018. Nat Microbiol 3:172–180. DOI 10.1038/s41564-017-0081-7. PMID 29292384.
- Chen et al. 2022. Immunity 55:2135–2148.e6. DOI 10.1016/j.immuni.2022.10.003. PMID 36306784.
- Chowdary et al. 2010. Nat Struct Mol Biol 17:882–888. DOI 10.1038/nsmb.1837. PMID 20601960.
- Heineman, Gong, Sample & Kieff 1988. J Virol 62:1101–1107. DOI 10.1128/JVI.62.4.1101-1107.1988. PMID 2831372.
- Hong et al. 2023. Cell Rep Med 4:101296. DOI 10.1016/j.xcrm.2023.101296. PMID 37992686.
- Johannsen et al. 2004. Proc Natl Acad Sci U S A 101:16286–16291. DOI 10.1073/pnas.0407320101. PMID 15534216.
- Matsuura, Kirschner, Longnecker & Jardetzky 2010. Proc Natl Acad Sci U S A 107:22641–22646. DOI 10.1073/pnas.1011806108. PMID 21149717. PDB 3PHF.
- McGeoch & Davison 1986. Nucleic Acids Res 14:4281–4292. DOI 10.1093/nar/14.10.4281. PMID 3012465.
- Oda, Imai, Chiba & Takada 2000. Virology 276:52–58. DOI 10.1006/viro.2000.0531. PMID 11021994.
- Sathiyamoorthy et al. 2016. Nat Commun 7:13557. DOI 10.1038/ncomms13557. PMID 27929061. PDB 5T1D.
- Sathiyamoorthy et al. 2017. Proc Natl Acad Sci U S A 114:E8703–E8710. DOI 10.1073/pnas.1704661114. PMID 28939750. PDB 5W0K.
- Snijder et al. 2018. Immunity 48:799–811.e9. DOI 10.1016/j.immuni.2018.03.026. PMID 29669253. PDB 6C5V.
- Su et al. 2020. Nat Commun 11:5964. DOI 10.1038/s41467-020-19617-9. PMID 33235207. PDB 7CZE.
- Wang et al. 1998. J Virol 72:5552–5558. DOI 10.1128/JVI.72.7.5552-5558.1998. PMID 9621012.
- Zhang et al. 2018. Nat Microbiol 3:1–8. DOI 10.1038/s41564-017-0080-8. PMID 29292383.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.

Homolog-only papers used in homologNote lines are cited in ORF22.md and UL22.md.
