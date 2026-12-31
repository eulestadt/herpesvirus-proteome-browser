# KSHV ORF52 — KicGAS tegument protein

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Catalog homologs: none. ORF52 is not HSV-1 VP16.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF52 |
| UniProt | Q2HR80, 131 aa, reviewed, sequence version 1 |
| Protein | Tegument protein ORF52; KicGAS |
| Sequence source | UniProt Q2HR80; GK18 proteome UP000000942 |

## Homolog call

**none** in `public/data/catalog.json`.

Literature comparison, not a catalog edge:

- ViralZone pairs BLRF2 · ORF52. https://viralzone.expasy.org/5636
- Catalog lists EBV BLRF2 as unique. This pass does not overlay BLRF2.
- Hew et al. 2015 compared HSV-1 VP22 core with gamma ORF52 folds. That is a labeled structure comparison, not a catalog edge. VP22 is HSV-1 UL49, catalog-unique.

Current trio JSON: one KSHV chain; pipeline pLDDT island 42–103; no shared globular core overlay.

## Published domain / core cut

Wu et al. 2015: ORF52 inhibits cGAS DNA sensing.

Li et al. 2016: ORF52 is an abundant tegument protein required for infectious progeny.

Bhowmik et al. 2021: oligomerization residues I21, L24, N28, L31; L17A and E27A did not change oligomerization. Domain III R-cluster 117–120 required for DNA binding and cGAS inhibition when all four arginines are mutated. UniProt mutagenesis matches these calls, with some extra silent mutants.

Bhowmik et al. 2022 (PDB 7TDQ, 2.50 Å): KicGAS 9–95, L62M. L-shaped monomer; α2 antiparallel dimer; α1 leucine-zipper oligomer. Zipper residues L17, I21, L24, E27, N28, L31, R32, L35. Dimer salt bridge E52–R75.

Xu et al. 2021: ORF52 and other viral tegument proteins restrict cGAS-DNA phase separation.

**Recommended overlay core:** none for a catalog overlay. Experimental fragment is ORF52 9–95 in 7TDQ. Pipeline island 42–103 is not the crystal cut.

## Sections (KSHV ORF52 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| ntail | 1–8 | N-terminus missing from 7TDQ | literature |
| zip | 9–35 | α1 leucine zipper, including I21 L24 N28 L31 | literature |
| dimer | 36–95 | α2 dimer body, crystal end | literature |
| linker | 96–116 | Approach to the R-cluster | literature |
| rcluster | 117–120 | Basic RRRR DNA-binding cluster | literature |
| ctail | 121–131 | Closing tail; UniProt disordered 103–131 | uniprot |

## Function and homologNote drafts

Function: Wu 2015, Li 2016, Bhowmik 2021/2022, Xu 2021 as above. UniProt phosphoserine 123.

HomologNote: No catalog homolog. EBV BLRF2 RS motif S148/S150 (Duarte et al. 2013) is EBV numbering. Do not paste ORF52 117–120 onto BLRF2. Hew et al. 2015 VP22 comparison is labeled and does not make ORF52 a VP22 homolog in this catalog. ORF52 is not VP16.

## Ligands

No small-molecule ligand. 7TDQ is apo ORF52 9–95 L62M.

| PDB | Method | Notes |
| --- | --- | --- |
| 7TDQ | X-ray 2.50 Å | UniProt Q2HR80, chains 9–95. Bhowmik et al. 2022. |

## Honest gaps

- 7TDQ construct carries L62M.
- Pipeline island 42–103 is not the crystal cut.
- BLRF2 remains catalog-unique.

## Citations (DOI or PubMed verified)

1. Glenn et al. 1999. DOI 10.1128/JVI.73.8.6953-6963.1999. PubMed 10400794.
2. Wu et al. 2015. DOI 10.1016/j.chom.2015.07.015. PubMed 26320998.
3. Li et al. 2016. DOI 10.1128/JVI.02675-15. PubMed 27009954.
4. Xu et al. 2021. DOI 10.1016/j.molcel.2021.05.002. PubMed 34015248.
5. Bhowmik et al. 2021. DOI 10.1093/nar/gkab689. PubMed 34387695.
6. Bhowmik et al. 2022. Structural basis of higher order oligomerization of KSHV inhibitor of cGAS. Proc Natl Acad Sci U S A 119:e2200285119. DOI 10.1073/pnas.2200285119. PubMed 35939686. PDB 7TDQ.
7. Duarte et al. 2013. DOI 10.1371/journal.pone.0053512. BLRF2 comparison only.
8. Hew et al. 2015. DOI 10.1099/vir.0.000078. PubMed 26068188. VP22 structure comparison only.

PDB DOI: 10.2210/pdb7TDQ/pdb.
