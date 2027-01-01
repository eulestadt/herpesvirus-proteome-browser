# EBV BXRF1 — protein UL24 homolog

Literature pass for the herpesvirus proteome browser. EBV evidence is thin. HSV-1 UL24 papers are labeled homolog notes and are not written as measured BXRF1 contacts.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Gene | BXRF1 |
| UniProt | P03232, 248 aa, reviewed |
| Protein | Protein UL24 homolog |
| Sequence source | UniProt P03232 |

UniProt FUNCTION is written by similarity to the UL24 family: possible nuclear egress role; dispersal of nucleolin and NPM1. Protein existence: transcript level. Disordered 194–248. No PDB.

## Homolog call

Catalog homologs: KSHV ORF20 and HSV-1 UL24.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BXRF1 | P03232 | B95-8 | 248 |
| KSHV | ORF20 | Q2HRB2 | GK18 | 257 |
| HSV-1 | UL24 | P10208 | 17 | 269 |

MAFFT: BXRF1 vs ORF20 35.3% id / 49.6% sim, n=238; BXRF1 vs UL24 28.7% id / 42.2% sim, n=230.

Current trio JSON `BXRF1.json`: `fit.core` `[104, 196]`, KSHV n=86 RMSD 1.05 Å, HSV n=62 RMSD 1.22 Å. That window is a pLDDT island. This pass does not rewrite that JSON.

## Published domain / core cut

No BXRF1 crystal. EBV-specific papers read here:

- Salsman et al. 2008: genome-wide localization screen; HSV UL24 is discussed as nucleolar, and the screen includes EBV proteins. DOI 10.1371/journal.ppat.1000100. This pass did not extract a BXRF1-specific localization row from Table S1.
- Cai et al. 2017: BXRF1 scored as subnuclear, nucleolus-like in COS-7 cells. DOI 10.18632/oncotarget.19549

No EBV BXRF1 mutagenesis paper was found.

**Recommended overlay core:** none justified by an EBV paper. Pipeline island 104–196 is not a literature cut.

## Ligands

None.

## Sections (EBV BXRF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–193 | Body before the disordered C-terminus | predicted |
| cdis | 194–248 | Disordered C-terminus | uniprot |

### Whole-protein EBV function

BXRF1 is the EBV UL24 homolog. Cai 2017 reports nucleolus-like localization. UniProt function sentences are similarity calls. Do not write HSV UL24 nucleolin-dispersal mutants as BXRF1 results.

## Gaps

- Thin EBV literature. Honest quiet note.
- No structure, no EBV residue mutants.
- Pipeline core is a pLDDT island. HSV overlay n = 62, RMSD 1.22 Å.

## Citations

- Baer et al. 1984. DOI 10.1038/310207a0
- Cai et al. 2017. Oncotarget 8:70006–70034. DOI 10.18632/oncotarget.19549
- Salsman et al. 2008. PLoS Pathog 4:e1000100. DOI 10.1371/journal.ppat.1000100
- Bertrand & Pearson 2008. DOI 10.1099/vir.0.83573-0. HSV comparator only.
- Orbaum-Harel & Sarid 2024. Int J Mol Sci 25:11268. DOI 10.3390/ijms252011268. Review used to find primary papers.
