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

- ICTV Orthoherpesviridae Table 2: helicase-primase helicase subunit is UL5 (HSV-1), UL105 (HCMV), ORF44 (KSHV). Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Zmasek et al. 2019 DAIO: Helicase-primase ATPase subunit_ABG lists UL5, BBLF4, and ORF44. DOI 10.1016/j.virol.2019.01.005.
- Fixman, Hayward & Hayward 1992: BBLF4 is among the oriLyt trans-acting replication genes, named as the helicase homolog by sequence comparison with HSV. DOI 10.1128/jvi.66.8.5030-5039.1992.
- Yokoyama et al. 1999: BBLF4 assembles with BSLF1 and BBLF2/3. DOI 10.1099/0022-1317-80-11-2879.

MSA identity / similarity (`pipeline/work/BBLF4/msa.afa`):

- EBV–KSHV: 52.3% id / 69.3% sim, n=774
- EBV–HSV-1: 38.2% id / 57.2% sim, n=785
- KSHV–HSV-1: 35.7% id / 56.0% sim, n=768

## Domain / core cut

No experimental structure of BBLF4 or ORF44. UniProt P03214 and Q2HR89 have no PDB cross-reference. HSV-1 UL5 has cryo-EM complexes; those cuts belong on UL5.md and are homology only here.

Published EBV facts, not a domain crystal:

- Fixman, Hayward & Hayward 1992: BBLF4 is required in the oriLyt cotransfection set.
- Gao et al. 1998: Myc-BBLF4 is cytoplasmic when expressed alone; Zta cotransfection moves it to the nucleus. Zta activation-domain residues 1–133 bind Myc-BBLF4. The N-terminal 25 aa of Zta are not required for the BBLF4 interaction. DOI 10.1128/JVI.72.11.8559-8567.1998.
- Yokoyama et al. 1999: BBLF4, BSLF1, and BBLF2/3 co-precipitate from induced B95-8 cells and from insect cells; each pair interacts. The paper states that BBLF4 possesses the six conserved SF1 helicase motifs and cites unpublished alignment, without residue numbers.
- Fujii et al. 2000: BALF5, not BMRF1, contacts the BBLF4–BSLF1–BBLF2/3 complex; each of the three subunits contacts BALF5. DOI 10.1128/JVI.74.6.2550-2557.2000.
- Liao, Wu & Hayward 2001: GFP-BBLF4 is cytoplasmic alone; Zta moves it into the nucleus. The BBLF4 contact maps to Zta residues 22–86. DOI 10.1128/JVI.75.18.8792-8802.2001.
- Thierry et al. 2015: recombinant 1:1:1 complex has ATPase activity strongly stimulated by ssDNA. Free BBLF4 showed no significant ATPase activity. No BBLF4 residue map. DOI 10.1007/s11262-015-1233-6.
- UniProt P03214 binding site 72–79, HAMAP ATP site. B95-8 sequence 72–79 is GTAGAGKS. No EBV paper read here mutated K78.

Pipeline core 13–809 is the MSA map of HSV-1 UL5 33–882, labeled homolog structure map, not an EBV crystal.

## Ligands

None on BBLF4. HSV-1 UL5 complexes contain pritelivir, amenamevir, ADP, Mg, and DNA. Those ligands are HSV-1 experimental complexes and are not seated on BBLF4.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–809 | BBLF4 helicase subunit | literature |
| nterm | 1–12 | N-terminus before the UL5 33 map | predicted |
| r37 | 37 | Arg37, named as Arg37Lys | literature |
| walker | 72–79 | Walker A GTAGAGKS | uniprot |
| k78 | 78 | Walker lysine K78 | uniprot |
| l322 | 322 | Leu322, named as BBLF4-L322M | literature |
| a339 | 339 | Ala339, named as Ala339Thr | literature |
| motif2 | 202–203 | Asp202 Glu203, MSA pair of UL5 D249 E250 | predicted |

### chain 1–809

function: Fixman, Hayward & Hayward 1992 place BBLF4 in the oriLyt replication set. Yokoyama et al. 1999 show tripartite assembly. Gao et al. 1998 and Liao, Wu & Hayward 2001 show Zta-dependent nuclear relocalization. Fujii et al. 2000 show contact with BALF5. Thierry et al. 2015 measure ssDNA-stimulated ATPase of the complex.

### r37 37

function: Borozan, Zapatka, Frappier & Ferretti 2018 named BBLF4 Arg37Lys in Table 4. The change was found in 100% of gastric-carcinoma EBV isolates compared with B95-8. Sequence at 37 is R. The paper assembled clinical genomes. It did not mutate R37 or measure helicase activity.

homologNote: MSA pairs EBV R37 with KSHV N39 and HSV-1 Q57. Borozan et al. 2018 named the EBV residue only.

### walker 72–79 and k78 78

function: UniProt P03214 lists ATP binding site 72–79 by HAMAP. Sequence is GTAGAGKS, K78. Thierry et al. 2015 measured ATPase of the complex, not a K78 mutant. Yokoyama et al. 1999 named six SF1 motifs without residue numbers. Confidence stays UniProt.

homologNote: MSA pairs EBV K78 with KSHV K79 and HSV K103. Dong et al. 2021 mutated KSHV K79 in a ubiquitination assay, not an ATPase assay. Zhu & Weller 1992 mutated UL5 motif residues including the Walker lysine; that is HSV numbering.

### l322 322

function: Luo, Huang, Shi, Chen, Xiang, Ren, Xia & Tang 2026 named BBLF4-L322M, c.964C>A, and reported that this variant remained independently associated with poorer overall survival in Guangxi nasopharyngeal carcinoma after adjustment for age and stage. Sequence at 322 is L. The paper sequenced clinical genomes. It did not mutate L322 or measure helicase activity.

homologNote: MSA pairs EBV L322 with KSHV M321 and HSV-1 M369. Luo et al. 2026 named the EBV residue only.

### a339 339

function: Borozan, Zapatka, Frappier & Ferretti 2018 named BBLF4 Ala339Thr in Table 4. The change was found in at least 60% of gastric-carcinoma EBV isolates compared with B95-8. Sequence at 339 is A. The paper assembled clinical genomes. It did not mutate A339 or measure helicase activity.

homologNote: MSA pairs EBV A339 with KSHV L338 and HSV-1 A386. Borozan et al. 2018 named the EBV residue only.

### motif2 202–203

function: No EBV mutant. Asp202 and Glu203 are the MSA partners of HSV-1 UL5 D249 and E250 named by Baranovskiy et al. 2025. Predicted homology map. Yokoyama et al. 1999 named six SF1 motifs without residue numbers.

## Gaps

- No BBLF4 structure or ligand. No published BBLF4 point-mutant assay was read. Luo et al. 2026 named L322 as a sequenced variant, not as a helicase mutant. Borozan et al. 2018 named R37 and A339 as sequenced gastric-carcinoma variants, not as helicase mutants.
- Walker A assignment is UniProt plus sequence, not an EBV crystal.
- SF1 motif windows other than the sequence Walker A are HSV maps.
- Overlay core 13–809 is a homolog structure map.

## Citations

- Baranovskiy et al. 2025. DOI 10.1126/sciadv.adz1989. HSV comparator only.
- Chen et al. 2023. DOI 10.1128/spectrum.02254-23. PMID 37874136. KSHV comparator only.
- Dong et al. 2021. PLoS Pathog 17:e1009645. DOI 10.1371/journal.ppat.1009645. PMID 34077484. KSHV comparator only.
- Fixman, Hayward & Hayward 1992. DOI 10.1128/jvi.66.8.5030-5039.1992.
- Fujii et al. 2000. DOI 10.1128/JVI.74.6.2550-2557.2000. PMID 10684269.
- Gao et al. 1998. J Virol 72:8559–8567. DOI 10.1128/JVI.72.11.8559-8567.1998.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Liao, Wu & Hayward 2001. J Virol 75:8792–8802. DOI 10.1128/JVI.75.18.8792-8802.2001. PMID 11507224.
- Borozan, Zapatka, Frappier & Ferretti 2018. J Virol 92:e01239-17. DOI 10.1128/JVI.01239-17. PMID 29093097.
- Luo, Huang, Shi, Chen, Xiang, Ren, Xia & Tang 2026. Microbiol Spectr 14:e02927-25. DOI 10.1128/spectrum.02927-25. PMID 42059632.
- Thierry et al. 2015. DOI 10.1007/s11262-015-1233-6.
- Yokoyama et al. 1999. DOI 10.1099/0022-1317-80-11-2879.
- Zhu & Weller 1992. DOI 10.1128/jvi.66.1.469-479.1992. HSV comparator only.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
