# EBV BBRF2 — cytoplasmic envelopment protein 1

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. EBV biology is not copied onto KSHV ORF42 or HSV-1 UL7 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BBRF2 |
| UniProt | P29882, 278 aa, reviewed, sequence version 1 |
| Protein | Cytoplasmic envelopment protein 1 |
| Sequence source | UniProt P29882; B95-8 proteome UP000153037 |

UniProt FUNCTION: cytoplasmic egress; final tegumentation and envelope acquisition. UniProt SUBUNIT: interacts with BSRF1; the complexes oligomerize.

## Homolog call

Catalog homologs: KSHV ORF42 (F5HAI6, 278 aa) and HSV-1 UL7 (P10191, 296 aa). ViralZone pairs UL7 · BBRF2 · ORF42. https://viralzone.expasy.org/5636

MSA on `pipeline/work/BBRF2/msa.afa`:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| BBRF2 vs ORF42 | 36.7% | 55.2% | 259 |
| BBRF2 vs UL7 | 22.8% | 41.8% | 232 |
| ORF42 vs UL7 | 23.0% | 37.4% | 235 |

Catalog `hasCore` is true. Current pipeline core is EBV BBRF2 envelope **17–277** from PDB 6LQN chain A, with gap 174–178 omitted. HSV fit n = 114, RMSD 1.78 Å. This pass does not rewrite that fit or any PDB.

## Published domain / core cut

He et al. 2020 (PDB 6LQN, 1.60 Å): BBRF2Δ, residues 17–278. Residues 174–178 missing from the apo model. Compact globular fold, 10 helices and 6 β-strands. Full-length BBRF2 did not crystallize.

He et al. 2020 (PDB 6LQO, 3.09 Å): BBRF2Δ with BSRF1Δ 34–159. BBRF2 residues 20–278 resolved, including 174–178. Interface: BBRF2 α6/α7 with BSRF1 helices; Met205 and Phe209 of BBRF2; salt bridge BBRF2 Arg100–BSRF1 Asp55; BSRF1 47-LPPGV-51 in a BBRF2 groove.

Masud et al. 2019 Microorganisms: BBRF2 knockout leaves DNA synthesis and DNase-resistant particle release largely intact and lowers infectivity. BSRF1 coexpression relocates BBRF2 toward the cytoplasm and stabilizes BSRF1.

Live overlay core is EBV BBRF2 envelope **17–277** (He 2020 PDB 6LQN chain A modeled Cα; residue 278 has no deposited Cα; gap 174–178 omitted). Leave out the N-terminal 1–16 that were deleted for crystallization. The previous 23–232 window was a pLDDT island.

## Sections (EBV BBRF2 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| ntail | 1–16 | N-terminus deleted in the crystal construct | literature |
| fold | 17–99 | Start of the crystallized globule | literature |
| r100 | 100 | Arg100, BSRF1 salt bridge | literature |
| mid | 101–173 | Body of the globule | literature |
| gap | 174–178 | Loop missing from apo 6LQN | literature |
| helix67 | 179–220 | α6/α7 BSRF1 interface, Met205 and Phe209 | literature |
| ctail | 221–278 | C-terminal end of the crystal construct | literature |

## Function and homologNote drafts

### ntail (1–16)

Function: He et al. 2020 deleted 1–16 to crystallize BBRF2. No published point mutant in 1–16 was read.

HomologNote: Butt et al. 2020 HSV-1 UL7 crystal residues start at 11 in 6T5A. That is HSV numbering.

### r100, helix67

Function: He et al. 2020: Arg100–BSRF1 Asp55 salt bridge; Met205 and Phe209 wedge into BSRF1. These are structure contacts, not published alanine scans.

HomologNote: Butt et al. 2020 mapped the HSV-1 UL7–UL51 interface on the CUSTARD fold. That is HSV-1. Do not paste BBRF2 Met205 onto UL7.

### fold / mid / gap / ctail

Function: He et al. 2020 apo and complex models as above. Masud et al. 2019 Microorganisms infectivity phenotype is a gene knockout, not a domain deletion series.

HomologNote: Butnaru & Gaglia 2019: KSHV ORF42 is a late cytoplasmic virion protein required for efficient particle production and, unlike some homologs, also for efficient expression of some viral proteins. That is KSHV biology.

## Ligands

No small-molecule ligand. 6LQO contains BSRF1, a protein partner, not a ligand toggle.

| PDB | Method | Notes |
| --- | --- | --- |
| 6LQN | X-ray 1.60 Å | Apo BBRF2 17–278. UniProt P29882. He et al. 2020. |
| 6LQO | X-ray 3.09 Å | BBRF2–BSRF1 complex. UniProt P29882 and P0CK49. |

## Honest gaps

- Live pipeline core is 6LQN envelope 17–277. HSV fit n = 114, RMSD 1.78 Å.
- No published BBRF2 alanine scan of Arg100, Met205, or Phe209 was found.
- BSRF1 is a catalog-unique gene. The BBRF2–BSRF1 complex is an EBV interaction, not a catalog overlay edge.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DOI 10.1038/310207a0. PubMed 6087149.
2. Masud et al. 2019 Microorganisms. Epstein-Barr Virus BBRF2 Is Required for Maximum Infectivity. Microorganisms 7:705. DOI 10.3390/microorganisms7120705. PubMed 31888254.
3. He et al. 2020. Structure of Epstein-Barr virus tegument protein complex BBRF2-BSRF1. Nat Commun 11:5405. DOI 10.1038/s41467-020-19259-x. PubMed 33106493. PDB 6LQN, 6LQO.
4. Yanagi et al. 2019. DOI 10.3390/v11030285. PubMed 30901892. BSRF1 partner paper.
5. Butt et al. 2020. DOI 10.7554/eLife.53789. PubMed 32391791. Homolog structure comparison only.
6. Butnaru & Gaglia 2019. DOI 10.3390/v11080711. PubMed 31382485. Homolog comparison only.

PDB DOI: 10.2210/pdb6LQN/pdb; 10.2210/pdb6LQO/pdb.
