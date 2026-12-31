# EBV LF1 literature annotation

Priority chain: EBV catalog LF1, UniProt Q8AZJ5, 469 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `uniprot` / `predicted`. No protein-function paper was found.

This file is EBV-priority. The trio sequence matches UniProt Q8AZJ5. Catalog strain is B95-8. UniProt CAUTION: PubMed 12771413 displays a B95-8 sequence with a deletion restored by Raji DNA; this protein is encoded by the Raji-restored sequence.

LF1 is not BARF0. Catalog BARF0 Q8AZJ4 is 471 aa and a different sequence.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), catalog strain B95-8 |
| Gene | LF1 |
| UniProt | Q8AZJ5 (LF1_EBVB9), 469 aa, reviewed |
| Protein | Uncharacterized LF1 protein |
| Sequence source | UniProt Q8AZJ5; proteome UP000153037 |

UniProt lists no FUNCTION comment. SIMILARITY: Epstein-Barr virus LF1 family. Feature: Region 203–244 Disordered. No PDB cross-reference.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | LF1 | Q8AZJ5 | B95-8 catalog | 469 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: LF1`. `homologSource` is null.

Current trio JSON `LF1.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

What was searched and found:

- Parker, Bankier, Satchwell, Barrell & Farrell 1990 sequenced Raji DNA spanning the B95-8 deletion and reported three open reading frames in that deletion. DOI 10.1016/0042-6822(90)90302-8. PMID 2171209. The abstract does not name LF1.
- de Jesus et al. 2003 published the updated EBV sequence that UniProt cites for the Raji restoration. DOI 10.1099/vir.0.19054-0. PMID 12771413.
- Tierney et al. 2015 detected LF1 transcripts at low levels in Burkitt lymphoma lines and biopsies. DOI 10.1016/j.virol.2014.10.030. PMID 25463610.
- Later serology papers include LF1 peptides in antibody panels. Those papers do not report an LF1 biochemical function.

No paper retrieved under `LF1` and Epstein-Barr virus reports an LF1 protein activity, localization, or mutant.

AlphaFold pLDDT on the local model: mean 43.6. Short islands ≥ 70 include 21–33 and 101–110. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for Q8AZJ5 returned no entry.

## Sections (EBV LF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| body | 1–202 | Chain before the UniProt disordered window | predicted |
| disordered | 203–244 | UniProt disordered region | uniprot |
| ctail | 245–469 | Chain after the disordered window | predicted |

### body 1–202 — Chain before the UniProt disordered window

function: No published function. No published point mutant.

homologNote: No homolog window.

### disordered 203–244 — UniProt disordered region

function: UniProt Q8AZJ5 marks 203–244 disordered. No paper assigns a function to this window.

homologNote: No homolog window.

### ctail 245–469 — Chain after the disordered window

function: No published function. No published point mutant.

homologNote: No homolog window.

## Search note

PubMed searches used: `LF1` with Epstein-Barr virus or EBV; `LF1` with Raji or deletion and Epstein. RCSB searches used UniProt Q8AZJ5 and the text query `Epstein LF1`. UniProt Q8AZJ5 was read in full. No usable primary protein literature was found.

## Gaps

- No LF1 protein-function paper.
- Catalog sequence depends on the Raji restoration of the B95-8 deletion.
- No experimental structure.

## Citations

- Parker et al. 1990. Sequence and transcription of Raji Epstein-Barr virus DNA spanning the B95-8 deletion region. Virology 179:339–346. DOI 10.1016/0042-6822(90)90302-8. PMID 2171209.
- de Jesus et al. 2003. J Gen Virol 84:1443–1450. DOI 10.1099/vir.0.19054-0. PMID 12771413.
- Tierney et al. 2015. Virology 474:117–130. DOI 10.1016/j.virol.2014.10.030. PMID 25463610.
