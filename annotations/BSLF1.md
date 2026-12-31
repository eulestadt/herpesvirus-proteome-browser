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

Sources: ICTV Table 2 names UL52 / UL70 / ORF56; Zmasek et al. 2019 DAIO DNA primase_ABG lists UL52, BSLF1, and ORF56; Fixman et al. 1992 and Yokoyama et al. 1999 treat BSLF1 as the EBV primase subunit.

MSA: EBV–KSHV 37.6% id / 54.4% sim, n=811; EBV–HSV 26.0% id / 42.9% sim, n=818; KSHV–HSV 28.0% id / 45.1% sim, n=804.

## Domain / core cut

No experimental structure of BSLF1 or ORF56. RCSB searches for P03193 and F5HIN0 returned no hits.

Published EBV facts:

- Yokoyama et al. 1999: BSLF1 interacts with BBLF4 and with BBLF2/3.
- Fujii et al. 2000: BSLF1 is part of the complex that contacts BALF5.
- UniProt P03193: sites 503 and 505 essential for primase activity; zinc finger 786–824 CHC2-type; disordered 848–874. These are UniProt features. Sequence at 503 and 505 is D and D. No EBV paper read here mutated D503/D505.

HSV-1 UL52 domain cuts from Baranovskiy et al. 2025, mapped with this trio’s MAFFT and labeled homology:

| Baranovskiy 2025 UL52 cut | BSLF1 map |
| --- | --- |
| NTD 1–408 | 1–323 |
| MD / AEP 409–887 | 324–698 |
| CTD 912–1058 | 727–874 |
| D628 / D630 | D503 / D505 |
| Zn C988 H993 C1023 C1028 | C786 H791 C819 C824 |

Pipeline core 125–298 is a pLDDT island, not a paper cut.

Recommended overlay core for a later rebuild: BSLF1 1–874 is the chain; a homology core can use the mapped MD 324–698 plus CTD 727–874, labeled HSV-structure map. Do not treat 125–298 as a published primase domain.

## Ligands

None on BSLF1. HSV-1 UL52 complexes contain Zn, DNA, pritelivir, and amenamevir. Those are HSV-1 structures.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| ntd | 1–323 | NTD, HSV map | predicted |
| md | 324–698 | Primase MD, HSV map | predicted |
| dxd | 503–505 | DxD, UniProt essential sites | uniprot |
| linker | 699–726 | Linker between mapped MD and CTD | predicted |
| ctd | 727–874 | CTD, HSV map | predicted |
| zf | 786–824 | Zinc finger | uniprot |
| ctail | 848–874 | Disordered C-terminus | uniprot |

### dxd 503–505

function: UniProt P03193: D503 and D505 essential for primase activity. No EBV mutagenesis paper was read. Sequence is DLD at 503–505.

homologNote: MSA pairs EBV D503/D505 with KSHV D500/D502 and HSV D628/D630. Klinedinst & Challberg 1994 and Dracheva et al. 1995 mutated the HSV UL52 DxD; those are HSV papers. DOI 10.1128/jvi.68.6.3693-3701.1994; DOI 10.1074/jbc.270.23.14148.

### zf 786–824

function: UniProt zinc finger 786–824. Sequence includes C786, H791, C819, C824, the MSA partners of the UL52 CTD zinc ligands named by Baranovskiy et al. 2025. No EBV zinc-site mutant was read.

homologNote: Baranovskiy et al. 2025: UL52 C1023A/C1028A disrupt zinc binding and primase activity. HSV numbering.

## Whole-protein EBV function

BSLF1 is the EBV primase subunit (UniProt P03193; Yokoyama et al. 1999). It assembles with BBLF4 and BBLF2/3 and contacts BALF5 (Fujii et al. 2000).

## Gaps

- No BSLF1 structure, ligand, or published point mutant.
- Domain ranges other than UniProt DxD and zinc finger are HSV maps.
- Pipeline core 125–298 is a pLDDT island.

## Citations

- Baranovskiy et al. 2025. DOI 10.1126/sciadv.adz1989. HSV structure only.
- Dracheva, Koonin & Crute 1995. J Biol Chem 270:14148–14153. DOI 10.1074/jbc.270.23.14148. PMID 7775476. HSV comparator only.
- Fixman et al. 1992. DOI 10.1128/jvi.66.8.5030-5039.1992.
- Fujii et al. 2000. DOI 10.1128/jvi.74.6.2550-2557.2000.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Klinedinst & Challberg 1994. J Virol 68:3693–3701. DOI 10.1128/jvi.68.6.3693-3701.1994. PMID 8189507. HSV comparator only.
- Yokoyama, Fujii, Hirata, Tamai, Kiyono, Kuzushima, Nishiyama, Fujita & Tsurumi 1999. DOI 10.1099/0022-1317-80-11-2879.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
