# EBV BFRF2 literature annotation

Priority chain: EBV B95-8 BFRF2, UniProt P14347, 591 aa, reviewed.
Homolog call: **none** in the catalog.
Annotation confidence for this pass: `literature` for the vPIC role; residue cuts are UniProt or predicted unless a paper names them.

This file is EBV-priority. The trio sequence matches UniProt P14347.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BFRF2 |
| UniProt | P14347 (BFRF2_EBVB9), 591 aa, reviewed |
| Protein | Late gene expression regulator BFRF2 |
| Sequence source | UniProt P14347; proteome UP000153037 |

UniProt FUNCTION: part of vPIC, citing Aubry 2014 and Li 2019. SUBUNIT: part of a trimeric complex of BGLF3, BFRF2 and BVLF1 (Li 2019) and of vPIC. SIMILARITY: Epstein-Barr virus BFRF2 family. Feature: Region 571–591 Disordered.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BFRF2 | P14347 | B95-8 | 591 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BFRF2`. `homologSource` is null. Djavadian 2016 lists BFRF2 among beta/gamma late genes. That is not a catalog edge.

Current trio JSON `BFRF2.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Djavadian et al. 2016: ΔBFRF2 retains DNA replication and loses late-gene expression. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Li, Walsh, Lam, Delecluse & El-Guindy 2019: BFRF2 and BVLF1 form a trimer with BGLF3; T42A BGLF3 fails to form that trimer. Only BFRF2 and BVLF1 suppressed the T42A late-gene defect when other vPIC components were supplied ectopically. DOI 10.1371/journal.ppat.1007980. PMID 31461506.
- Sato et al. 2019 list BFRF2 as a vPIC component. DOI 10.1128/JVI.01707-18. PMID 30700607.
- No paper read here publishes a residue-level domain cut on P14347.

AlphaFold pLDDT on the local model: mean 59.9. Islands ≥ 70 include 40–66, 87–109, 136–155, and 338–360. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P14347 returned no entry.

## Sections (EBV BFRF2 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| body | 1–570 | Chain before the UniProt disordered C-terminus | literature |
| ctail | 571–591 | UniProt disordered C-terminus | uniprot |

### body 1–570 — Chain before the UniProt disordered C-terminus

function: Djavadian et al. 2016 show that BFRF2 is required for late-gene expression. Li, Walsh et al. 2019 place BFRF2 in the BGLF3–BFRF2–BVLF1 trimer. No published point mutant names a residue in this window in the papers read here.

homologNote: No catalog homolog.

### ctail 571–591 — UniProt disordered C-terminus

function: UniProt P14347 marks 571–591 disordered. No paper read here assigns a function to this window.

homologNote: No homolog window.

## Gaps

- No experimental structure.
- No published residue cut.

## Citations

- Aubry et al. 2014. J Virol 88:12825–12838. DOI 10.1128/JVI.02139-14. PMID 25165108.
- Djavadian et al. 2016. PLoS Pathog 12:e1005718. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Li, Walsh et al. 2019. A single phosphoacceptor residue in BGLF3 is essential for transcription of Epstein-Barr virus late genes. PLoS Pathog 15:e1007980. DOI 10.1371/journal.ppat.1007980. PMID 31461506.
- Sato et al. 2019. J Virol 93:e01707-18. DOI 10.1128/JVI.01707-18. PMID 30700607.
