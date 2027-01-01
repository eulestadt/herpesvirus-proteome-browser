# KSHV ORF11 — tegument protein associated with pre-40S ribosomes

Priority chain: KSHV GK18 ORF11, UniProt Q2HRC8, 407 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF11`.
Annotation confidence for this pass: `literature` for the Murphy et al. 2023 functional claims; residue cuts remain `predicted`.

Numbering: Q2HRC8 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF11 | Q2HRC8 | GK18 | 407 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: EBV LF2 is sometimes named as a positional counterpart in reviews. Catalog does not list that edge, and no reciprocal overlay is made here.

Current trio JSON `ORF11.json`: pipeline `fit.core` `[81, 153]` with note “No shared globular core — models are not overlaid.” This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No published experimental domain boundary was read. Overlay core: none. `hasCore` stays false.

Murphy et al. 2023: ORF11 co-precipitates with pre-40S ribosome complexes; GFP-ORF11 interacts with 40S pre-ribosomal and ribosomal proteins; the interaction depends on rRNA; ORF11-FLAG localizes mainly to nucleus and nucleolus and co-localizes with BUD23. CRISPR stop mutants that truncate ORF11 after 24 or 57 aa reduce late ORF65 protein and infectious virion production; ORF11 overexpression rescues protein levels. Which pre-ribosomal protein ORF11 binds directly remains unknown in that paper.

## Ligands

No experimental ORF11 complex was found on RCSB for Q2HRC8. Murphy et al. 2023 display a pre-40S structure (PDB 6ZUO) as a cellular reference; that PDB is not an ORF11 complex and is not seated.

## Sections (KSHV ORF11 numbering, Q2HRC8)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nstop | 1–57 | N-terminal fragment retained in the longer CRISPR truncation | literature |
| mid | 58–407 | Remainder of the chain | predicted |

### nstop 1–57 — N-terminal fragment retained in the longer CRISPR truncation

function: Murphy et al. 2023: two ORF11 CRISPR alleles produce 24-aa or 57-aa truncated products. Both knockouts reduce late protein and infectious virus. The paper does not assign a named motif to 1–57.

homologNote: No homolog window.

### mid 58–407 — Remainder of the chain

function: No published point mutant in this window was read. Murphy et al. 2023 treat full-length ORF11 as the pre-40S-associated factor. Live `fit.core` is 81–153. Models are not overlaid.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

ORF11 is a KSHV lytic protein that associates with pre-40S ribosome complexes and is required for efficient late protein expression and infectious virion production (Murphy et al. 2023). UniProt Q2HRC8 currently has no FUNCTION comment.

## Gaps

- Thin residue-level literature. No domain deletion map.
- No experimental structure.
- Pipeline `fit.core` is `[81, 153]`. Models are not overlaid.
- This file does not rewrite `public/data/trios/ORF11.json`.

## Citations

- Murphy et al. 2023. Kaposi’s sarcoma-associated herpesvirus induces specialised ribosomes to efficiently translate viral lytic mRNAs. Nat Commun 14:300. DOI 10.1038/s41467-023-35914-5. PMID 36653366.
- Russo et al. 1996. Nucleotide sequence of the Kaposi sarcoma-associated herpesvirus (HHV8). Proc Natl Acad Sci USA 93:14862–14867. DOI 10.1073/pnas.93.25.14862.
