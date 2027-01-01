# EBV BNLF2b literature annotation

Priority chain: EBV B95-8 BNLF2b, UniProt Q8AZJ3, 98 aa.
Homolog call: **none**.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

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

Current trio JSON `BNLF2b.json`: `fit` is null. Nested literature window `p85` 1–74 records the Li et al. 2023 antigen peptide. UniProt and predicted windows stay labeled. Overlay PDBs were not rewritten.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published facts read here:

- UniProt Q8AZJ3: uncharacterized protein; disordered 19–47; compositional bias 19–31 basic. Sequence caution notes on the entry. Catalog sequence is 98 aa and matches UniProt Q8AZJ3 and RefSeq YP_401720.3. Residue 74 on that chain is Leu.
- Li et al. 2023: anti-BNLF2b total antibody (P85-Ab) is an NPC screening biomarker. Peptide 101 was a fragment of BNLF2b. On the basis of overlapping-peptide immunoreactivity, aa 1–74 of BNLF2b (designated as P85) was selected as the antigen for P85-IgG. The protocol coats BNLF2b (aa 1–74, P85). The paper states that BNLF2b function in NPC warrants further study. The main text names the residue window and does not print the amino-acid string. DOI 10.1056/NEJMoa2301496. PMID 37646678.
- No experimental BNLF2b structure. RCSB UniProt search for Q8AZJ3 returned no hit.
- A 2026 microprotein screen reports BNLF2b growth and PKA-inhibition phenotypes and names an RRNAL motif. The main text read here does not print residue numbers for that motif. An AF3 truncation of residues 35–61 is a computational model, not an experimental domain cut. Those windows were not seated.

Recommended overlay core for a later rebuild: none.

## Ligands

No experimental BNLF2b complex.

## Sections (EBV BNLF2b numbering)

Ranges are inclusive on Q8AZJ3. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–18 | N-terminus before the disordered stretch | predicted |
| p85 | 1–74 | P85 antigen peptide | literature |
| basic | 19–47 | Basic / disordered stretch | uniprot |
| cterm | 48–98 | C-terminus after the disordered stretch | predicted |

### nterm 1–18 — N-terminus before the disordered stretch

function: UniProt disordered region starts at 19. No published point mutant of 1–18 was read here. Li et al. 2023 P85 antigen includes this stretch as part of aa 1–74. Nested p85 records that named peptide. Confidence stays `predicted`.

homologNote: No homolog window.

### p85 1–74 — P85 antigen peptide

function: Li et al. 2023 selected BNLF2b aa 1–74, designated P85, as the antigen for anti-BNLF2b antibody detection after overlapping-peptide mapping. Anti-BNLF2b total antibody (P85-Ab) is an NPC screening biomarker. The paper states that the function of BNLF2b in nasopharyngeal carcinoma warrants further study. This window is serology. No molecular mechanism is assigned here.

homologNote: No homolog window.

### basic 19–47 — Basic / disordered stretch

function: UniProt disordered 19–47; basic bias 19–31. Sequence includes KRSKNKAKKER. No published point mutant of 19–47 was read here. Li et al. 2023 P85 covers this stretch as part of aa 1–74. Confidence stays `uniprot`.

homologNote: No homolog window. Confidence `uniprot`.

### cterm 48–98 — C-terminus after the disordered stretch

function: No published point mutant of 48–98 was read here. Holds the disordered stretch relative to the C-terminus. Li et al. 2023 P85 ends at residue 74, inside this window. Residues 75–98 were not named as P85. Confidence stays `predicted`.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein EBV function

UniProt lists BNLF2b as uncharacterized. Li et al. 2023 establish anti-BNLF2b antibody as an NPC screening marker and do not assign a molecular immune or apoptosis function. A 2026 growth/PKA report is whole-protein and was not used for residue cuts.

## Gaps

- Homolog call is none.
- Molecular function is thin. UniProt function comment is empty.
- Li et al. 2023 is serology, not a mechanism paper.
- Peptide 101 residue bounds were not printed in the main text read here.
- A 2026 growth/PKA report was not used for residue cuts.
- No experimental structure.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0.
- Li et al. 2023. Anti-Epstein-Barr virus BNLF2b for mass screening for nasopharyngeal cancer. N Engl J Med 389:808–819. DOI 10.1056/NEJMoa2301496. PMID 37646678.
