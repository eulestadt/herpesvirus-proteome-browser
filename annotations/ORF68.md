# KSHV ORF68 — packaging protein UL32 homolog

Literature pass for the herpesvirus proteome browser. KSHV papers and KSHV numbering. EBV BFLF1 and HSV-1 UL32 are labeled homolog notes.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV, strain GK18 |
| Gene | ORF68 |
| UniProt | F5HF47, 467 aa, reviewed |
| Protein | Packaging protein UL32 homolog |
| Sequence source | UniProt F5HF47 |

UniProt FUNCTION: localization of capsids and transfer of newly replicated genomes to the packaging motor. Homopentameric ring. Disruption: DNA replication and late genes continue; infectious virions are not produced; DNA is not cleaved.

## Homolog call

Catalog homologs: EBV BFLF1 and HSV-1 UL32. MSA: ORF68 vs BFLF1 38.8% id / 55.7% sim, n=461; ORF68 vs UL32 27.9% id / 39.6% sim, n=452.

## Published domain / core cut

Gardner & Glaunsinger 2018: ORF68 is a DNA-binding protein required for genome cleavage and packaging. DOI 10.1128/jvi.00840-18

Didychuk et al. 2021: pentameric ring; zinc-binding residues required for stability. UniProt mutagenesis 52, 373, 415, 452: strong loss of stability. DOI 10.7554/elife.62261. UniProt F5HF47 lists no PDB. The EBV homolog structure is 6XFA; HSV-1 homolog structure is 9ZLY. Those are homolog structures, not ORF68 coordinates.

**Recommended overlay core:** the ORF68 pentamer body. Current EBV-priority fit uses BFLF1 envelope 44–525. This pass does not rewrite JSON.

## Ligands

No ORF68 PDB on UniProt F5HF47. Do not seat 6XFA zinc as an ORF68 crystal ligand.

## Sections (KSHV ORF68 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| zf1 | 52–136 | Zinc finger 1 | uniprot |
| c52 | 52 | Stability residue C52 | literature |
| body | 1–467 | Full-length pentamer chain | literature |
| c373 | 373 | Stability residue | literature |
| c415 | 415 | Stability residue | literature |
| c452 | 452 | Stability residue | literature |

### Whole-protein KSHV function

ORF68 binds DNA and is required for cleavage and packaging (Gardner 2018). Didychuk 2021: pentameric architecture shared with herpesvirus UL32-family proteins; zinc ligands required for stability.

## Gaps

- No ORF68 PDB on the catalog accession.
- Zinc-finger bounds are PROSITE.
- HSV overlay n = 289, RMSD 1.69 Å on the current BFLF1 fit.

## Citations

- Didychuk et al. 2021. Elife 10:e62261. DOI 10.7554/elife.62261
- Gardner & Glaunsinger 2018. J Virol 92:e00840-18. DOI 10.1128/jvi.00840-18
- Glenn et al. 1999. DOI 10.1128/jvi.73.8.6953-6963.1999
