# KSHV ORF44 literature annotation

Priority chain: KSHV GK18 ORF44, UniProt Q2HR89, 788 aa.
Homologs: EBV B95-8 BBLF4, UniProt P03214, 809 aa; HSV-1 strain 17 UL5, UniProt P10189, 882 aa.
This file is KSHV-priority.

## Homolog call

Same helicase set as BBLF4.md. ICTV Table 2 names ORF44. Zmasek et al. 2019 lists UL5 / BBLF4 / ORF44.

MSA: KSHV–EBV 52.3% id / 69.3% sim, n=774; KSHV–HSV 35.7% id / 56.0% sim, n=768.

## Domain / core cut

No experimental structure of ORF44. UniProt Q2HR89 has no PDB cross-reference.

Published KSHV facts:

- Wu et al. 2001: ORF44 is the helicase component of the presumed tripartite primase–helicase with ORF56 and ORF40/41. DOI 10.1128/JVI.75.3.1487-1506.2001.
- Chen et al. 2023: ORF44, ORF56, and ORF40/41 form the helicase–primase subcomplex; ORF44 and ORF40/41 are both required for ORF56 nuclear transport. DOI 10.1128/spectrum.02254-23.
- Dong et al. 2021: NDRG1 binds ORF44 and reduces polyubiquitination of K79 and K368, increasing ORF44 stability. Single and double lysine mutants at K79 and K368 were scored by protein abundance and ubiquitination, not by ATPase. Sequence 73–80 is GTAGAGKS, so K79 is also the Walker lysine by sequence. The paper did not report an ATPase measurement for K79R. Flag-tagged ORF44 truncations mapped NDRG1 binding to residues 1–659. DOI 10.1371/journal.ppat.1009645. PMID 34077484.
- Bai et al. 2019: viperin oxidizes ORF44 M401. M401A abolished the viperin-dependent increase in ORF44 protein. Oxidation was also detected at M321, M425, M663, and M754. Sequence at 401 is M. DOI 10.1126/sciadv.aax1031.
- Sun et al. 2026 abstract: PFN1 interacts with ORF44 and promotes SQSTM1/p62-mediated autophagic degradation of ORF44. The ubiquitination site named in the abstract is PFN1 K116, not an ORF44 residue. DOI 10.1080/15548627.2026.2686417. PMID 42260986. Full text not re-read.

UniProt Q2HR89 binding site 73–80. Sequence 73–80 is GTAGAGKS.

## Ligands

None. Do not seat HSV-1 pritelivir or ADP on ORF44.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–788 | ORF44 helicase subunit | literature |
| walker | 73–80 | Walker A GTAGAGKS | uniprot |
| k79 | 79 | K79, Dong et al. 2021 ubiquitination site | literature |
| k368 | 368 | K368, Dong et al. 2021 ubiquitination site | literature |
| ndrg | 1–659 | NDRG1-binding window, Dong et al. 2021 | literature |
| m401 | 401 | Met401, Bai et al. 2019 oxidation site | literature |

function: Wu et al. 2001: ORF44 is the KSHV helicase component with ORF56 and ORF40/41. Chen et al. 2023: ORF44 and ORF40/41 are both required for ORF56 nuclear transport. Dong et al. 2021: NDRG1 reduces polyubiquitination of K79 and K368. Walker A 73–80 stays UniProt because Dong et al. 2021 mutated K79 for ubiquitination, not ATPase. No ORF44 ATPase mutant was read.

homologNote: MSA pairs KSHV K79 with EBV K78 and HSV K103. Those homolog lysines were not mutated in Dong et al. 2021. HSV UL5 structures stay on UL5.md.

## Gaps

- No ORF44 structure or ligand.
- Dong et al. 2021 did not measure helicase activity of K79R.
- Sun et al. 2026 full text not re-read.

## Citations

- Chen et al. 2023. DOI 10.1128/spectrum.02254-23. PMID 37874136.
- Bai et al. 2019. Sci Adv 5:eaax1031. DOI 10.1126/sciadv.aax1031.
- Dong et al. 2021. PLoS Pathog 17:e1009645. DOI 10.1371/journal.ppat.1009645. PMID 34077484.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Sun et al. 2026. Autophagy. DOI 10.1080/15548627.2026.2686417. PMID 42260986.
- Wu et al. 2001. DOI 10.1128/JVI.75.3.1487-1506.2001.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
