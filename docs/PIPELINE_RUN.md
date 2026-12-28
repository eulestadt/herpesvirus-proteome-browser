# Pipeline run — 2026-12-28

Executed locally from [`docs/COLAB_PIPELINE.md`](COLAB_PIPELINE.md) (`python3 -m pipeline.*`).

## Catalog

| Proteome | Strain | UniProt ID | Proteins |
| --- | --- | --- | ---: |
| EBV | B95-8 | UP000153037 | 92 |
| KSHV | GK18 | UP000000942 | 85 |
| HSV-1 | 17 | UP000009294 | 73 |

Homolog edges: identical UniProt recommended names (HAMAP) plus ViralZone / Kuny 2010 extras. **Not BLAST.** EBNA1 and LANA/ORF73 are unique (not overlaid). 39 three-way core-gene trios.

## Locked BXLF1

Copied from `eulestadt/ebv-tk-browser` `public/structures/`. **Not recomputed.**

| Homolog | n Cα | RMSD (Å) |
| --- | ---: | ---: |
| KSHV ORF21 | 263 | 0.93 |
| HSV-1 UL23 | 170 | 1.44 |

Core EBV 291–561, 3.5 Å iterative cutoff. Ligands: 1KIM thymidine, 1VTK ADP.

## First-wave unlocked trios

AlphaFold models from the EBI prediction API (`pdbUrl`). HSV-1 strain-17 Swiss-Prot accessions currently **404** on that API (no AF model), so HSV ribbons are omitted for unlocked trios; MSA still includes the HSV sequence when a homolog exists. Overlay is EBV→KSHV on a high-pLDDT island (not yet a literature domain cut).

| Trio | Core (priority) | Source | KSHV n | KSHV RMSD (Å) | HSV AF |
| --- | --- | --- | ---: | ---: | --- |
| BGLF4 / ORF36 / UL13 | 37–425 | pLDDT island | 330 | 1.16 | missing |
| BALF5 / ORF9 / UL30 | 179–417 | pLDDT island | 236 | 0.86 | missing |
| BALF4 / ORF8 / UL27 | 477–622 | pLDDT island | 145 | 0.73 | missing |
| BcLF1 / ORF25 / UL19 | 849–1077 | pLDDT island | 229 | 0.71 | missing |
| BMRF1 / ORF59 / UL42 | 120–298 | pLDDT island | 135 | 1.38 | missing |
| BXLF2 / ORF22 / UL22 | 51–386 | pLDDT island | 250 | 1.69 | missing |
| BBLF4 / ORF44 / UL5 | 569–670 | pLDDT island | 99 | 0.65 | missing |
| BKRF3 / ORF46 / UL2 | 27–255 | pLDDT island | 226 | 0.56 | missing |
| EBNA1 | none | singleton | — | — | — |
| ORF73 | 619–881 | pLDDT island | — | — | — |

Section `function` strings are **empty** on unlocked trios (UniProt/pLDDT seeds only). BXLF1 keeps literature copy.

## Next

1. Literature cores for polymerase, MCP, gB, CHPK.
2. HSV-1 models from ColabFold or an AF accession that exists (strain 17 is absent from the current EBI prediction API).
3. Function sentences + DOIs — not this pipeline.
