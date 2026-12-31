# KSHV ORF55 — tegument protein

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Catalog homologs: none.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF55 |
| UniProt | F5H9W9, 227 aa, reviewed, sequence version 1 |
| Protein | Tegument protein ORF55 |
| Sequence source | UniProt F5H9W9; GK18 proteome UP000000942 |

UniProt FUNCTION is family-level UL51-like egress text. UniProt lipidation: S-palmitoyl cysteine 11. UniProt SUBUNIT: interacts with ORF42; interacts with vBCL2 (Liang et al. 2018).

## Homolog call

**none** in `public/data/catalog.json`.

Literature comparison, not a catalog edge: ViralZone pairs UL51 · BSRF1 · ORF55. Catalog lists BSRF1 and UL51 as unique. This pass does not invent homolog edges.

Current trio JSON: one KSHV chain; no shared globular core.

## Published domain / core cut

No ORF55 crystal. RCSB search for F5H9W9 returned no hit.

Zhou et al. 2024: ORF55 ablation does not block reactivation and reduces progeny. Palmitoylation at Cys10 and Cys11. C10S, C11S, and double mutants lose Golgi localization, become unstable, and fail to restore virion production. Forced Golgi targeting of the palmitoylation mutants restored progeny. ORF55 recruits ORF42 to the Golgi and raises ORF42 protein level.

Liang et al. 2018: vBcl2–ORF55 interaction in virion assembly.

UniProt disordered 183–227. GK18 sequence 10–11 is CC. UniProt records only Cys11; Zhou et al. 2024 mutated both Cys10 and Cys11.

**Recommended overlay core:** none.

## Sections (KSHV ORF55 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–9 | N-terminus before the palmitoyl cysteines | literature |
| palm | 10–11 | Palmitoyl Cys10 and Cys11 | literature |
| body | 12–182 | Body of the chain | predicted |
| ctail | 183–227 | Disordered C-terminus | uniprot |

## Function and homologNote drafts

Function: Zhou et al. 2024 palmitoylation and ORF42 recruitment. Liang et al. 2018 vBcl2 interaction.

HomologNote: Nozawa et al. 2003 UL51 Cys9 and UniProt BSRF1 Cys11 are homolog annotations. Zhou et al. 2024 themselves compare ORF55 with UL51 C9. That comparison is labeled. Do not paste ORF55 C10/C11 onto UL51 or BSRF1.

## Ligands

None. No PDB.

## Honest gaps

- No ORF55 crystal.
- UniProt palmitoyl annotation lists Cys11 only; the 2024 paper names Cys10 and Cys11.
- Catalog homolog call remains none.

## Citations (DOI or PubMed verified)

1. Glenn et al. 1999. DOI 10.1128/JVI.73.8.6953-6963.1999. PubMed 10400794.
2. Liang et al. 2018. Novel Role of vBcl2 in the Virion Assembly of Kaposi's Sarcoma-Associated Herpesvirus. J Virol 92:e00914-17. DOI 10.1128/JVI.00914-17. PubMed 29167347.
3. Zhou et al. 2024. Palmitoylation of KSHV pORF55 is required for Golgi localization and efficient progeny virion production. PLoS Pathog 20:e1012141. DOI 10.1371/journal.ppat.1012141. PubMed 38626263.
4. Butnaru & Gaglia 2019. DOI 10.3390/v11080711. ORF42 partner paper.
5. Nozawa et al. 2003. DOI 10.1128/jvi.77.5.3204-3216.2003. Homolog comparison only.
