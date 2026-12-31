# EBV BNLF2b literature annotation

Priority chain: EBV B95-8 BNLF2b, UniProt Q8AZJ3, 98 aa.
Homolog call: **none**.
Annotation confidence for this pass: thin literature. Most copy is `uniprot` or labeled quiet.

This file is EBV-priority. BNLF2a is a neighboring TAP inhibitor, not a BNLF2b homolog.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BNLF2b | Q8AZJ3 | B95-8 | 98 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for BNLF2b lists only `ebv: BNLF2b`. `homologSource` is null.
- UniProt Q8AZJ3 function comment is empty. Similarity: lymphocryptovirus BNLF2b family.

Current trio JSON `BNLF2b.json`: `fit` is null. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published facts read here:

- UniProt Q8AZJ3: uncharacterized protein; disordered 19–47; compositional bias 19–31 basic. Sequence caution notes on the entry.
- Li et al. 2023: anti-BNLF2b total antibody (P85-Ab) is an NPC screening biomarker. Peptide P85 is BNLF2b aa 1–74. The paper states that BNLF2b function in NPC warrants further study. DOI 10.1056/NEJMoa2301496
- No experimental BNLF2b structure. RCSB UniProt search for Q8AZJ3 returned no hit.
- A 2026 microprotein screen reports BNLF2b growth and PKA-inhibition phenotypes. That paper was seen as a secondary summary in this pass and is not used for residue cuts until the primary figures are re-read. Honest quiet note: molecular function remains thinly mapped on the catalog chain.

Recommended overlay core for a later rebuild: none.

## Ligands

No experimental BNLF2b complex.

## Sections (EBV BNLF2b numbering)

Ranges are inclusive on Q8AZJ3. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–18 | N-terminus before the disordered stretch | predicted |
| basic | 19–47 | Basic / disordered stretch | uniprot |
| cterm | 48–98 | C-terminus after the disordered stretch | predicted |

### nterm 1–18 — N-terminus before the disordered stretch

function: UniProt disordered region starts at 19. No published point mutant of 1–18 was read here. Li et al. 2023 P85 antigen includes this stretch as part of aa 1–74.

homologNote: No homolog window.

### basic 19–47 — Basic / disordered stretch

function: UniProt disordered 19–47; basic bias 19–31. Sequence includes KRSKNKAKKER. No published point mutant of 19–47 was read here.

homologNote: No homolog window. Confidence `uniprot`.

### cterm 48–98 — C-terminus after the disordered stretch

function: No published point mutant of 48–98 was read here. Holds the disordered stretch relative to the C-terminus. Li et al. 2023 P85 ends at residue 74, inside this window.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein EBV function

UniProt lists BNLF2b as uncharacterized. Li et al. 2023 establish anti-BNLF2b antibody as an NPC screening marker and do not assign a molecular immune or apoptosis function. Thin-literature gene.

## Gaps

- Homolog call is none.
- Molecular function is thin. UniProt function comment is empty.
- Li et al. 2023 is serology, not a mechanism paper.
- A 2026 growth/PKA report was not used for residue cuts.
- No experimental structure.
- Current trio JSON sections are UniProt seeds with empty function text. This file does not rewrite `public/data/trios/BNLF2b.json`.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0.
- Li et al. 2023. Anti-Epstein-Barr virus BNLF2b for mass screening for nasopharyngeal cancer. N Engl J Med 389:808–819. DOI 10.1056/NEJMoa2301496. PMID 37646678.
