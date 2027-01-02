# EBV BARF1 literature annotation

Priority chain: EBV B95-8 BARF1, UniProt P03228, 221 aa.
Homolog call: **none**. BaRF1 (UniProt P0CAP6) is the RNR small subunit, a different EBV gene. Do not merge those two names.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. Human CSF-1 is a host ligand analog, not a herpesvirus homolog.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BARF1 | P03228 | B95-8 | 221 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for BARF1 lists only `ebv: BARF1`. `homologSource` is null.
- Strockbine et al. 1998: BARF1 is a soluble CSF-1 receptor homolog. That is host-receptor homology, not a KSHV or HSV-1 ortholog call. DOI 10.1128/jvi.72.5.4015-4021.1998

Current trio JSON `BARF1.json`: `fit` is null. Models are not overlaid. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on P03228:

- UniProt: signal 1–20; mature chain 21–221; Ig-like 1 21–120; Ig-like 2 124–220; N-glycan Asn95; disulfide 146–201.
- Tarbouriech et al. 2006: crystal of secreted BARF1, hexameric ring of three dimers (PDB 2CH8). DOI 10.1016/j.jmb.2006.03.056. UniProt maps chains A/B/C/D to 21–221.
- Elegheert et al. 2012: BARF1 binds the dimer interface of human CSF-1 with picomolar affinity, away from the CSF-1 receptor site, and locks CSF-1 in an inactive conformation (PDB 3UEZ, 4ADF, 4ADQ). DOI 10.1038/nsmb.2367. RCSB Mutation(s): Yes on 3UEZ.
- Strockbine et al. 1998: secreted BARF1 binds human CSF-1. DOI 10.1128/jvi.72.5.4015-4021.1998
- Wei & Ooka 1989: BARF1 transforming activity in rodent fibroblasts. DOI 10.1002/j.1460-2075.1989.tb08438.x

Recommended overlay core for a later rebuild: none. The ordered island is the secreted Ig-like ectodomain 21–221. That island has no KSHV or HSV-1 homolog to fit. Live trio JSON `fit` is null.

## Ligands

Experimental complexes only. Do not seat a docked pose. Platinum in 2CH8 is a crystallization additive, not a physiological ligand.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 2CH8 | X-ray 2.30 Å | none (apo hexamer) | Tarbouriech 2006. UniProt P03228 21–221. PT ion present. |
| 3UEZ | X-ray 3.41 Å | human CSF-1 | Elegheert 2012. BARF1 P03228. Mutation(s): Yes. |
| 4ADF | X-ray 4.40 Å | human CSF-1 | Same paper. Lower resolution. |
| 4ADQ | X-ray 4.50 Å | mouse CSF-1 | Same paper. Mouse cytokine, not a viral ligand. |

## Sections (EBV BARF1 numbering)

Ranges are inclusive on P03228. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| sig | 1–20 | Signal peptide | uniprot |
| mature | 21–221 | Mature secreted chain 21–221 (nested) | literature |
| ig1 | 21–120 | Ig-like domain 1 | literature |
| link | 121–123 | Linker between Ig-like domains | literature |
| ig2 | 124–220 | Ig-like domain 2 | literature |
| cys | 146–201 | Disulfide 146–201 (nested in ig2) | uniprot |
| ctail | 221 | C-terminal residue after Ig-like 2 | predicted |

### sig 1–20 — Signal peptide

function: UniProt signal 1–20. Strockbine et al. 1998 and Tarbouriech et al. 2006 treat BARF1 as a secreted protein. Crystal constructs start at the mature chain.

homologNote: No homolog window.

### ig1 21–120 — Ig-like domain 1

function: UniProt Ig-like 1 21–120. Tarbouriech et al. 2006: N-terminal Ig-like domain of the hexamer. Asn95 is the UniProt N-glycan. Nested literature row mature 21–221 covers this Ig-like domain. Live trio JSON `fit` is null.

homologNote: No homolog window. Human CSF1R Ig domains are host-receptor analogs, not an overlay.

### link 121–123 — Linker between Ig-like domains

function: UniProt places Ig-like 1 at 21–120 and Ig-like 2 at 124–220. Residues 121–123 sit between those annotated domains. Tarbouriech et al. 2006 PDB 2CH8 models the secreted hexamer. Gemmi 0.7.5 on the RCSB mmCIF: chain A author Cα 21–219, 188 residues, gap 162–172; residues 121–123 have Cα and match catalog P03228 VVK. Chains B–D also model 121–123. No published point mutant of 121–123 was read here. Confidence `literature` because those residues sit inside the measured crystal map.

homologNote: No homolog window.

### ig2 124–220 — Ig-like domain 2

function: UniProt Ig-like 2 124–220. Disulfide 146–201. Elegheert et al. 2012: BARF1 hexamer binds three CSF-1 dimers at the periphery of the toroid. Residue contacts of that interface were not re-cut from the 3.41 Å map in this pass.

homologNote: No homolog window.

### cys 146–201 — Disulfide 146–201 (nested)

function: UniProt disulfide 146–201. Sequence Cys146 and Cys201. Nested inside Ig-like 2.

homologNote: No homolog window. Confidence `uniprot`.

### ctail 221 — C-terminal residue after Ig-like 2

function: UniProt Ig-like 2 ends at 220. Residue 221 is Gln. Nested literature row mature 21–221 is the Tarbouriech et al. 2006 / PDB 2CH8 secreted chain and includes Gln221. No published point mutant of Gln221 was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein EBV function

BARF1 is a secreted hexameric decoy receptor for CSF-1 (Strockbine et al. 1998; Tarbouriech et al. 2006; Elegheert et al. 2012). It is expressed in nasopharyngeal carcinoma and EBV-associated gastric carcinoma (Seto et al. 2005). Wei & Ooka 1989 report transforming activity. BARF1 is not BaRF1.

## Gaps

- Homolog call is none.
- Trio JSON `fit` is null. Models are not overlaid.
- 3UEZ is marked Mutation(s): Yes on RCSB.
- CSF-1 contact residues were not remapped from 3UEZ in this pass.
- Current trio JSON sections are UniProt seeds with empty function text. This file does not rewrite `public/data/trios/BARF1.json`.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0.
- Elegheert et al. 2012. Allosteric competitive inactivation of hematopoietic CSF-1 signaling by the viral decoy receptor BARF1. Nat Struct Mol Biol 19:938–947. DOI 10.1038/nsmb.2367. PMID 22902366. PDB 3UEZ, 4ADF, 4ADQ.
- Seto et al. 2005. Epstein-Barr virus (EBV)-encoded BARF1 gene is expressed in nasopharyngeal carcinoma and EBV-associated gastric carcinoma. J Med Virol 76:82–88. DOI 10.1002/jmv.20327. PMID 15778977.
- Strockbine et al. 1998. The Epstein-Barr virus BARF1 gene encodes a novel, soluble colony-stimulating factor-1 receptor. J Virol 72:4015–4021. DOI 10.1128/jvi.72.5.4015-4021.1998. PMID 9557689.
- Tarbouriech et al. 2006. Structure of the Epstein-Barr virus oncogene BARF1. J Mol Biol 359:667–678. DOI 10.1016/j.jmb.2006.03.056. PMID 16647084. PDB 2CH8.
- Wei & Ooka 1989. A transforming function of the BARF1 gene encoded by Epstein-Barr virus. EMBO J 8:2897–2903. DOI 10.1002/j.1460-2075.1989.tb08438.x. PMID 2555151.

PDB DOIs: 10.2210/pdb2CH8/pdb; 10.2210/pdb3UEZ/pdb; 10.2210/pdb4ADF/pdb; 10.2210/pdb4ADQ/pdb.
