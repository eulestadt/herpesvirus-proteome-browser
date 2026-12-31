# EBV BFLF1 — packaging protein UL32 homolog

Literature pass for the herpesvirus proteome browser. EBV sentences stay on EBV papers. KSHV ORF68 and HSV-1 UL32 results are labeled homolog notes.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Gene | BFLF1 |
| UniProt | P03184, 525 aa, reviewed |
| Protein | Packaging protein UL32 homolog |
| Sequence source | UniProt P03184 |

UniProt FUNCTION: efficient localization of neo-synthesized capsids to nuclear replication compartments, controlling cleavage and packaging. UniProt CAUTION: originally thought to be an envelope glycoprotein. Zinc-finger regions 95–179, 357–434, and 255–510 (PROSITE).

## Homolog call

Catalog homologs: KSHV ORF68 and HSV-1 UL32.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BFLF1 | P03184 | B95-8 | 525 |
| KSHV | ORF68 | F5HF47 | GK18 | 467 |
| HSV-1 | UL32 | P10216 | 17 | 596 |

MAFFT: BFLF1 vs ORF68 38.8% id / 55.7% sim, n=461; BFLF1 vs UL32 25.7% id / 41.0% sim, n=498.

Current trio JSON `BFLF1.json`: `fit.core` `[44, 525]`, KSHV n=388 RMSD 1.10 Å, HSV n=289 RMSD 1.69 Å. That window is the 6XFA modeled envelope. The previous 44–211 window was a pLDDT island. This pass does not rewrite that JSON.

## Published domain / core cut

Didychuk et al. 2021: cryo-EM of EBV BFLF1, PDB 6XFA, 3.60 Å, chains A–J = 42–525, zinc present. RCSB maps 6XFA to P03184. The paper’s primary experimental work is the KSHV ORF68 pentamer; 6XFA is the EBV homolog structure deposited with that study. DOI 10.7554/elife.62261

Pavlova et al. 2013: an EBV mutant produces immunogenic defective particles devoid of viral DNA; BFLF1 is among the packaging-related genes discussed. DOI 10.1128/jvi.02533-12. This pass read the abstract-level claim and did not remap a BFLF1 residue series from that paper.

Live overlay core is BFLF1 envelope **44–525**, the 6XFA modeled Cα set. Residues 1–43 have no deposited Cα.

## Ligands

Zinc in 6XFA. No DNA ligand is listed on the RCSB entry summary used here.

## Sections (EBV BFLF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–41 | N-terminus missing from 6XFA | literature |
| zf1 | 95–179 | Zinc finger 1 | uniprot |
| body | 42–525 | Cryo-EM chain | literature |
| zf2 | 357–434 | Zinc finger 2 | uniprot |
| zf3 | 255–510 | Zinc finger 3 | uniprot |

Zinc-finger bounds are PROSITE/UniProt, not an EBV mutagenesis paper. Confidence `uniprot`.

### body 42–525 — Cryo-EM chain

function: PDB 6XFA models BFLF1 42–525 as a multimer with zinc. UniProt function is capsid localization and packaging control, by family assignment plus the Pavlova 2013 mutant context. Dedicated EBV BFLF1 biochemistry is thinner than the KSHV ORF68 and HSV-1 UL32 papers.

homologNote: KSHV ORF68 is a DNA-binding pentamer required for genome cleavage (Gardner 2018; Didychuk 2021). HSV-1 UL32 is required for capsid localization to replication compartments (Lamberti & Weller 1998). Those are homolog papers.

## Gaps

- Thin EBV-specific functional literature.
- Zinc-finger bounds are database features.
- Pipeline core envelope 44–525 is the 6XFA modeled set. HSV overlay n = 289, RMSD 1.69 Å.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0
- Didychuk et al. 2021. Elife 10:e62261. DOI 10.7554/elife.62261. PDB 6XFA.
- Pavlova et al. 2013. J Virol 87:2011–2022. DOI 10.1128/jvi.02533-12
- Gardner & Glaunsinger 2018. DOI 10.1128/jvi.00840-18. KSHV comparator only.
- Lamberti & Weller 1998. DOI 10.1128/jvi.72.3.2463-2473.1998. HSV comparator only.

PDB DOI: 10.2210/pdb6XFA/pdb.
