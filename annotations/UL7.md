# HSV-1 UL7 — cytoplasmic envelopment protein 1

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. HSV-1 biology is not copied onto EBV BBRF2 or KSHV ORF42 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is HSV-1-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1 (HHV-1), strain 17 |
| Gene | UL7 |
| UniProt | P10191, 296 aa, reviewed, sequence version 1 |
| Protein | Cytoplasmic envelopment protein 1 |
| Sequence source | UniProt P10191; strain 17 proteome UP000009294 |

UniProt FUNCTION: cytoplasmic egress. UniProt SUBUNIT: interacts with UL51; that interaction allows UL7 incorporation into the virion (Roller & Fetters 2015).

## Homolog call

Catalog homologs: EBV BBRF2 and KSHV ORF42. ViralZone pairs UL7 · BBRF2 · ORF42.

MSA on `pipeline/work/BBRF2/msa.afa`:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| UL7 vs BBRF2 | 22.8% | 41.8% | 232 |
| UL7 vs ORF42 | 23.0% | 37.4% | 235 |

Current EBV-priority fit has HSV n = 114, RMSD 1.78 Å, on BBRF2 envelope 17–277. This pass does not rewrite that fit.

## Published domain / core cut

Butt et al. 2020 (PDB 6T5A, 1.83 Å): pUL7:pUL51 complex. UL7 residues 11–234 and 253–296 modeled; 1–10 and 235–252 missing. UL7 fold named CUSTARD. Core heterodimer: UL7 11–296 with UL51 41–125. Solution complex is 1:2 UL7:UL51.

Strain note: 6T5A UL7 maps to UniProt P10191. 6T5A UL51 maps to UniProt D3YPL0, not catalog strain 17 UL51 P10235.

Albecka et al. 2017: ΔUL7, ΔUL51, and double deletion give similar 10- to 100-fold titer drops and unenveloped cytoplasmic capsids. Residues 29–170 of UL51 suffice for UL7 binding.

**Recommended overlay core:** HSV-1 UL7 **11–296**, the modeled CUSTARD chain, excluding disordered 235–252 from the fit if a later overlay is built. Current EBV-priority overlay fits HSV n = 114, RMSD 1.78 Å.

## Sections (HSV-1 UL7 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| ntail | 1–10 | N-terminus missing from 6T5A | literature |
| custard | 11–234 | CUSTARD fold, first modeled stretch | literature |
| gap | 235–252 | Missing loop in 6T5A | literature |
| ctail | 253–296 | C-terminal modeled stretch | literature |

## Function and homologNote drafts

Function: Butt et al. 2020 structure and 1:2 stoichiometry. Albecka et al. 2017 complex genetics. Roller & Fetters 2015: UL51 recruits UL7 into virions. No published UL7 alanine scan of the UL51 interface was re-read in this pass.

HomologNote: He et al. 2020 EBV BBRF2–BSRF1 four-helix bundle is an EBV structure. Butt et al. 2020 wrote that UL7/UL51 homolog interactions are conserved across human herpesviruses; that is a paper comparison, not an EBV residue map. Do not paste UL7 CUSTARD boundaries onto BBRF2.

## Ligands

No small-molecule ligand. 6T5A contains UL51.

| PDB | Method | Notes |
| --- | --- | --- |
| 6T5A | X-ray 1.83 Å | UL7 P10191 with UL51 D3YPL0. Butt et al. 2020. Hetero-octamer in the asymmetric unit judged a tag artefact by the authors. |

## Honest gaps

- 6T5A UL51 accession is D3YPL0, not catalog P10235.
- Current trio fit did not superimpose HSV UL7.
- UL51 is catalog-unique; the complex is an HSV interaction, not a catalog overlay edge.

## Citations (DOI or PubMed verified)

1. McGeoch et al. 1988. DOI 10.1099/0022-1317-69-7-1531. PubMed 2839594.
2. Roller & Fetters 2015. The HSV-1 UL51 protein interacts with the UL7 protein and plays a role in its recruitment into the virion. J Virol 89:3112–3122. DOI 10.1128/JVI.02799-14. PubMed 25552711.
3. Albecka et al. 2017. Dual Function of the pUL7-pUL51 Tegument Protein Complex. J Virol 91:e02196-16. DOI 10.1128/JVI.02196-16. PubMed 27852850.
4. Butt et al. 2020. Insights into herpesvirus assembly from the structure of the pUL7:pUL51 complex. eLife 9:e53789. DOI 10.7554/eLife.53789. PubMed 32391791. PDB 6T5A.
5. He et al. 2020. DOI 10.1038/s41467-020-19259-x. Homolog structure only.
6. Butnaru & Gaglia 2019. DOI 10.3390/v11080711. Homolog comparison only.

PDB DOI: 10.2210/pdb6T5A/pdb.
