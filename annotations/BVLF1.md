# EBV BVLF1 literature annotation

Priority chain: EBV B95-8 BVLF1, UniProt Q2MG95, 272 aa, reviewed.
Homolog call: **none** in the catalog.
Annotation confidence for this pass: `literature` for the vPIC role; the transmembrane helix remains `uniprot`.

This file is EBV-priority. The trio sequence matches UniProt Q2MG95.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BVLF1 |
| UniProt | Q2MG95 (BVLF1_EBVB9), 272 aa, reviewed |
| Protein | Late gene expression regulator BVLF1 |
| Sequence source | UniProt Q2MG95; proteome UP000153037 |

UniProt FUNCTION: part of vPIC, citing Aubry 2014. SUBUNIT: vPIC; UniProt cites Hara 2022 for an interaction with BDLF3.5. The Hara abstract does not name BVLF1 or BDLF3.5, and the interaction table was not recovered. SUBCELLULAR LOCATION: Membrane. Feature: Transmembrane 185–201 Helical.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BVLF1 | Q2MG95 | B95-8 | 272 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BVLF1`. `homologSource` is null. Djavadian 2016 lists BVLF1 among the six required beta/gamma late genes. That is not a catalog edge.

Current trio JSON `BVLF1.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Djavadian et al. 2016: ΔBVLF1 retains DNA replication and loses late-gene expression. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Li, Walsh et al. 2019: BVLF1 is part of the BGLF3–BFRF2–BVLF1 trimer; T42 phosphorylation of BGLF3 is required for that trimer. DOI 10.1371/journal.ppat.1007980. PMID 31461506.
- Sato et al. 2019 list BVLF1 as a vPIC component. DOI 10.1128/JVI.01707-18. PMID 30700607.
- UniProt transmembrane helix 185–201. No paper read here remeasures that helix.

AlphaFold pLDDT on the local model: mean 82.8. Island ≥ 70 at 6–207, which includes the UniProt helix. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for Q2MG95 returned no entry.

## Sections (EBV BVLF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–184 | Chain before the UniProt helix | literature |
| tm | 185–201 | UniProt transmembrane helix | uniprot |
| ctail | 202–272 | Chain after the UniProt helix | literature |

### nterm 1–184 — Chain before the UniProt helix

function: Djavadian et al. 2016 and Li, Walsh et al. 2019 establish the late-gene and trimer roles of BVLF1. No published point mutant names a residue in 1–184 in the papers read here.

homologNote: No catalog homolog.

### tm 185–201 — UniProt transmembrane helix

function: UniProt Q2MG95 marks 185–201 as a helical transmembrane segment and lists membrane localization. No paper read here remeasures this helix.

homologNote: No homolog window.

### ctail 202–272 — Chain after the UniProt helix

function: No published point mutant names a residue in 202–272 in the papers read here.

homologNote: No homolog window.

## Search note

PubMed `BVLF1` with Epstein-Barr or EBV returned Li 2019 and Sato 2019. Djavadian 2016 names BVLF1 in the full text. RCSB searches used UniProt Q2MG95 and the text query `BVLF1`.

## Gaps

- Hara 2022 interaction with BDLF3.5 is a UniProt citation that was not re-read in the Hara full text.
- No experimental structure.
- Transmembrane bounds are UniProt only.

## Citations

- Aubry et al. 2014. J Virol 88:12825–12838. DOI 10.1128/JVI.02139-14. PMID 25165108.
- Djavadian et al. 2016. PLoS Pathog 12:e1005718. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Li, Walsh et al. 2019. PLoS Pathog 15:e1007980. DOI 10.1371/journal.ppat.1007980. PMID 31461506.
- Sato et al. 2019. J Virol 93:e01707-18. DOI 10.1128/JVI.01707-18. PMID 30700607.
- Hara et al. 2022. J Virol 96:e00518-22. DOI 10.1128/jvi.00518-22. PMID 35862711. Cited by UniProt; interaction table not re-read here.
