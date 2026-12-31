# EBV BBLF4 literature annotation

Priority chain: EBV B95-8 BBLF4, UniProt P03214, 809 aa (sequence version 1).
Homologs: KSHV GK18 ORF44, UniProt Q2HR89, 788 aa; HSV-1 strain 17 UL5, UniProt P10189, 882 aa.
This file is EBV-priority. HSV-1 structure and mutagenesis stay in homolog notes.

## Homolog call

Reciprocal helicase-primase helicase orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BBLF4 | P03214 | B95-8 | 809 |
| KSHV | ORF44 | Q2HR89 | GK18 | 788 |
| HSV-1 | UL5 | P10189 | 17 | 882 |

Sources:

- ICTV Orthoherpesviridae Table 2: helicase-primase helicase subunit is UL5 (HSV-1), UL105 (HCMV), ORF44 (KSHV). DOI 10.1099/jgv.0.001673.
- Zmasek et al. 2019 DAIO: Helicase-primase ATPase subunit_ABG lists UL5, BBLF4, and ORF44. DOI 10.1016/j.virol.2019.01.005.
- Fixman, Hayward & Hayward 1992: BBLF4 is among the oriLyt trans-acting replication genes, named by homology to HSV helicase. DOI 10.1128/jvi.66.8.5030-5039.1992.
- Yokoyama et al. 1999: BBLF4 assembles with BSLF1 and BBLF2/3. DOI 10.1099/0022-1317-80-11-2879.

MSA identity / similarity (`pipeline/work/BBLF4/msa.afa`):

- EBV–KSHV: 52.3% id / 69.3% sim, n=774
- EBV–HSV-1: 38.2% id / 57.2% sim, n=785
- KSHV–HSV-1: 35.7% id / 56.0% sim, n=768

## Domain / core cut

No experimental structure of BBLF4 or ORF44. RCSB searches for P03214 and Q2HR89 returned no hits. HSV-1 UL5 has cryo-EM complexes; those cuts belong on UL5.md and are homology only here.

Published EBV facts, not a domain crystal:

- Yokoyama, Fujii, Hirata, Tamai, Kiyono, Kuzushima, Nishiyama, Fujita & Tsurumi 1999: BBLF4, BSLF1, and BBLF2/3 co-precipitate from induced B95-8 cells and from insect cells; each pair interacts.
- Fujii et al. 2000: BALF5, not BMRF1, contacts the BBLF4–BSLF1–BBLF2/3 complex. DOI 10.1128/jvi.74.6.2550-2557.2000.
- Thierry, Brennich, Round et al. 2015: recombinant 1:1:1 complex has ATPase activity strongly stimulated by ssDNA. No BBLF4 residue map. DOI 10.1007/s11262-015-1233-6.
- UniProt P03214 binding site 72–79. B95-8 sequence 72–79 is GTAGAGKS, the Walker A window. No EBV paper read here mutated K78.

Pipeline core 569–670 is a pLDDT island (`coreSource: plddt_island`), not a paper cut.

Recommended overlay core for a later rebuild: BBLF4 residues that MSA-pair with HSV-1 UL5 33–882, the 9NQP modeled span. That map is EBV 13–809. Label it homolog structure map, not an EBV crystal. If the pipeline keeps 569–670, the fit note must say pLDDT island.

## Ligands

None on BBLF4. HSV-1 UL5 complexes contain pritelivir, amenamevir, ADP, Mg, and DNA. Those ligands are HSV-1 experimental complexes and are not seated on BBLF4.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–12 | N-terminus before the UL5 33 map | predicted |
| body-n | 13–71 | Core before Walker A | predicted |
| walker | 72–79 | Walker A GTAGAGKS | uniprot |
| k78 | 78 | Walker lysine K78 | predicted |
| mid | 80–201 | Body after Walker A | predicted |
| de | 202–203 | Asp202 Glu203, MSA pair of UL5 D249 E250 | predicted |
| body-c | 204–809 | Remainder of the UL5-mapped core | predicted |

### walker 72–79 and k78 78

function: UniProt P03214 lists binding site 72–79. Sequence is GTAGAGKS. Thierry et al. 2015 measured ssDNA-stimulated ATPase of the complex, not a K78 mutant.

homologNote: MSA pairs EBV K78 with KSHV K79 and HSV K103. Zhu & Weller 1992 mutated UL5 motif residues including the Walker lysine; that is HSV numbering. DOI 10.1128/jvi.66.1.469-479.1992.

### de 202–203

function: No EBV mutant. Asp202 and Glu203 are the MSA partners of HSV-1 UL5 D249 and E250, which Bermek & Williams 2021 assign to motif II from earlier HSV work. Predicted.

homologNote: Keep D249/E250 on the UL5 page.

## Whole-protein EBV function

BBLF4 is the EBV helicase subunit of the helicase–primase complex (Fixman et al. 1992; Yokoyama et al. 1999; UniProt P03214). The three-subunit complex has ssDNA-stimulated ATPase activity (Thierry et al. 2015) and contacts BALF5 (Fujii et al. 2000).

## Gaps

- No BBLF4 structure, ligand, or published point mutant.
- Walker A assignment is UniProt plus sequence, not an EBV crystal.
- Pipeline core 569–670 is a pLDDT island.
- HSV overlay PDB is missing from this repo.

## Citations

- Baer et al. 1984. DOI 10.1038/310207a0.
- Bermek & Williams 2021. Open Biol 11:210011. DOI 10.1098/rsob.210011. HSV review only.
- Fixman, Hayward & Hayward 1992. J Virol 66:5030–5039. DOI 10.1128/jvi.66.8.5030-5039.1992.
- Fujii, Yokoyama, Kiyono et al. 2000. J Virol 74:2550–2557. DOI 10.1128/jvi.74.6.2550-2557.2000. PMID 10684269.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Thierry, Brennich, Round et al. 2015. Virus Genes 51:171–181. DOI 10.1007/s11262-015-1233-6.
- Yokoyama, Fujii, Hirata, Tamai, Kiyono, Kuzushima, Nishiyama, Fujita & Tsurumi 1999. J Gen Virol 80:2879–2887. DOI 10.1099/0022-1317-80-11-2879.
- Zhu & Weller 1992. DOI 10.1128/jvi.66.1.469-479.1992. HSV comparator only.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
