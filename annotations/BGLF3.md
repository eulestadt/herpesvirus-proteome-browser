# EBV BGLF3 literature annotation

Priority chain: EBV B95-8 BGLF3, UniProt P03220, 332 aa, reviewed.
Homolog call: **none** in the catalog.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. The trio sequence matches UniProt P03220. Residue 42 is threonine.

BGLF3.5 (UniProt Q2MG96, 153 aa) is a different catalog protein. The two sequences are different.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BGLF3 |
| UniProt | P03220 (UL95_EBVB9), 332 aa, reviewed |
| Protein | Late gene expression regulator BGLF3 |
| Sequence source | UniProt P03220; proteome UP000153037 |

UniProt FUNCTION: part of vPIC. SUBUNIT: BGLF3–BFRF2–BVLF1 trimer and vPIC. PTM: threonine phosphorylation is necessary for the trimer, for vPIC-dependent late genes, and for new particles. MUTAGENESIS 42: T42 change decreases vPIC-dependent late genes and particle production, with no effect on early genes, DNA replication, or vPIC-independent late genes, and loss of the BFRF2/BVLF1 complex. SIMILARITY: herpesviridae UL95 family. That family comment is not a catalog homolog edge.

Johannsen et al. 2004 wrote that an EBV homolog of HSV-1 UL14 (BGLF3) was not significantly detected in purified virions. That sentence is a detection result, not a homolog edge in this catalog.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BGLF3 | P03220 | B95-8 | 332 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BGLF3`. `homologSource` is null.

Current trio JSON `BGLF3.json`: `fit` is null; one EBV chain; predicted high-pLDDT island 157–227. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- El-Guindy et al. 2014: knockdown of BGLF3 reduced late-gene expression without changing BGLF4 levels or DNA replication. BGLF3 and BGLF4 sit in one late-control locus. DOI 10.1371/journal.ppat.1004307. PMID 25166506.
- Djavadian et al. 2016: ΔBGLF3 retains DNA replication and loses late-gene expression. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Li, Walsh et al. 2019: BGLF3 is phosphorylated in vivo at threonine 42. The phosphopeptide spans amino acids 39–45. T42A reduces vPIC-dependent late transcripts and particles. T42S restores late expression; T42D and T42E do not. Wild-type BGLF3, not T42A, forms the BFRF2–BGLF3–BVLF1 trimer. DOI 10.1371/journal.ppat.1007980. PMID 31461506.
- Li, Walsh et al. 2019 also state that BGLF3 connects the viral TATT-binding protein BcRF1 to other vPIC components. That is the paper’s model of the complex.

AlphaFold pLDDT on the local model: mean 73.0. Longest island ≥ 70 is 157–227. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P03220 returned no entry.

## Sections (EBV BGLF3 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–38 | Chain before the T42 peptide | literature |
| t42 | 39–45 | T42 phosphopeptide window | literature |
| body | 46–332 | Chain after the T42 peptide | literature |
| island | 157–227 | High-pLDDT island | predicted |

### nterm 1–38 — Chain before the T42 peptide

function: No published point mutant names a residue in 1–38 in the papers read here. El-Guindy 2014 and Djavadian 2016 establish the gene-level late-gene requirement.

homologNote: No catalog homolog.

### t42 39–45 — T42 phosphopeptide window

function: Li, Walsh et al. 2019 mapped phosphorylation to Thr42 and reported the MS/MS peptide as residues 39–45. T42A abolishes the BFRF2/BVLF1 complex and vPIC-dependent late expression. Catalog P03220 residue 42 is Thr.

homologNote: No homolog window. Li, Walsh et al. 2019 state that T42 is conserved in BGLF3 orthologs of other gammaherpesviruses. Those orthologs are not catalog overlay partners.

### body 46–332 — Chain after the T42 peptide

function: No published point mutant names a residue in 46–332 in the papers read here. The late-gene requirement of the intact protein is from El-Guindy 2014, Djavadian 2016, and Li 2019.

homologNote: No homolog window.

### island 157–227 — High-pLDDT island

function: Local AlphaFold pLDDT is ≥ 70 across 157–227. No paper names this window.

homologNote: No homolog window.

## Gaps

- No experimental structure.
- Johannsen 2004 did not significantly detect BGLF3 in purified virions; that is not a functional map.

## Citations

- Johannsen et al. 2004. Proc Natl Acad Sci USA 101:16286–16291. DOI 10.1073/pnas.0407320101. PMID 15534216.
- El-Guindy et al. 2014. A locus encompassing the Epstein-Barr virus bglf4 kinase regulates expression of genes encoding viral structural proteins. PLoS Pathog 10:e1004307. DOI 10.1371/journal.ppat.1004307. PMID 25166506.
- Djavadian et al. 2016. PLoS Pathog 12:e1005718. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Li, Walsh et al. 2019. PLoS Pathog 15:e1007980. DOI 10.1371/journal.ppat.1007980. PMID 31461506.
