# EBV BcRF1 literature annotation

Priority chain: EBV B95-8 BcRF1, UniProt P25215, 575 aa, reviewed.
Homolog call: **none** in the catalog.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. The trio sequence matches UniProt P25215.

UniProt CAUTION: be careful of possible confusion between BCRF1 and BcRF1. BCRF1 is viral interleukin-10, UniProt P03180. This note is BcRF1 / P25215 only.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BcRF1 |
| UniProt | P25215 (UL87_EBVB9), 575 aa, reviewed |
| Protein | Late gene expression regulator BcRF1 |
| Sequence source | UniProt P25215; proteome UP000153037 |

UniProt FUNCTION: DNA-binding protein required for late-gene expression; selectively recognizes late promoters by binding a non-canonical TATT box; part of vPIC. SIMILARITY: herpesviridae UL87 family. That family comment is not a catalog homolog edge. Features: disordered 153–174 and 186–228.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BcRF1 | P25215 | B95-8 | 575 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BcRF1`. `homologSource` is null.

Analog notes, not homolog edges and not overlaid:

- Wyrwicz & Rychlewski 2007 predict a TBP fold for BcRF1 and HCMV UL87. DOI 10.1016/j.antiviral.2007.03.002. PMID 17400302.
- Castañeda et al. 2020 study KSHV ORF24 as the viral TBP and include BcRF1 as a homolog in Pol II-binding experiments. DOI 10.1371/journal.ppat.1008843. PMID 32886723.
- Catalog does not list KSHV ORF24 or HCMV UL87 as partners of BcRF1. HSV-1 has no corresponding catalog edge.

Current trio JSON `BcRF1.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with a catalog homolog. Overlay core: none.

Published observations:

- Wyrwicz & Rychlewski 2007: fold recognition identifies BcRF1 as a TBP-like protein for the TATT motif. This is a computational prediction.
- Gruffat, Kadjouf, Mariamé & Manet 2012: a BcRF1-null recombinant replicated DNA but failed to express late genes. BcRF1 forms a complex with the TATT motif, and that interaction is required for late-gene activation. DOI 10.1128/JVI.00159-12. PMID 22457524.
- Aubry et al. 2014: BcRF1 is the TBP-like core of vPIC. DOI 10.1128/JVI.02139-14. PMID 25165108.
- Djavadian et al. 2016: ΔBcRF1 retains DNA replication and loses late-gene expression; TATT reporters require OriLyt in cis. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Castañeda et al. 2020: mutation of a conserved leucine motif they call RLLLG ablated Pol II interaction of full-length BcRF1. Truncated BcRF1 constructs failed to bind Pol II in their hands. The paper gives KSHV ORF24 residue numbers L73–75 for that motif. Catalog P25215 does not contain the string RLLLG. This note therefore does not assign EBV residue numbers to the Castañeda leucine motif.
- UniProt disordered windows 153–174 and 186–228.

AlphaFold pLDDT on the local model: mean 65.1. Islands ≥ 70 include 23–100, 121–149, 339–355, and 384–470. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure of BcRF1. RCSB UniProt search for P25215 returned no entry. Full-text RCSB search for `BcRF1` returned 1VLK, 1Y6M, and 1Y6N. Those entries are viral interleukin-10 / BCRF1, UniProt P03180, strain GD1. They are not BcRF1 structures and are not ligand sources for this chain.

## Sections (EBV BcRF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–152 | N-terminus before the first UniProt disordered window | literature |
| dis1 | 153–174 | UniProt disordered window | uniprot |
| mid | 175–185 | Short linker | predicted |
| dis2 | 186–228 | UniProt disordered window | uniprot |
| body | 229–575 | C-terminal body, including the high-pLDDT island 384–470 | literature |
| island | 384–470 | High-pLDDT island | predicted |

### nterm 1–152 — N-terminus before the first UniProt disordered window

function: Gruffat et al. 2012 and Aubry et al. 2014 establish BcRF1 as the TATT-binding late-gene factor. Castañeda et al. 2020 place Pol II binding in the N-terminal region of viral TBPs and report that a leucine-motif mutation ablated full-length BcRF1–Pol II interaction. EBV residue numbers for that motif are not assigned here.

homologNote: No catalog homolog. KSHV ORF24 and HCMV UL87 are analog notes only.

### dis1 153–174 — UniProt disordered window

function: UniProt P25215 marks 153–174 disordered. No paper read here assigns a function to this window.

homologNote: No homolog window.

### mid 175–185 — Short linker

function: No published function. Confidence `predicted`.

homologNote: No homolog window.

### dis2 186–228 — UniProt disordered window

function: UniProt P25215 marks 186–228 disordered. No paper read here assigns a function to this window.

homologNote: No homolog window.

### body 229–575 — C-terminal body

function: Wyrwicz 2007 and Gruffat 2012 place TATT recognition on BcRF1. No paper read here publishes an EBV crystal or a residue-numbered TATT contact map for P25215.

homologNote: No homolog window.

### island 384–470 — High-pLDDT island

function: Local AlphaFold pLDDT is ≥ 70 across 384–470. No paper names this window.

homologNote: No homolog window.

## Gaps

- No BcRF1 experimental structure.
- Castañeda 2020 leucine-motif residue numbers are published for KSHV ORF24, not for P25215, and P25215 lacks the string RLLLG.
- BCRF1 IL-10 structures must not be seated on this chain.

## Citations

- Wyrwicz & Rychlewski 2007. Antiviral Res 75:167–172. DOI 10.1016/j.antiviral.2007.03.002. PMID 17400302.
- Gruffat et al. 2012. J Virol 86:6023–6032. DOI 10.1128/JVI.00159-12. PMID 22457524.
- Aubry et al. 2014. J Virol 88:12825–12838. DOI 10.1128/JVI.02139-14. PMID 25165108.
- Djavadian et al. 2016. PLoS Pathog 12:e1005718. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Castañeda et al. 2020. PLoS Pathog 16:e1008843. DOI 10.1371/journal.ppat.1008843. PMID 32886723.
- Zdanov et al. 1997. Crystal structure of Epstein-Barr virus protein BCRF1. J Mol Biol 268:460–467. DOI 10.1006/jmbi.1997.0990. PMID 9159483. PDB 1VLK. BCRF1, not BcRF1.
