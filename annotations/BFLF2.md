# EBV BFLF2 — nuclear egress protein 1

Literature pass for the herpesvirus proteome browser. EBV papers and EBV numbering. HSV-1 UL31 and KSHV ORF69 are labeled homolog notes.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Gene | BFLF2 |
| UniProt | P0CK47, 318 aa, reviewed |
| Protein | Nuclear egress protein 1 |
| Sequence source | UniProt P0CK47 |

UniProt FUNCTION: nuclear egress with NEC2 / BFRF1. Zinc finger CCCH 129–239. Mutagenesis 262 and 267 reduce budding (Thorsen 2022).

## Homolog call

Catalog homologs: KSHV ORF69 and HSV-1 UL31.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BFLF2 | P0CK47 | B95-8 | 318 |
| KSHV | ORF69 | F5H982 | GK18 | 302 |
| HSV-1 | UL31 | P10215 | 17 | 306 |

MAFFT: BFLF2 vs ORF69 41.5% id / 58.5% sim, n=284; BFLF2 vs UL31 21.5% id / 37.6% sim, n=274.

Current trio JSON `BFLF2.json`: `fit.core` `[77, 318]`, KSHV n=206 RMSD 1.04 Å, HSV n=165 RMSD 1.38 Å. That window is the 7T7I chain D modeled span. This pass does not rewrite that JSON.

## Published domain / core cut

- Gonnella et al. 2005: BFLF2 localization and interaction with BFRF1. DOI 10.1128/jvi.79.6.3713-3727.2005
- Thorsen et al. 2022: EBV NEC crystal, PDB 7T7I, 3.97 Å; BFLF2 chains B/D/F/H/J = 66–318; zinc present. RCSB maps to P0CK47. Budding mutants include BFLF2 262 and 267. DOI 10.1371/journal.ppat.1010623
- Salsman et al. 2008: BFLF2 is SUMOylated and can reduce PML body counts in transfected cells. DOI 10.1371/journal.ppat.1000100

Live overlay core is BFLF2 **77–318**, the 7T7I chain D modeled span. Residues 66–76 are in the DBREF/construct and have no deposited Cα. N-terminal 1–65 is missing from that crystal.

## Ligands

Zinc in 7T7I.

## Sections (EBV BFLF2 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–65 | N-terminus missing from 7T7I | literature |
| xtal | 66–318 | Crystallized NEC1 body | literature |
| zf | 129–239 | CCCH zinc finger | literature |
| bud | 262–267 | Budding-sensitive residues | literature |

### Whole-protein EBV function

BFLF2 partners BFRF1 for nuclear egress (Gonnella 2005; Farina 2005). The EBV NEC coats and buds membranes by oligomerization (Thorsen 2022). Schnee et al. 2006 compared herpesvirus UL31/UL34 family members by complementation. DOI 10.1128/jvi.01662-06

## Gaps

- HSV overlay n = 165, RMSD 1.38 Å.
- Pipeline core 77–318 is the 7T7I chain D modeled span.

## Citations

- Farina et al. 2005. J Virol 79:3703–3712. DOI 10.1128/jvi.79.6.3703-3712.2005
- Gonnella et al. 2005. J Virol 79:3713–3727. DOI 10.1128/jvi.79.6.3713-3727.2005
- Salsman et al. 2008. PLoS Pathog 4:e1000100. DOI 10.1371/journal.ppat.1000100
- Schnee et al. 2006. J Virol 80:11658–11666. DOI 10.1128/jvi.01662-06
- Thorsen, Draganova & Heldwein 2022. PLoS Pathog 18:e1010623. DOI 10.1371/journal.ppat.1010623. PDB 7T7I.
- Bigalke & Heldwein 2015. DOI 10.15252/embj.201592359. HSV comparator only.

PDB DOI: 10.2210/pdb7T7I/pdb.
