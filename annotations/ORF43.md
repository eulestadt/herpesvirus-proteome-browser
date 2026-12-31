# KSHV ORF43 literature annotation

Priority chain: KSHV GK18 ORF43 / portal, UniProt F5HGK9, 605 aa (sequence version 1).
Homologs: EBV B95-8 BBRF1, UniProt P03213, 613 aa; HSV-1 strain 17 UL6, UniProt P10190, 676 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same portal set as BBRF1.md. Zmasek et al. 2019 Table 2: Portal protein_ABG UL6 / ORF43; EBV cell reads LMP2. UniProt F5HGK9 recommended name Portal protein.

MSA: KSHV–EBV 50.6% id / 69.5% sim, n=593; KSHV–HSV-1 24.4% id / 43.5% sim, n=581.

## Domain / core cut

Gong et al. 2019 in situ KSHV portal, PDB 6PPI, 4.70 Å, UniProt F5HGK9. DOI 10.1016/j.cell.2019.07.035. PMID 31447177.

- Wing: 9–45 and 126–245
- Wall: 46–125 and 496–553
- Stem: 246–272 and 454–477
- Clip: 273–453, unmodeled 281–412
- β-hairpin: 478–495
- N-terminal 1–8 and C-terminal 554–605 disordered
- Channel constrictions ~28 Å at β-hairpin and ~32 Å at clip

UniProt F5HGK9: chain 1–605; disordered 583–605.

Recommended overlay core if KSHV is priority: ORF43 246–495, Gong 2019 stem plus clip plus β-hairpin, omitting unmodeled clip 281–412 if missing.

## Ligands

No small-molecule ligand. RCSB search for F5HGK9 returned 6PPI. Nonpolymer and branched counts are 0.

## Sections (KSHV numbering)

Gong 2019 domains are discontinuous. Contiguous slices:

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–8 | Disordered N-terminus | literature |
| wing1 | 9–45 | Wing, first segment | literature |
| wall1 | 46–125 | Wall, first segment | literature |
| wing2 | 126–245 | Wing, second segment | literature |
| stem1 | 246–272 | Stem, first segment | literature |
| clip | 273–453 | Clip | literature |
| stem2 | 454–477 | Stem, second segment | literature |
| hairpin | 478–495 | β-hairpin | literature |
| wall2 | 496–553 | Wall, C-terminal segment | literature |
| ctail | 554–605 | Disordered C-terminus | literature |

Each section function is the Gong et al. 2019 domain assignment. Clip 281–412 unmodeled. homologNote lines: EBV Li et al. 2020 uses wing/crown/stem/clip/β-hairpin names, not KSHV wall.

## Whole-protein KSHV function

Gong et al. 2019: pORF43 dodecamer at the unique portal vertex; wing contacts MCP floor; clip base contacts periportal Tri1. UniProt FUNCTION is family portal text.

## Gaps

- No KSHV ORF43 mutagenesis paper was read.
- EBV Zmasek table cell reads LMP2.
- No small-molecule ligand.

## Citations

- Gong et al. 2019. Cell. DOI 10.1016/j.cell.2019.07.035. PMID 31447177.
- Li et al. 2020. Cell Res 30:873–884. DOI 10.1038/s41422-020-0363-0. PMID 32620850.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
