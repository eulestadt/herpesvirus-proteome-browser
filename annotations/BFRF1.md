# EBV BFRF1 — nuclear egress protein 2

Literature pass for the herpesvirus proteome browser. EBV papers and EBV numbering.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Gene | BFRF1 |
| UniProt | P03185, 336 aa, reviewed |
| Protein | Nuclear egress protein 2 |
| Sequence source | UniProt P03185 |

UniProt: NEC2 partner of BFLF2. HAMAP topology: perinuclear 1–315; TM 316–333; nuclear 334–336. Mutagenesis: 43 reduces budding; 87 no effect; 121 partial loss (Thorsen 2022).

## Homolog call

Catalog homologs: KSHV ORF67 and HSV-1 UL34.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BFRF1 | P03185 | B95-8 | 336 |
| KSHV | ORF67 | F5HA27 | GK18 | 271 |
| HSV-1 | UL34 | P10218 | 17 | 275 |

MAFFT: BFRF1 vs ORF67 40.7% id / 59.7% sim, n=263; BFRF1 vs UL34 25.8% id / 42.5% sim, n=233.

Current trio JSON `BFRF1.json`: `fit.core` `[1, 194]`, KSHV n=157 RMSD 1.21 Å, HSV n=76 RMSD 1.40 Å. That window is the modeled NEC2 span on the complete 7T7I chains. The previous 27–101 window was a pLDDT island. Nested literature rows r43, l87, and n121 have non-empty function text.

## Published domain / core cut

- Farina et al. 2000: BFRF1 encodes a novel protein. DOI 10.1128/jvi.74.7.3235-3244.2000
- Farina et al. 2005: BFRF1 essential for efficient primary envelopment and egress. DOI 10.1128/jvi.79.6.3703-3712.2005
- Thorsen et al. 2022: PDB 7T7I; BFRF1 chains A/C/E/G/I = 1–195. RCSB maps to P03185. DOI 10.1371/journal.ppat.1010623
- Wang et al. 2020: BFRF1 suppresses IFN-beta by inhibiting IRF3 activation. DOI 10.3389/fimmu.2020.513383

Live overlay core is BFRF1 **1–194**, the modeled NEC2 span. Residue 195 has no deposited Cα. TM 316–333 stays outside the fit.

## Ligands

Zinc is on the NEC crystal with BFLF2. No separate BFRF1 ligand.

## Sections (EBV BFRF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| xtal | 1–195 | Crystallized NEC2 domain | literature |
| r43 | 43 | Budding residue | literature |
| l87 | 87 | L87W budding mutant (nested) | literature |
| n121 | 121 | N121Q budding mutant (nested) | literature |
| linker | 196–315 | Linker to the transmembrane helix | predicted |
| tm | 316–333 | Transmembrane helix | uniprot |
| ctail | 334–336 | Nuclear tail | uniprot |

TM bounds are HAMAP. Confidence `uniprot`.

## Gaps

- Pipeline core 1–194 is the modeled NEC2 span. HSV overlay n = 76, RMSD 1.40 Å.
- Thorsen et al. 2022 L87W and N121Q are nested literature rows. Q43 remains live row r43. HSV-1 UL34 V92 / T123 / E37 were not copied onto BFRF1.
- TM bounds are database features.

## Citations

- Farina et al. 2000. J Virol 74:3235–3244. DOI 10.1128/jvi.74.7.3235-3244.2000
- Farina et al. 2005. J Virol 79:3703–3712. DOI 10.1128/jvi.79.6.3703-3712.2005
- Gonnella et al. 2005. J Virol 79:3713–3727. DOI 10.1128/jvi.79.6.3713-3727.2005
- Granato et al. 2006. Virology 347:109–116. DOI 10.1016/j.virol.2005.11.046
- Thorsen et al. 2022. PLoS Pathog 18:e1010623. DOI 10.1371/journal.ppat.1010623. PDB 7T7I.
- Wang et al. 2020. Front Immunol 11:513383. DOI 10.3389/fimmu.2020.513383

PDB DOI: 10.2210/pdb7T7I/pdb.
