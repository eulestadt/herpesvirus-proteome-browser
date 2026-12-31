# EBV BRRF2 — tegument protein

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Catalog homologs: none.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BRRF2 |
| UniProt | P03210, 537 aa, reviewed, sequence version 1 |
| Protein | Tegument protein BRRF2 |
| Sequence source | UniProt P03210; B95-8 proteome UP000153037 |

UniProt FUNCTION: inhibits dsDNA-triggered antiviral genes by interacting with cGAS and limiting cGAS-DNA phase separation (Hu et al. 2025). UniProt phosphoserine 511.

## Homolog call

**none** in `public/data/catalog.json`. ViralZone tegument table lists BRRF2 as gamma-only, KSHV column empty. https://viralzone.expasy.org/5636

KSHV ORF48 contains a DUF832 / Herpesvirus-FRRF2-like domain in Veronese et al. 2024. That is a domain-name comparison, not a catalog homolog edge. ORF48 is catalog-unique. This pass does not overlay ORF48 on BRRF2.

Current trio JSON: one EBV chain; pipeline pLDDT island 186–266; no shared globular core overlay. This pass does not rewrite JSON or PDBs.

## Published domain / core cut

No BRRF2 crystal. RCSB search for P03210 returned no hit.

Watanabe et al. 2015: BRRF2 knockout lowers extracellular progeny.

Watanabe et al. 2017: N-terminal 1–180 and C-terminal 442–537 are required for complementation of the knockout titer. Central deletions Δ181–272, Δ273–341, Δ342–441 still complement. Δ442–537 mislocalizes to nucleus plus cytoplasm. Smaller C-terminal deletions inside 442–537 still complemented, so the acidic clusters in that window are redundant. Ser511 is phosphorylated and is not essential for virus production.

Hu et al. 2025: extracellular-vesicle BRRF2 suppresses cGAS phase separation. Residue map of the cGAS contact was not extracted in this pass.

UniProt disordered 321–366, 378–398, 414–466, 486–537.

**Recommended overlay core:** none. Pipeline island 186–266 sits inside a central stretch that Watanabe 2017 found dispensable for titer complementation.

## Sections (EBV BRRF2 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–180 | N-terminal domain required for progeny complementation | literature |
| mid | 181–441 | Central stretch dispensable in the deletion series | literature |
| cterm | 442–510 | C-terminal domain, first part | literature |
| s511 | 511 | Phosphoserine 511, not required for titer | literature |
| ctail | 512–537 | Closing C-terminus | literature |

## Function and homologNote drafts

Function: Watanabe 2015/2017 egress and localization cuts. Hu et al. 2025 cGAS/EV result. UniProt early-endosome / secreted location.

HomologNote: No catalog homolog. KSHV ORF48 STING/lytic-replication results (Veronese et al. 2024) are KSHV biology. Do not paste BRRF2 1–180 onto ORF48 1–228.

## Ligands

None. No PDB.

## Honest gaps

- No BRRF2 crystal.
- Hu et al. 2025 cGAS contact residues were not extracted.
- Pipeline island 186–266 is not a published functional core.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DOI 10.1038/310207a0. PubMed 6087149.
2. Johannsen et al. 2004. DOI 10.1073/pnas.0407320101. PubMed 15534216.
3. Watanabe et al. 2015. The Epstein–Barr virus BRRF2 gene product is involved in viral progeny production. Virology 484:33–40. DOI 10.1016/j.virol.2015.05.010. PubMed 26057150.
4. Watanabe et al. 2017. The C-Terminus of Epstein-Barr Virus BRRF2 Is Required for its Proper Localization and Efficient Virus Production. Front Microbiol 8:125. DOI 10.3389/fmicb.2017.00125. PubMed 28197146.
5. Hu et al. 2025. Extracellular vesicles derived EBV tegument protein BRRF2 suppresses cGAS phase separation. Nat Commun. DOI 10.1038/s41467-025-64037-2. PubMed 41073405.
6. Veronese et al. 2024. DOI 10.1371/journal.ppat.1012081. PubMed 39186813. ORF48 comparison only.
