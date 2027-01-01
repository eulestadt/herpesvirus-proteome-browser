# EBV BSLF1 literature annotation

Priority chain: EBV B95-8 BSLF1, UniProt P03193, 874 aa (sequence version 1).
Homologs: KSHV GK18 ORF56, UniProt F5HIN0, 843 aa; HSV-1 strain 17 UL52, UniProt P10236, 1058 aa.
This file is EBV-priority. HSV-1 primase structures stay in homolog notes.

## Homolog call

Reciprocal helicase-primase primase orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BSLF1 | P03193 | B95-8 | 874 |
| KSHV | ORF56 | F5HIN0 | GK18 | 843 |
| HSV-1 | UL52 | P10236 | 17 | 1058 |

Sources: ICTV Table 2 names UL52 / UL70 / ORF56; Zmasek et al. 2019 DAIO DNA primase_ABG lists UL52, BSLF1, and ORF56; Fixman, Hayward & Hayward 1992 name BSLF1 as the primase homolog.

MSA: EBV–KSHV 37.6% id / 54.4% sim, n=811; EBV–HSV 26.0% id / 42.9% sim, n=818; KSHV–HSV 28.0% id / 45.1% sim, n=804.

## Domain / core cut

No experimental structure of BSLF1 or ORF56. UniProt P03193 and F5HIN0 have no PDB cross-reference.

Published EBV facts:

- Fixman, Hayward & Hayward 1992: BSLF1 is required in the oriLyt cotransfection set.
- Gao et al. 1998: Myc-BSLF1 is perinuclear alone; with BBLF2/3 it forms a primase subcomplex that Zta moves to the nucleus. The N-terminal 25 aa of Zta are required for that primase-subcomplex interaction.
- Yokoyama et al. 1999: BSLF1 interacts with BBLF4 and with BBLF2/3. The paper names a DXD motif by homology to UL52 and does not give EBV residue numbers.
- Fujii et al. 2000: BSLF1 contacts BALF5.
- Thierry et al. 2015: BSLF1 is the primase subunit of the 1:1:1 complex. Individual BSLF1 was insoluble in that expression system.
- Sompallae et al. 2008: GST-BSLF1 cleaved Ub-GFP and Ub-AMC. C819A reduced Ub-AMC hydrolysis; C824A alone did not; the C819A/C824A double mutant decreased further. C462A had no effect. The paper writes DxD motif aa 481–498 and zinc finger aa 782–829. B95-8 sequence 481–498 is EQLFVSRHEYFNPRLPVC and does not contain DLD. Residues 503–505 are DLD. The paper did not assay primase activity of the cysteine mutants. DOI 10.1128/JVI.01113-08. PMID 18715931.
- UniProt P03193 HAMAP: sites 503 and 505 essential for primase activity; zinc finger 786–824 CHC2-type. MobiDB disordered 848–874. Sequence at 503 and 505 is D and D. No EBV paper read here mutated D503 or D505. Thierry et al. 2015 measured the complex and did not mutate BSLF1 D503 or D505. The C-terminal disordered window 848–874 has no published EBV point mutant.

HSV-1 UL52 domain cuts from Baranovskiy et al. 2025 are HSV biology. MSA maps are alignment output, not EBV paper cuts.

Pipeline core 2–835 is the MSA map of HSV-1 UL52 15–1045 modeled in 9NQP, labeled homolog structure map.

## Ligands

None on BSLF1. HSV-1 UL52 complexes contain Zn, DNA, pritelivir, and amenamevir. Those are HSV-1 structures. Do not seat Zn on BSLF1.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–874 | BSLF1 primase subunit | literature |
| somp-dxd | 481–498 | Sompallae et al. 2008 named DxD window | literature |
| dxd | 503–505 | DLD, UniProt essential sites | uniprot |
| zf | 782–829 | Sompallae et al. 2008 zinc-finger window | literature |
| c819 | 819 | Cys819, Sompallae et al. 2008 mutant | literature |
| c824 | 824 | Cys824, Sompallae et al. 2008 mutant | literature |
| ctail | 848–874 | Disordered C-terminus | uniprot |

### somp-dxd 481–498 and dxd 503–505

function: Sompallae et al. 2008 named a DxD window at 481–498 and did not mutate it. B95-8 residues 503–505 are DLD. UniProt marks D503 and D505 essential for primase activity by HAMAP. No EBV D503 or D505 mutant was read.

homologNote: MSA pairs EBV D503/D505 with KSHV D500/D502 and HSV D628/D630. Dracheva et al. 1995 and Klinedinst & Challberg 1994 mutated the HSV UL52 DxD; those are HSV papers.

### zf 782–829, c819, c824

function: Sompallae et al. 2008 named zinc finger 782–829 and mutated C819 and C824 in a ubiquitin-cleavage assay. Sequence includes C786, H791, C819, C824. UniProt zinc finger is 786–824. Primase activity of the C819A mutant was not measured in that paper.

homologNote: MSA pairs EBV C819/C824 with HSV C1023/C1028. Baranovskiy et al. 2025 and Biswas & Weller 1999 assign those HSV cysteines to the UL52 zinc finger. That assignment is HSV evidence.

## Whole-protein EBV function

BSLF1 is required for oriLyt replication (Fixman, Hayward & Hayward 1992), assembles with BBLF4 and BBLF2/3 (Yokoyama et al. 1999), contacts BALF5 (Fujii et al. 2000), and is relocalized with BBLF2/3 by Zta (Gao et al. 1998). Sompallae et al. 2008 measured ubiquitin cleavage by recombinant BSLF1.

## Gaps

- No BSLF1 structure or ligand.
- Sompallae et al. 2008 DxD bounds 481–498 do not match B95-8 DLD 503–505.
- No EBV D503/D505 primase mutant.
- HSV domain maps are not EBV cuts.

## Citations

- Baranovskiy et al. 2025. DOI 10.1126/sciadv.adz1989. HSV structure only.
- Biswas & Weller 1999. HSV zinc-finger comparator. Citation already in catalog if used.
- Dracheva et al. 1995. DOI 10.1074/jbc.270.23.14148. HSV comparator only.
- Fixman, Hayward & Hayward 1992. DOI 10.1128/jvi.66.8.5030-5039.1992.
- Fujii et al. 2000. DOI 10.1128/JVI.74.6.2550-2557.2000.
- Gao et al. 1998. DOI 10.1128/JVI.72.11.8559-8567.1998.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Klinedinst & Challberg 1994. DOI 10.1128/jvi.68.6.3693-3701.1994. HSV comparator only.
- Sompallae et al. 2008. J Virol 82:10477–10486. DOI 10.1128/JVI.01113-08. PMID 18715931.
- Thierry et al. 2015. DOI 10.1007/s11262-015-1233-6.
- Yokoyama et al. 1999. DOI 10.1099/0022-1317-80-11-2879.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
