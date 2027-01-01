# EBV BSRF1 — tegument protein

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Catalog homologs: none.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BSRF1 |
| UniProt | P0CK49, 218 aa, reviewed, sequence version 1 |
| Protein | Tegument protein; UniProt recommended name “Tegument protein UL51 homolog” |
| Sequence source | UniProt P0CK49; B95-8 proteome UP000153037 |

The UniProt name records family membership. Catalog `homologs` still lists only `ebv: BSRF1`.

## Homolog call

**none** in `public/data/catalog.json`.

Literature comparison, not a catalog edge:

- ViralZone tegument table pairs UL51 · BSRF1 · ORF55, conservation “All”. https://viralzone.expasy.org/5636
- Yanagi et al. 2019 call BSRF1 the homolog of HSV UL51 and HCMV UL71.
- Catalog lists HSV-1 UL51 and KSHV ORF55 as unique genes. This pass does not invent homolog edges.

Current trio JSON: one EBV chain; no shared globular core. This pass does not rewrite JSON or PDBs.

## Published domain / core cut

He et al. 2020 (PDB 6LQO): BSRF1Δ construct 34–159; resolved residues 41–139 in the complex. Helix-turn-helix. BSRF1 47-LPPGV-51 sits in a BBRF2 groove. Asp55 salt-bridges BBRF2 Arg100. Full-length BSRF1 was insoluble.

Yanagi et al. 2019: BSRF1 knockout had little effect on lytic replication in the BAC assay; knockdown in B95-8 cells decreased progeny. Golgi localization. Interactions with BGLF3.5, BBRF2, and BALF1.

UniProt: palmitoyl Cys11; disordered 199–218. B95-8 sequence 11 is C. No BSRF1 C11S paper was found in this pass; the palmitoyl annotation is UniProt.

**Recommended overlay core:** none for a catalog overlay. Experimental fragment is BSRF1 34–159 / resolved 41–139 in 6LQO, in complex with BBRF2.

## Sections (EBV BSRF1 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–10 | N-terminus before Cys11 | uniprot |
| c11 | 11 | Palmitoyl Cys11, UniProt | uniprot |
| linker | 12–33 | Approach to the crystal construct | predicted |
| crystal | 34–159 | Crystallized BSRF1Δ fragment | literature |
| lppgv | 47–51 | LPPGV motif in the BBRF2 groove | literature |
| d55 | 55 | Asp55, BBRF2 salt bridge | literature |
| ctail | 160–218 | C-terminus after the crystal construct | uniprot |

## Function and homologNote drafts

Function: Yanagi et al. 2019 and He et al. 2020 as above. Masud et al. 2019 Microorganisms: BBRF2 stabilizes BSRF1 against proteasomal degradation.

HomologNote: Nozawa et al. 2003 mapped HSV-1 UL51 palmitoyl Cys9. Zhou et al. 2024 mapped KSHV ORF55 palmitoyl Cys10 and Cys11. Those are homolog papers. Do not paste UL51 Cys9 onto BSRF1. Catalog does not overlay UL51 or ORF55.

## Ligands

No small-molecule ligand. 6LQO contains BBRF2.

| PDB | Method | Notes |
| --- | --- | --- |
| 6LQO | X-ray 3.09 Å | BBRF2–BSRF1. UniProt P0CK49 chains 34–159. He et al. 2020. |

## Honest gaps

- Palmitoyl Cys11 is UniProt, not an EBV mutagenesis paper found in this pass.
- Catalog homolog call remains none despite ViralZone and UniProt family names.
- BBRF2 is the catalog UL7-family partner; the complex is an EBV interaction.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DOI 10.1038/310207a0. PubMed 6087149.
2. Yanagi et al. 2019. Initial Characterization of the Epstein–Barr Virus BSRF1 Gene Product. Viruses 11:285. DOI 10.3390/v11030285. PubMed 30901892.
3. Masud et al. 2019 Microorganisms. DOI 10.3390/microorganisms7120705. PubMed 31888254.
4. He et al. 2020. DOI 10.1038/s41467-020-19259-x. PubMed 33106493. PDB 6LQO.
5. Nozawa et al. 2003. DOI 10.1128/jvi.77.5.3204-3216.2003. PubMed 12584344. Homolog comparison only.
6. Zhou et al. 2024. DOI 10.1371/journal.ppat.1012141. PubMed 38626263. Homolog comparison only.

PDB DOI: 10.2210/pdb6LQO/pdb.
