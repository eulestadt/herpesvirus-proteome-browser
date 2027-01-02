# EBV BGLF1 — capsid vertex component 1

Literature pass for the herpesvirus proteome browser. EBV sentences stay on EBV papers and structures. KSHV ORF32 and HSV-1 UL17 are labeled homolog notes.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Gene | BGLF1 |
| UniProt | P03222, 507 aa, reviewed |
| Protein | Capsid vertex component 1 |
| Sequence source | UniProt P03222 |

UniProt FUNCTION: vertex-specific component required during DNA encapsidation. SUBUNIT: C-terminus interacts with CVC2 / BVRF1. Disordered 219–257.

## Homolog call

Catalog homologs: KSHV ORF32 and HSV-1 UL17.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BGLF1 | P03222 | B95-8 | 507 |
| KSHV | ORF32 | F5HB39 | GK18 | 454 |
| HSV-1 | UL17 | P10201 | 17 | 703 |

MAFFT: BGLF1 vs ORF32 28.6% id / 40.3% sim, n=434; BGLF1 vs UL17 26.7% id / 43.0% sim, n=472.

Current trio JSON `BGLF1.json`: `fit.core` is `[1, 504]`, KSHV n=196 RMSD 2.17 Å, HSV n=68 RMSD 1.16 Å. Nested literature rows nhelix, n125, anchor, helix, and cstrand have non-empty function text.

## Published domain / core cut

EBV capsid cryo-EM:

- Liu et al. 2020: PDB 6W2D (4.00 Å) and 6W2E (4.40 Å); BGLF1 chain v = 1–507. RCSB maps entity 2 to P03222. DOI 10.1038/s41564-020-0758-1
- Li et al. 2020: PDB 7BQX (4.20 Å) and 7BR7 (4.30 Å); BGLF1 chain C = 1–507. RCSB maps to P03222. Printed domain pieces a.a. 1–125, 275–288, 333–396, 397–504, and N-terminal helix 1–10. Paper also printed 289–315; that piece was not ranked by the re-verify and was not landed. DOI 10.1038/s41422-020-0363-0

Johannsen et al. 2004 detected BGLF1 in purified EBV particles. DOI 10.1073/pnas.0407320101

No dedicated EBV BGLF1 mutagenesis paper was read here. Dedicated CVSC biochemistry is richer for HSV-1 UL17.

Live overlay core is BGLF1 envelope 1–504 from PDB 7BQX chain C. Unmodeled gaps are omitted from the Kabsch fit.

## Ligands

None on the BGLF1 chains.

## Sections (EBV BGLF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| full | 1–507 | Full-length capsid chain | literature |
| nhelix | 1–10 | N-terminal helix 1–10 (nested) | literature |
| n125 | 1–125 | N-terminal β-strand-rich domain 1–125 (nested) | literature |
| gly | 219–257 | Glycine-rich disordered stretch | uniprot |
| anchor | 275–288 | Triplex Ta anchor domain 275–288 (nested) | literature |
| helix | 333–396 | Central helix-rich domain 333–396 (nested) | literature |
| cstrand | 397–504 | C-terminal β-strand-rich domain 397–504 (nested) | literature |

### Whole-protein EBV function

BGLF1 is the EBV CVC1 / UL17 homolog, present at capsid vertices in the 2020 cryo-EM structures and in purified virions (Johannsen 2004). UniProt assigns the encapsidation role by family membership. EBV-specific residue mutants were not found in this pass.

## Gaps

- Thin EBV-specific functional literature beyond capsid structures and virion proteomics.
- Live overlay core envelope 1–504. HSV overlay n = 68, RMSD 1.16 Å. Nested Li et al. 2020 rows did not change that core.
- HSV-1 UL17 domain language (front barrel, extended helix 241–266) is HSV numbering and is not copied onto BGLF1.
- Li et al. 2020 also printed BGLF1 a.a. 289–315. That piece was not ranked by the independent re-verify and was not landed.

## Citations

- Baer et al. 1984. DOI 10.1038/310207a0
- Johannsen et al. 2004. Proc Natl Acad Sci USA 101:16286–16291. DOI 10.1073/pnas.0407320101
- Li et al. 2020. Cell Res 30:873–884. DOI 10.1038/s41422-020-0363-0. PDB 7BQX, 7BR7.
- Liu et al. 2020. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PDB 6W2D, 6W2E.
- Dai & Zhou 2018. DOI 10.1126/science.aao7298. HSV comparator only.
