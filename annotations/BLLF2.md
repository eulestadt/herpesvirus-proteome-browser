# EBV BLLF2 literature annotation

Priority chain: EBV B95-8 BLLF2, UniProt P03199, 148 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for the published NLS cuts; otherwise labeled.

This file is EBV-priority. The trio sequence matches UniProt P03199. Residues 16–31 are KRQALETVPHPQNRGR. Residues 44–58 are RRPRPPVAKRRRFPR.

UniProt CAUTION: BLLF2 is known as BLLF3 in PubMed 6087149. Catalog BLLF3 is the dUTPase (P03195) and is a different protein. This note stays on BLLF2 / P03199.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BLLF2 |
| UniProt | P03199 (BLLF2_EBVB9), 148 aa, reviewed |
| Protein | Uncharacterized protein BLLF2 |
| Sequence source | UniProt P03199; proteome UP000153037 |

UniProt lists no FUNCTION comment. SIMILARITY: Epstein-Barr virus BLLF2 family. Features: disordered 1–86 and 122–148; compositional bias 38–57 basic and 134–148 polar.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BLLF2 | P03199 | B95-8 | 148 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BLLF2`. `homologSource` is null.

Current trio JSON `BLLF2.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Li et al. 2021: BLLF2 is a nucleocytoplasmic shuttling protein. Two functional NLSs were mapped: NLS1 16KRQALETVPHPQNRGR31 and NLS2 44RRPRPPVAKRRRFPR58. The predicted NES was nonfunctional. Nuclear import used a Ran-dependent, importin β1-dependent pathway. 44RRPR47 contributed to nucleolar localization. DOI 10.3389/fmicb.2021.672192. PMID 34367081.
- UniProt disordered windows 1–86 and 122–148.

AlphaFold pLDDT on the local model: mean 61.0. Island ≥ 70 at 38–56, overlapping NLS2. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P03199 returned no entry.

## Sections (EBV BLLF2 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–15 | N-terminus before NLS1 | literature |
| nls1 | 16–31 | NLS1 | literature |
| mid | 32–43 | Linker between NLS1 and NLS2 | literature |
| nls2 | 44–58 | NLS2, including 44RRPR47 | literature |
| body | 59–121 | Chain after NLS2, before the C-terminal disordered window | uniprot |
| ctail | 122–148 | UniProt disordered C-terminus | uniprot |

### nterm 1–15 — N-terminus before NLS1

function: Li et al. 2021 found that residues 1–20 did not act as a functional NLS. UniProt marks 1–86 disordered.

homologNote: No homolog window.

### nls1 16–31 — NLS1

function: Li et al. 2021: residues 16–31 are a functional NLS. The catalog sequence matches the published string.

homologNote: No homolog window.

### mid 32–43 — Linker between NLS1 and NLS2

function: Li et al. 2021 place the second NLS at 44–58. No separate function is assigned to 32–43.

homologNote: No homolog window.

### nls2 44–58 — NLS2, including 44RRPR47

function: Li et al. 2021: residues 44–58 are a functional NLS; mutation of 44RRPR47 to alanine removed nucleolar localization. The catalog sequence matches the published string.

homologNote: No homolog window.

### body 59–121 — Chain after NLS2

function: Li et al. 2021: residues 59–82 showed pan-cellular localization and did not contain a functional NLS. UniProt disordered window 1–86 covers part of this stretch.

homologNote: No homolog window.

### ctail 122–148 — UniProt disordered C-terminus

function: UniProt marks 122–148 disordered. Li et al. 2021 found the predicted NES nonfunctional.

homologNote: No homolog window.

## Search note

PubMed search `BLLF2` with Epstein-Barr or EBV returned Li 2021 as the dedicated localization paper. Older hits mention BLLF2 only in passing or concern the BLLF3 naming caution.

## Gaps

- No experimental structure.
- No published function beyond localization and shuttling in Li 2021.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149. UniProt notes the historical BLLF3 name in this paper.
- Li et al. 2021. Subcellular localization of Epstein-Barr virus BLLF2 and its underlying mechanisms. Front Microbiol 12:672192. DOI 10.3389/fmicb.2021.672192. PMID 34367081.
