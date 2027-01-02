# EBV BGLF3.5 literature annotation

Priority chain: EBV B95-8 catalog BGLF3_Q2MG96, UniProt Q2MG96, 153 aa, unreviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for the knockout result; no residue cut is published.

This file is EBV-priority. The trio sequence matches UniProt Q2MG96. This protein is BGLF3.5, not BGLF3 (UniProt P03220, 332 aa). BGLF3.5 is not a substring of catalog BGLF3.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), catalog strain B95-8 |
| Catalog id | BGLF3_Q2MG96 |
| Gene name | BGLF3.5 |
| UniProt | Q2MG96, 153 aa, TrEMBL |
| Protein | BGLF3.5 protein |
| Sequence source | UniProt Q2MG96; proteome UP000153037 |

UniProt lists no FUNCTION comment, no features, and no PDB cross-reference.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BGLF3.5 | Q2MG96 | B95-8 | 153 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BGLF3_Q2MG96`. `homologSource` is null. Watanabe, Fuse et al. 2015 compare BGLF3.5 with an MHV-68 homolog that had been reported essential. That comparison is not a catalog edge.

Current trio JSON `BGLF3_Q2MG96.json`: `fit` is null; one EBV chain; predicted high-pLDDT island 3–78. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Watanabe, Fuse, Takano, Narita, Goshima, Kimura & Murata 2015: a marker-cassette insertion in BGLF3.5 also failed to produce BGLF4 protein. Two point-mutant viruses, a stop codon or a frameshift, showed that BGLF3.5 is not essential for viral gene expression, DNA replication, or progeny production in HEK293 cells. The same paper examined two short upstream ORFs in the BGLF3.5 5′ UTR for effects on BGLF4 translation. DOI 10.1016/j.virol.2015.04.007. PMID 25965794.
- No paper read here publishes a residue-level cut on Q2MG96.

AlphaFold pLDDT on the local model: mean 82.7. Islands ≥ 70 include 3–78, 83–110, and 123–141. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for Q2MG96 returned no entry.

## Sections (EBV BGLF3.5 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–153 | Full BGLF3.5 chain | literature |
| island | 3–78 | High-pLDDT island | predicted |

### chain 1–153 — Full BGLF3.5 chain

function: Watanabe, Fuse et al. 2015 find BGLF3.5 dispensable for lytic replication in HEK293 cells when the mutation does not disrupt neighboring BGLF4. No published point mutant names a residue inside the 153-aa product in the abstract read here.

homologNote: No catalog homolog.

### island 3–78 — High-pLDDT island

function: Local AlphaFold pLDDT is ≥ 70 across 3–78. No paper names this window.

homologNote: No homolog window.

## Search note

PubMed search `BGLF3.5` with Epstein-Barr or EBV returned Watanabe, Fuse 2015 as the only title/abstract hit. RCSB searches used UniProt Q2MG96.

## Gaps

- The only dedicated primary paper recovered is Watanabe, Fuse 2015, read as an abstract.
- No experimental structure.
- No published residue cut.

## Citations

- Watanabe, Fuse et al. 2015. Roles of Epstein-Barr virus BGLF3.5 gene and two upstream open reading frames in lytic viral replication in HEK293 cells. Virology 483:44–53. DOI 10.1016/j.virol.2015.04.007. PMID 25965794.
