# EBV BTRF1 literature annotation

Priority chain: EBV B95-8 BTRF1, UniProt P30119, 404 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for the published knockout result; otherwise labeled.

This file is EBV-priority. The trio sequence matches UniProt P30119.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BTRF1 |
| UniProt | P30119 (BTRF1_EBVB9), 404 aa, reviewed |
| Protein | Uncharacterized protein BTRF1 |
| Sequence source | UniProt P30119; proteome UP000153037 |

UniProt lists no FUNCTION comment. SIMILARITY: lymphocryptovirus BTRF1 family. No PDB cross-reference. No UniProt feature cut.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BTRF1 | P30119 | B95-8 | 404 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BTRF1`. `homologSource` is null. Djavadian et al. 2016 list BTRF1 as the seventh EBV beta/gamma gene and find that it is not required for late-gene expression. That conservation statement is not a catalog edge.

Current trio JSON `BTRF1.json`: `fit` is null; one EBV chain; predicted high-pLDDT island 1–111. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Djavadian, Chiu & Johannsen 2016: six of seven beta/gamma genes are required for late-gene expression. BTRF1 is the exception. A ΔBTRF1 BACmid was constructed. The paper’s late-gene defect set is BcRF1, BDLF3.5, BDLF4, BFRF2, BGLF3, and BVLF1, not BTRF1. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Serrano-Solis et al. 2019 is a computational miRNA-target prediction that names BTRF1 as a network hub. DOI 10.1007/s12088-018-0775-4. PMID 30728633. That paper is not used as a function source.

AlphaFold pLDDT on the local model: mean 79.5. Islands ≥ 70 include 1–111, 114–130, 228–282, and 288–388. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P30119 returned no entry.

## Sections (EBV BTRF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–404 | Full BTRF1 chain | literature |
| island | 1–111 | High-pLDDT island | predicted |

### chain 1–404 — Full BTRF1 chain

function: Djavadian et al. 2016 find BTRF1 dispensable for the late-gene phenotype that marks the other six beta/gamma genes. UniProt still names the product uncharacterized. No published point mutant names a residue in this chain in the papers read here.

homologNote: No catalog homolog.

### island 1–111 — High-pLDDT island

function: Local AlphaFold pLDDT is ≥ 70 across 1–111. No paper names this window.

homologNote: No homolog window.

## Search note

PubMed `BTRF1` with Epstein-Barr or EBV returned Serrano-Solis 2019 as the only title/abstract hit. The knockout result is in the full text of Djavadian 2016, which does not carry BTRF1 in the title. RCSB searches used UniProt P30119 and the text query `BTRF1`.

## Gaps

- No dedicated BTRF1 biochemistry paper was found.
- No experimental structure.
- No published residue cut.

## Citations

- Djavadian et al. 2016. PLoS Pathog 12:e1005718. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Serrano-Solis et al. 2019. Indian J Microbiol 59:73–80. DOI 10.1007/s12088-018-0775-4. PMID 30728633. Computational prediction only; not used as a function source.
