# EBV BKRF4 — tegument histone-binding protein

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Catalog homologs: none.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BKRF4 |
| UniProt | P30117, 217 aa, reviewed, sequence version 1 |
| Protein | Tegument protein BKRF4 |
| Sequence source | UniProt P30117; B95-8 proteome UP000153037 |

## Homolog call

**none** in `public/data/catalog.json`. Catalog `homologs` lists only `ebv: BKRF4`.

Literature comparison, not a catalog edge:

- ViralZone tegument table, gamma row: BKRF4 (EBV) · ORF45 (KSHV), function “IRF7 inhibition”, conservation “Gamma”. https://viralzone.expasy.org/5636
- Catalog lists KSHV ORF45 as its own gene. This pass does not invent a homolog edge and does not overlay ORF45.
- Masud et al. 2019 Virology BOLF1 paper cites Rozen et al. 2008 for a KSHV ORF63–ORF45 interaction and then tests EBV BOLF1–BKRF4. That is a labeled comparison.

HSV-1 has no BKRF4 ortholog in ViralZone or the catalog.

Current trio JSON: one EBV chain; no shared globular core. This pass does not rewrite JSON or PDBs.

## Published domain / core cut

Chen et al. 2022: histone-binding domain HBD 15–102. DWP motif 80–86, with D81, W84, P86. W84A loses H2A–H2B binding. P86A lowers affinity. 4A mutant D81A/W84A/P86A/Y94A abolishes binding. PDB 7WLP, 2.29 Å.

Liu et al. 2022: BKRF4 HBD histone chaperone. PDB 7VCL (H2A–H2B, 3.20 Å) and 7VCQ (H3.3–H4–ASF1, 3.00 Å). UniProt chains 48–113.

Ho et al. 2018: BKRF4 binds histones and inhibits DNA-damage signaling.

Masud et al. 2017: BKRF4 required for efficient progeny; C-terminus interacts with BGLF2.

UniProt: disordered 1–217; histone contacts 63–64, 64–68, 81–86, 90–94.

Strain note: 7VCL and 7VCQ map to P30117. 7WLP maps to UniProt Q3KSS1, not B95-8 P30117. Chen 2022 residue numbers are used as published; a Q3KSS1-versus-P30117 alignment was not done in this pass.

**Recommended overlay core:** none. Catalog `hasCore` is false. The only experimental globular fragment is the HBD, approximately 15–102 / crystal 48–113.

## Sections (EBV BKRF4 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–14 | N-terminus before the HBD | literature |
| hbd | 15–102 | Histone-binding domain | literature |
| crystal | 48–113 | Crystallized HBD fragment in 7VCL/7VCQ | literature |
| dwp | 80–86 | DWP motif, D81 W84 P86 | literature |
| y94 | 94 | Tyr94 in the 4A histone-binding mutant | literature |
| ctail | 103–217 | C-terminus, including BGLF2 contact | literature |

## Function and homologNote drafts

Function: Chen et al. 2022 and Liu et al. 2022 histone structures. Ho et al. 2018 DDR screen. Masud et al. 2017 progeny and BGLF2 interaction. UniProt records C-terminal BGLF2 interaction.

HomologNote: No catalog homolog. ViralZone pairs BKRF4 with KSHV ORF45. ORF45 IRF7 biology is KSHV and is not written here as BKRF4 residue function. Do not treat BKRF4 as HSV VP16 or as KSHV ORF52.

## Ligands

No small-molecule ligand. Crystal partners are histones and ASF1.

| PDB | Method | UniProt of BKRF4 chain | Notes |
| --- | --- | --- | --- |
| 7VCL | X-ray 3.20 Å | P30117 | H2A–H2B complex. Liu et al. 2022. |
| 7VCQ | X-ray 3.00 Å | P30117 | H3.3–H4–ASF1 complex. Liu et al. 2022. |
| 7WLP | X-ray 2.29 Å | Q3KSS1 | H2A–H2B complex. Chen et al. 2022. Not B95-8 P30117. |

## Honest gaps

- 7WLP accession is Q3KSS1.
- UniProt marks the whole chain disordered; crystals cover only the HBD fragment.
- KSHV ORF45 is a literature comparison, not a catalog homolog.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DOI 10.1038/310207a0. PubMed 6087149.
2. Johannsen et al. 2004. DOI 10.1073/pnas.0407320101. PubMed 15534216.
3. Masud et al. 2017. DOI 10.1128/JVI.00975-17. PubMed 28904200.
4. Ho et al. 2018. DOI 10.1128/JVI.00262-18. PubMed 29743367.
5. Chen et al. 2022. DOI 10.1073/pnas.2203782119. PubMed 36067323. PDB 7WLP.
6. Liu et al. 2022. DOI 10.1016/j.jmb.2022.167756. PubMed 35870648. PDB 7VCL, 7VCQ.

PDB DOI: 10.2210/pdb7VCL/pdb; 10.2210/pdb7VCQ/pdb; 10.2210/pdb7WLP/pdb.
