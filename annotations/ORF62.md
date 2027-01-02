# KSHV ORF62 literature annotation

Priority chain: KSHV GK18 ORF62 / Tri1, UniProt F5H8Y5, 331 aa (sequence version 1).
Homologs: EBV B95-8 BORF1, UniProt P03187, 364 aa; HSV-1 strain 17 UL38, UniProt P32888, 465 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same triplex-monomer ortholog set as BORF1.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF62 | F5H8Y5 | GK18 | 331 |
| EBV | BORF1 | P03187 | B95-8 | 364 |
| HSV-1 | UL38 (VP19C) | P32888 | 17 | 465 |

Sources: Zmasek et al. 2019 DAIO Table 2, Triplex monomer_ABG = UL38 / BORF1 / ORF62, DOI 10.1016/j.virol.2019.01.005; Henson et al. 2009 Table 1, DOI 10.1128/jvi.01733-08; UniProt F5H8Y5 recommended name Triplex capsid protein 1.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 36.6% id / 59.6% sim, n=317
- KSHV–HSV-1: 23.1% id / 35.8% sim, n=299

## Domain / core cut

Experimental structures of GK18 ORF62 on UniProt F5H8Y5: PDB 6PPB (4.30 Å), 6PPD (3.70 Å), 6PPH (3.80 Å), Gong et al. 2019, DOI 10.1016/j.cell.2019.07.035, PMID 31447177. RCSB nonpolymer and branched counts are 0.

Dai et al. 2018 capsid model PDB 6B43 maps Tri1 to UniProt Q76RF6, not F5H8Y5. 6B43 is the structure-plus-mutagenesis paper below; it is a different UniProt accession from the catalog GK18 entry. DOI 10.1038/nature25438. PMID 29342139.

Published KSHV cuts from Dai et al. 2018:

- Triplexes are heterotrimers of two Tri2 molecules and one Tri1. Tri1 anchors to the capsid floor via an N-anchor.
- Serial truncation of the ORF62 N-anchor: Tri1ΔN20 retained titre; Tri1ΔN40 and Tri1ΔN65 titres were undetectable; Tri1ΔN65 accumulated empty capsid-like particles. The paper states the Tri1 N-anchor is not required for triplex incorporation during assembly and is essential for DNA containment in C-capsids.
- The paper does not print a full numbered domain table for ORF62 trunk and third-wheel.

Gong et al. 2019: CATC-decorated Ta triplexes rotate ~120°; Tri1 N-anchor orientation stays conserved. Gong et al. 2019 triplex-groove mutants include Tri1-I280R and Tri1-L278R/I280R/L283E. Those residue numbers are KSHV ORF62.

UniProt F5H8Y5: chain 1–331; no domain or mutagenesis features on the REST record.

Recommended overlay core if KSHV is priority: no published KSHV ORF62 trunk table was read. Do not copy EBV Liu 2020 89–228 onto ORF62 as if it were a KSHV paper cut. Pipeline core on the EBV-priority trio is BORF1 89–228.

## Ligands

No small-molecule ligand. RCSB UniProt search for F5H8Y5 returned 6PPB, 6PPD, and 6PPH. Nonpolymer and branched counts are 0.

| PDB | Method | Resolution | UniProt mapping | Citation |
| --- | --- | --- | --- | --- |
| 6PPD | cryo-EM | 3.70 Å | F5H8Y5 | Gong et al. 2019 |
| 6PPH | cryo-EM | 3.80 Å | F5H8Y5 | Gong et al. 2019 |
| 6PPB | cryo-EM | 4.30 Å | F5H8Y5 | Gong et al. 2019 |
| 6B43 | cryo-EM | 4.20 Å | Q76RF6, not catalog F5H8Y5 | Dai et al. 2018 |

## Sections (KSHV numbering)

Dai et al. 2018 name the N-anchor and report truncation phenotypes without a full numbered domain table. Sections below use the truncation windows that the paper does number.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nanchor | 1–65 | N-anchor truncation window | literature |
| body | 66–331 | Trunk and third-wheel, uncut | predicted |
| tri1_dn20 | 1–20 | Dai 2018 Tri1ΔN20 | literature |
| tri1_dn40 | 1–40 | Dai 2018 Tri1ΔN40 | literature |
| i280r | 280 | Gong 2019 Tri1-I280R | literature |
| groove_triple | 278–283 | Gong 2019 Tri1-L278R/I280R/L283E | literature |

### nanchor 1–65 — N-anchor truncation window

function: Dai et al. 2018 Tri1ΔN65 removes this window. Titre undetectable; empty capsid-like particles accumulate. Nested literature rows tri1_dn20 and tri1_dn40 record Tri1ΔN20 and Tri1ΔN40. Covering nanchor 1–65 stays literature.

homologNote: EBV Liu et al. 2020 N-anchor is BORF1 1–88. HSV-1 Dai & Zhou 2018 names a VP19C N-anchor without an EBV-style numbered table in the main text used here.

### body 66–331 — Trunk and third-wheel, uncut

function: Dai et al. 2018 models Tri1 third-wheel and trunk but does not print residue bounds in the main text used here. Nested literature rows i280r and groove_triple record Gong et al. 2019 Tri1-I280R and Tri1-L278R/I280R/L283E. Covering body 66–331 stays predicted. UniProt chain ends at 331.

homologNote: EBV Liu et al. 2020 trunk 89–228 and third-wheel 229–364 are EBV paper cuts.

## Whole-protein KSHV function

Dai et al. 2018: ORF62 Tri1 plus two ORF26 Tri2 copies form the triplex; N-anchor truncations Tri1ΔN40 and Tri1ΔN65 abolish detectable virions. Gong et al. 2019: periportal triplexes contact the portal clip base. UniProt F5H8Y5 FUNCTION is the family triplex-monomer text.

## Gaps

- No numbered KSHV ORF62 trunk / third-wheel table was read from Dai et al. 2018 or Gong et al. 2019.
- PDB 6B43 maps to Q76RF6, not catalog F5H8Y5.
- UniProt F5H8Y5 has no domain features.
- No small-molecule ligand.

## Citations

- Dai et al. 2018. Nature 553:521–525. DOI 10.1038/nature25438. PMID 29342139.
- Dai & Zhou 2018. Science 360:eaao7298. DOI 10.1126/science.aao7298. PMID 29622628.
- Gong et al. 2019. DNA-Packing Portal and Capsid-Associated Tegument Complexes in the Tumor Herpesvirus KSHV. Cell. DOI 10.1016/j.cell.2019.07.035. PMID 31447177.
- Henson et al. 2009. J Virol 83:3877–3890. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Liu et al. 2020. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
