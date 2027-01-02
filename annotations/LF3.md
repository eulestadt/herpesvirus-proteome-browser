# EBV LF3 literature annotation

Priority chain: EBV catalog LF3, UniProt P0C727, 924 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for the published gene structure; protein function remains unsettled in the papers read here.

This file is EBV-priority. The trio sequence matches UniProt P0C727. Catalog strain is B95-8. UniProt CAUTION: the protein is encoded by Raji DNA that restores the B95-8 deletion.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), catalog strain B95-8 |
| Gene | LF3 |
| UniProt | P0C727 (LF3_EBVB9), 924 aa, reviewed |
| Protein | Uncharacterized protein LF3 |
| Sequence source | UniProt P0C727; proteome UP000153037 |

UniProt lists no FUNCTION comment. SIMILARITY: Epstein-Barr virus LF3 family. Feature: Region 1–862 Disordered. No PDB cross-reference.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | LF3 | P0C727 | B95-8 catalog | 924 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: LF3`. `homologSource` is null.

Current trio JSON `LF3.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Parker et al. 1990: the B95-8 deletion contains a region of 102-bp repeats that is transcribed into an mRNA. DOI 10.1016/0042-6822(90)90302-8. PMID 2171209.
- Gao, Smith, Karran, Lu & Griffin 1997: the Daudi transcript D-HIT contains part of LF3, uses an internal polyadenylation signal, and lies near oriLyt. The abstract describes D-HIT as mainly nuclear and nontranslated. DOI 10.1128/JVI.71.1.84-94.1997. PMID 8985326.
- Xue, Jones, Lu, Middeldorp & Griffin 2003: LF3 is an unspliced early gene; more than 95% of the gene is GC-rich 102-bp direct repeats (IR4); frameshifts in pyrimidine runs can change coding potential; a protein product is possible only when initiation and termination codons share a frame. DOI 10.1128/MCB.23.6.2192-2201.2003. PMID 12612089.
- Tierney et al. 2015 detected LF3 transcripts in Burkitt lymphoma samples. DOI 10.1016/j.virol.2014.10.030. PMID 25463610.

AlphaFold pLDDT on the local model: mean 32.7, max 55.0. No island ≥ 70. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P0C727 returned no entry.

## Sections (EBV LF3 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| repeats | 1–862 | UniProt disordered repeat-rich body | uniprot |
| ctail | 863–924 | C-terminus after the disordered window | predicted |
| pr2255 | 22–55 | Antipeptide PR 22–55 | literature |

### repeats 1–862 — UniProt disordered repeat-rich body

function: Xue et al. 2003 describe LF3 as mostly 102-bp repeats with frameshift-prone pyrimidine runs. UniProt marks 1–862 disordered. Gao et al. 1997 found the related D-HIT RNA mainly untranslated in Daudi. Nested Xue et al. 2003 peptide PR 22–55 is an antibody-epitope print, not a functional domain mutant.

homologNote: No homolog window.

### ctail 863–924 — C-terminus after the disordered window

function: No published function. Confidence `predicted`.

homologNote: No homolog window.

### pr2255 22–55 — Antipeptide PR 22–55

function: Xue et al. 2003 printed peptide PR H2N-PRRSGAADPADPVGHPAAPRAPGPEPRTRLQPAT-COOH and raised an antiserum that detected LF3 immunoreactive polypeptides. Catalog P0C727 22–55 is PRRSGAADPADPVGHPAAPRAPGPEPRTRLQPAT. Catalog P0C727 is the Raji-restored LF3 translation. This window is an antibody-epitope print, not a functional domain mutant. Printed peptides PP and PA are absent from catalog P0C727 and were not remapped.

homologNote: No homolog window.

## Search note

PubMed `LF3` with Epstein-Barr or EBV returned Xue 2003 and Gao 1997 as the dedicated gene papers, plus transcriptome and sequence surveys.

## Gaps

- Whether a stable LF3 protein is made in infected cells is not settled by the papers read here.
- Catalog length 924 aa is one translation of a frameshift-prone repeat gene.
- No experimental structure.

## Citations

- Parker et al. 1990. Virology 179:339–346. DOI 10.1016/0042-6822(90)90302-8. PMID 2171209.
- Gao et al. 1997. J Virol 71:84–94. DOI 10.1128/JVI.71.1.84-94.1997. PMID 8985326.
- Xue et al. 2003. Mol Cell Biol 23:2192–2201. DOI 10.1128/MCB.23.6.2192-2201.2003. PMID 12612089.
- de Jesus et al. 2003. J Gen Virol 84:1443–1450. DOI 10.1099/vir.0.19054-0. PMID 12771413.
- Tierney et al. 2015. Virology 474:117–130. DOI 10.1016/j.virol.2014.10.030. PMID 25463610.
