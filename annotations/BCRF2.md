# EBV BCRF2 literature annotation

Priority chain: EBV B95-8 catalog BCRF2, UniProt Q8AZK8, 383 aa, unreviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for the Cai et al. 2017 BCRF2 localization row. No BCRF2 biochemical function or residue cut was found.

This file is EBV-priority. The trio sequence matches UniProt Q8AZK8.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), catalog strain B95-8 |
| Catalog id | BCRF2 |
| UniProt | Q8AZK8, 383 aa, TrEMBL |
| Protein | Uncharacterized protein |
| Sequence source | UniProt Q8AZK8; proteome UP000153037 |

UniProt lists gene BCRF2, no FUNCTION comment, no PDB cross-reference, and feature Non-terminal residue 1. Residue 1 is valine, not methionine. The FASTA header calls the entry a fragment.

The catalog BCRF2 sequence is identical to catalog BWRF1 (A0ACM8RH27) and to BWRF1_A0ACM8RH28 through BWRF1_A0ACM8RH33. These ids are the same polypeptide. This note records papers that name BCRF2. It does not copy BWRF1 ORF papers onto BCRF2, and it does not invent a second biology.

BCRF1 (UniProt P03180, viral interleukin-10) is a different catalog protein. UniProt BcRF1 carries a caution about confusion with BCRF1. Neither name is this chain.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BCRF2 | Q8AZK8 | B95-8 | 383 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BCRF2`. `homologSource` is null. Identity with the BWRF1 catalog chains is a sequence fact inside EBV, not a KSHV or HSV-1 homolog edge.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observation that names BCRF2:

- Cai et al. 2017 cloned EBV ORFs, including a start methionine, fused them to EYFP, and scored localization in COS-7 cells. Table 1 lists BCRF2 as unknown function and reports “Nuclear obviously > Cytoplasmic, without nucleolus.” The literature-localization column for BCRF2 is N/A. The paper names no BCRF2 residue cut. DOI 10.18632/oncotarget.19549. PMID 29050259.

Papers that do not support a BCRF2 residue cut:

- PubMed `BCRF2[Title/Abstract]` returned 0 records. The Cai 2017 BCRF2 row is in a table, not in the abstract.
- Salsman et al. 2008 Table S1 lists EBV proteins from a B95-8 library and does not list BCRF2. DOI 10.1371/journal.ppat.1000100. PMID 18617993.
- Ba Abdullah et al. 2017 and Bridges et al. 2019 discuss the BWRF1 ORF and the IR1 inverted repeat. Those papers name BWRF1, not BCRF2, and are not copied here as BCRF2 results.
- Cai et al. 2017 also list a BWRF1 row whose function column is EBNA-LP. That row is not a BCRF2 result.

AlphaFold pLDDT on the local BCRF2 model: mean 56.5, max 81.1. Short islands ≥ 70 include 157–178. pLDDT is not used to name a motif.

## Ligands

No experimental structure. RCSB UniProt search for Q8AZK8 returned no entry. Full-text RCSB search for `BcRF1` returned BCRF1 / viral IL-10 structures 1VLK, 1Y6M, and 1Y6N (UniProt P03180). Those structures are not BCRF2.

## Sections (EBV BCRF2 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–383 | Full catalog chain, identical to BWRF1 | literature |

### chain 1–383 — Full catalog chain, identical to BWRF1

function: Cai et al. 2017 expressed EYFP-tagged BCRF2 in COS-7 cells and scored localization as nuclear obviously greater than cytoplasmic, without nucleolus. The paper lists BCRF2 as unknown function and names no residue cut. Catalog BCRF2 is the same 383-aa sequence as BWRF1 and the six BWRF1 duplicate accessions; this sentence records the BCRF2-named localization only. UniProt Q8AZK8 lists no FUNCTION comment. Residue 1 is valine. Cai et al. 2017 cloned B95-8 ORFs with a start methionine; this catalog chain is the UniProt fragment that starts at valine.

homologNote: No KSHV or HSV-1 homolog.

## Search note

PubMed searches used: `BCRF2[Title/Abstract]` with Epstein-Barr or EBV (0 records); `BCRF2[Title/Abstract]` alone (0 records). Full text of Cai et al. 2017 was read because a localization table names BCRF2. Salsman et al. 2008 Table S1 was read and does not list BCRF2. RCSB searches used UniProt Q8AZK8 (no hits) and the text query `BCRF2` (no hits). UniProt Q8AZK8 was read in full. The sequence was compared with every catalog BWRF1 accession.

## Gaps

- No BCRF2 biochemical-function paper or residue mutant.
- Catalog chain has no initiator methionine.
- Cai et al. 2017 localization is from tagged overexpression in COS-7 cells, not from infected cells.
- No experimental structure.

## Citations

- Cai et al. 2017. Oncotarget 8:70006–70034. DOI 10.18632/oncotarget.19549. PMID 29050259.
- Salsman et al. 2008. PLoS Pathog 4:e1000100. DOI 10.1371/journal.ppat.1000100. PMID 18617993. Table S1 does not list BCRF2.
- Ba Abdullah et al. 2017. J Virol 91:e00920-17. DOI 10.1128/JVI.00920-17. PMID 28904201. Names BWRF1, not BCRF2.
- Bridges et al. 2019. Philos Trans R Soc Lond B Biol Sci 374:20180299. DOI 10.1098/rstb.2018.0299. PMID 30955492. Names BWRF1, not BCRF2.
- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149. Genome sequence only; the paper is not a BCRF2 function paper.
- Sequence identity with BWRF1 is from the catalog / UniProt sequences listed above, not from a paper.
