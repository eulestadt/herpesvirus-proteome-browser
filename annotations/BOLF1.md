# EBV BOLF1 — inner tegument protein

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. EBV biology is not copied onto KSHV ORF63 or HSV-1 UL37 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BOLF1 |
| UniProt | P03189, 1239 aa, reviewed, sequence version 1 |
| Protein | Inner tegument protein; large tegument protein-binding protein |
| Sequence source | UniProt P03189; B95-8 proteome UP000153037 |

UniProt FUNCTION is family-level secondary-envelopment text. UniProt: C-terminus interacts with large tegument protein; region 618–1239 interaction with LTP.

## Homolog call

Catalog homologs: KSHV ORF63 (F5HEU7, 928 aa) and HSV-1 UL37 (P10221, 1123 aa). ViralZone pairs UL37 · BOLF1 · ORF63.

MSA on `pipeline/work/BOLF1/msa.afa`:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| BOLF1 vs ORF63 | 27.1% | 42.7% | 892 |
| BOLF1 vs UL37 | 23.6% | 36.4% | 955 |
| ORF63 vs UL37 | 16.0% | 30.5% | 817 |

Catalog `hasCore` is true. Current pipeline core is EBV BOLF1 homolog-map envelope **18–544**. HSV fit n = 44, RMSD 2.07 Å. This pass does not rewrite that fit.

## Published domain / core cut

No BOLF1 crystal. RCSB search for P03189 returned no hit.

Masud et al. 2019 Virology: BOLF1 knockout leaves protein expression, DNA synthesis, and extracellular particle release largely intact and lowers infectivity; nuclear transport of incoming nucleocapsids drops. BOLF1 interacts with BKRF4 and with BPLF1. No BOLF1 residue map of those contacts was reported beyond UniProt region 618–1239.

UniProt: disordered 1–20, 672–708, 1090–1239.

**Recommended overlay core:** none published. HSV-1 UL37N crystal domains (Koenigsberg & Heldwein 2017) are HSV-1 cuts and are not transferred onto BOLF1. Live overlay core is homolog-map envelope 18–544. The previous 836–936 window was a pLDDT island, not a published BOLF1 domain.

## Sections (EBV BOLF1 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–617 | N-terminal body before the UniProt LTP-interaction region | uniprot |
| ltp | 618–1239 | UniProt LTP-interaction region | uniprot |
| cdis | 1090–1239 | Disordered C-terminus nested in the LTP region | uniprot |
| pep1160 | 1160–1174 | BOLF1 antiserum peptide | literature |

## Function and homologNote drafts

Function: Masud et al. 2019 Virology knockout and BKRF4/BPLF1 interactions. Johannsen et al. 2004 detected BOLF1 in purified virions. Masud et al. 2019 Virology printed the B95-8 antiserum peptide NH2-DIDTAARAQKVETSC-COOH. Catalog P03189 1160–1174 is DIDTAARAQKVETSC. That window is an antibody-epitope print, not a functional domain mutant.

HomologNote: Koenigsberg & Heldwein 2017 UL37N domains, Zhao et al. 2016 UL37 RIG-I deamidation, and Zhang et al. 2018 CHOM UL37 cGAS deamidation are HSV-1 papers. Gregory et al. 2011 ORF63 inflammasome inhibition is KSHV. Do not write UL37 deamidase Cys819/Cys850 or ORF63 NLRP1 binding onto BOLF1. Masud et al. 2019 Virology themselves compare BOLF1 with HSV UL37 and KSHV ORF63; that comparison is labeled.

## Ligands

None. No PDB.

## Honest gaps

- Nested literature row pep1160 is the Masud et al. 2019 Virology antiserum peptide. No BOLF1 crystal, no published BOLF1 domain deletion series.
- UniProt 618–1239 LTP contact was not re-derived from an EBV truncation table in this pass.
- Pipeline core is homolog-map envelope 18–544. HSV fit n = 44, RMSD 2.07 Å.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DOI 10.1038/310207a0. PubMed 6087149.
2. Johannsen et al. 2004. DOI 10.1073/pnas.0407320101. PubMed 15534216.
3. Masud et al. 2019 Virology. The BOLF1 gene is necessary for effective Epstein-Barr viral infectivity. Virology 531:114–125. DOI 10.1016/j.virol.2019.02.015. PubMed 30856483.
4. Koenigsberg & Heldwein 2017. DOI 10.1128/JVI.01244-17. PubMed 28768862. Homolog structure only.
5. Zhao et al. 2016. DOI 10.1016/j.chom.2016.10.011. PubMed 27866900. Homolog comparison only.
6. Gregory et al. 2011. DOI 10.1126/science.1199478. PubMed 21252346. Homolog comparison only.
