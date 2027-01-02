# EBV BDLF4 literature annotation

Priority chain: EBV B95-8 BDLF4, UniProt P0CK56, 225 aa, reviewed.
Homolog call: **none** in the catalog.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. The trio sequence matches UniProt P0CK56. Residue 91 is threonine.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BDLF4 |
| UniProt | P0CK56 (UL92_EBVB9), 225 aa, reviewed |
| Protein | Late gene expression regulator BDLF4 |
| Sequence source | UniProt P0CK56; proteome UP000153037 |

UniProt FUNCTION: part of vPIC, citing Aubry 2014 and Watanabe, Narita 2015. SIMILARITY: herpesviridae UL92 family. That family comment is not a catalog homolog edge. Feature: Region 1–20 Disordered.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BDLF4 | P0CK56 | B95-8 | 225 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BDLF4`. `homologSource` is null. UniProt UL92-family wording and Djavadian 2016 beta/gamma conservation are recorded as literature, not as overlay partners. HSV-1 has no UL92 gene in the usual alphaherpesvirus set discussed by those papers; catalog still lists no HSV-1 edge.

Current trio JSON `BDLF4.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Watanabe, Narita, Yoshida, Sato, Goshima, Kimura & Murata 2015: BDLF4 is an early lytic gene. A BDLF4 knockout restricted late-gene expression and was restored by exogenous BDLF4. DOI 10.1128/JVI.01604-15. PMID 26202235.
- Djavadian et al. 2016: ΔBDLF4 retains DNA replication and loses late-gene expression. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Sato et al. 2019: CDK inhibitors downregulate late genes by destabilizing BDLF4. CDK2 knockdown and proteasome inhibition support a model in which BDLF4 phosphorylation prevents ubiquitin-mediated degradation. Cyclin A- and E-associated CDK2 phosphorylated BDLF4 in vitro. Phosphorylation at threonine 91 stabilizes BDLF4. DOI 10.1128/JVI.01707-18. PMID 30700607. The abstract names T91; other phosphosites mentioned as “several” were not numbered in the abstract, and the full phosphosite table was not recovered.
- UniProt disordered 1–20.

AlphaFold pLDDT on the local model: mean 69.7. Islands ≥ 70 include 42–58, 103–126, 132–164, and 167–188. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P0CK56 returned no entry.

## Sections (EBV BDLF4 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–20 | UniProt disordered N-terminus | uniprot |
| body | 21–225 | Remainder of the chain | literature |
| t91 | 91 | Thr91 stability phosphosite | literature |

### nterm 1–20 — UniProt disordered N-terminus

function: UniProt P0CK56 marks 1–20 disordered. No paper read here assigns a function to this window.

homologNote: No homolog window.

### body 21–225 — Remainder of the chain

function: Watanabe, Narita et al. 2015 and Djavadian et al. 2016 show that BDLF4 is required for efficient late-gene expression. Sato et al. 2019 place BDLF4 in vPIC and show that CDK activity stabilizes the protein.

homologNote: No catalog homolog.

### t91 91 — Thr91 stability phosphosite

function: Sato et al. 2019: phosphorylation at threonine 91 plays a role in stabilizing BDLF4. Catalog P0CK56 residue 91 is Thr.

homologNote: No homolog window.

## Gaps

- Sato 2019 reports several BDLF4 phosphosites; only T91 is named in the abstract recovered here.
- No experimental structure.

## Citations

- Aubry et al. 2014. J Virol 88:12825–12838. DOI 10.1128/JVI.02139-14. PMID 25165108.
- Watanabe, Narita et al. 2015. The Epstein-Barr virus BDLF4 gene is required for efficient expression of viral late lytic genes. J Virol 89:10120–10124. DOI 10.1128/JVI.01604-15. PMID 26202235.
- Djavadian et al. 2016. PLoS Pathog 12:e1005718. DOI 10.1371/journal.ppat.1005718. PMID 27348612.
- Sato et al. 2019. J Virol 93:e01707-18. DOI 10.1128/JVI.01707-18. PMID 30700607.
