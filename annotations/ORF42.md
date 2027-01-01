# KSHV ORF42 — cytoplasmic envelopment protein 1

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. KSHV biology is not copied onto EBV BBRF2 or HSV-1 UL7 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF42 |
| UniProt | F5HAI6, 278 aa, reviewed, sequence version 1 |
| Protein | Cytoplasmic envelopment protein 1 |
| Sequence source | UniProt F5HAI6; GK18 proteome UP000000942 |

UniProt FUNCTION is family-level cytoplasmic-egress text. UniProt F5HAI6 has no feature table and no PDB.

## Homolog call

Catalog homologs: EBV BBRF2 and HSV-1 UL7. ViralZone pairs UL7 · BBRF2 · ORF42.

MSA on `pipeline/work/BBRF2/msa.afa`:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| ORF42 vs BBRF2 | 36.7% | 55.2% | 259 |
| ORF42 vs UL7 | 23.0% | 37.4% | 235 |

Catalog `hasCore` is true on the BBRF2 trio. Current EBV-priority fit superimposes KSHV with n = 204, RMSD 1.00 Å on EBV envelope 17–277. HSV fit n = 114, RMSD 1.78 Å. This pass does not rewrite that fit.

## Published domain / core cut

No ORF42 crystal. RCSB search for F5HAI6 returned no hit.

Butnaru & Gaglia 2019: ORF42 is a late cytoplasmic protein incorporated into virions; dispensable for reactivation and DNA replication; required for efficient particle production; also required for efficient expression of at least some viral proteins, unlike the homolog phenotype they cite. No ORF42 residue map was reported.

Zhou et al. 2024: ORF55 recruits ORF42 to the Golgi and raises ORF42 protein level. That paper’s residue map is on ORF55 C10/C11, not on ORF42.

**Recommended overlay core:** none published on ORF42. Homolog crystals are EBV BBRF2 17–278 (He et al. 2020) and HSV-1 UL7 (Butt et al. 2020). Those cuts stay on the homolog pages.

## Sections (KSHV ORF42 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| chain | 1–278 | Full chain; no published ORF42 domain cut | predicted |

## Function and homologNote drafts

Function: Butnaru & Gaglia 2019 knockout phenotype as above. No published ORF42 point mutant was found in this pass. A Miyako-strain R136Q observation appears in a secondary bibliographic record; the primary paper was not retrieved, so R136Q is not used as a section cut.

HomologNote: He et al. 2020 BBRF2 Arg100 / Met205 / Phe209 contacts are EBV structure residues. Butt et al. 2020 UL7 CUSTARD fold is HSV-1. Do not paste those residues onto ORF42.

## Ligands

None. No PDB.

## Honest gaps

- Thin residue-level literature. No ORF42 crystal, no published ORF42 domain deletion series.
- UniProt FUNCTION is family-level.
- Pipeline HSV fit n = 114, RMSD 1.78 Å.

## Citations (DOI or PubMed verified)

1. Glenn et al. 1999. DOI 10.1128/JVI.73.8.6953-6963.1999. PubMed 10400794.
2. Butnaru & Gaglia 2019. The Kaposi’s Sarcoma-Associated Herpesvirus Protein ORF42 Is Required for Efficient Virion Production and Expression of Viral Proteins. Viruses 11:711. DOI 10.3390/v11080711. PubMed 31382485.
3. Zhou et al. 2024. Palmitoylation of KSHV pORF55. PLoS Pathog 20:e1012141. DOI 10.1371/journal.ppat.1012141. PubMed 38626263. ORF55 partner paper.
4. He et al. 2020. DOI 10.1038/s41467-020-19259-x. Homolog structure only.
5. Butt et al. 2020. DOI 10.7554/eLife.53789. Homolog structure only.
