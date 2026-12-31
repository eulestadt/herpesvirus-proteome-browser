# EBV BDLF3.5 literature annotation

Priority chain: EBV B95-8 catalog BDLF3_P0DXO7, UniProt P0DXO7, 77 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for the vPIC requirement; no residue cut is published on this chain.

This file is EBV-priority. The trio sequence matches UniProt P0DXO7. This protein is BDLF3.5, not glycoprotein BDLF3 (UniProt P03224, 234 aa). The two sequences are different; BDLF3.5 is not a substring of catalog BDLF3.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Catalog id | BDLF3_P0DXO7 |
| Gene name | BDLF3.5 |
| UniProt | P0DXO7 (BDL35_EBVB9), 77 aa, reviewed |
| Protein | Late gene expression regulator BDLF3.5 |
| Sequence source | UniProt P0DXO7; proteome UP000153037 |

UniProt FUNCTION: part of the viral pre-initiation complex (vPIC) for vPIC-dependent late genes, citing Aubry et al. 2014 (PubMed 25165108). SUBUNIT: vPIC contains BcRF1, BFRF2, BGLF3, BVLF1, BDLF4 and BDLF3.5. UniProt also cites PubMed 35862711 (Hara et al. 2022) for an interaction with BVLF1. The Hara abstract describes a NanoBiT screen of EBV protein-protein interactions and does not name BDLF3.5. This pass did not recover the Hara interaction table, so the BVLF1 pair is recorded as a UniProt citation that was not re-read in the Hara full text.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BDLF3.5 | P0DXO7 | B95-8 | 77 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BDLF3_P0DXO7`. `homologSource` is null. Djavadian et al. 2016 place BDLF3.5 among EBV genes with homologs in beta- and gammaherpesviruses but not alphaherpesviruses. That paper statement is not a catalog edge, and no KSHV or HSV-1 chain is overlaid.

Current trio JSON `BDLF3_P0DXO7.json`: `fit` is null; one EBV chain; predicted high-pLDDT island 16–75. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Aubry et al. 2014: EBV late-gene transcription depends on a vPIC of six proteins including BcRF1. The abstract does not list the other five names. DOI 10.1128/JVI.02139-14. PMID 25165108.
- Djavadian, Chiu & Johannsen 2016: disruption of BDLF3.5 leaves viral DNA replication intact and abolishes late-gene expression; trans-complementation restores the late phenotype. The six required genes named in that paper are BcRF1, BDLF3.5, BDLF4, BFRF2, BGLF3, and BVLF1. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Sato et al. 2019: BcRF1 associates with BDLF4, BGLF3, BFRF2, BVLF1, and BDLF3.5 to form vPIC. DOI 10.1128/JVI.01707-18. PMID 30700607.
- No paper read here publishes a residue-level cut on P0DXO7.

AlphaFold pLDDT on the local model: mean 80.7; island ≥ 70 at 16–75. That island is a computational observation, not a published domain.

Recommended overlay core: none. There is no homolog to fit.

## Ligands

No experimental structure. RCSB UniProt search for P0DXO7 returned no entry.

## Sections (EBV BDLF3.5 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–77 | Full BDLF3.5 chain | literature |
| island | 16–75 | High-pLDDT island | predicted |

### chain 1–77 — Full BDLF3.5 chain

function: Djavadian et al. 2016 show that BDLF3.5 is required for EBV late-gene expression and dispensable for DNA replication. Sato et al. 2019 list BDLF3.5 as a vPIC component. No published point mutant names a residue in this chain in the papers read here.

homologNote: No catalog homolog.

### island 16–75 — High-pLDDT island

function: Local AlphaFold pLDDT is ≥ 70 across 16–75. No paper names this window.

homologNote: No homolog window.

## Search note

PubMed `BDLF3.5[Title/Abstract]` returned 0 records. The gene is named in the full text of Djavadian 2016 and Sato 2019 and in UniProt P0DXO7. RCSB searches used UniProt P0DXO7 and the text query `BDLF3.5`.

## Gaps

- Hara 2022 is cited by UniProt for a BVLF1 interaction; the abstract does not name BDLF3.5, and the interaction table was not recovered.
- No experimental structure.
- No published residue cut.

## Citations

- Aubry et al. 2014. Epstein-Barr virus late gene transcription depends on the assembly of a virus-specific preinitiation complex. J Virol 88:12825–12838. DOI 10.1128/JVI.02139-14. PMID 25165108.
- Djavadian et al. 2016. An Epstein-Barr virus-encoded protein complex requires an origin of lytic replication in cis to mediate late gene transcription. PLoS Pathog 12:e1005718. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Sato et al. 2019. S-like-phase cyclin-dependent kinases stabilize the Epstein-Barr virus BDLF4 protein to temporally control late gene transcription. J Virol 93:e01707-18. DOI 10.1128/JVI.01707-18. PMID 30700607.
- Hara et al. 2022. Comprehensive analyses of intraviral Epstein-Barr virus protein-protein interactions hint central role of BLRF2 in the tegument network. J Virol 96:e00518-22. DOI 10.1128/jvi.00518-22. PMID 35862711. Cited by UniProt; interaction table not re-read here.
