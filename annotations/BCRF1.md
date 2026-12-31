# EBV BCRF1 / vIL-10 literature annotation

Priority chain: EBV B95-8 BCRF1 / vIL-10, UniProt P03180, 170 aa.
Homolog call: **none** versus KSHV or HSV-1. Human IL-10 is a host cytokine analog, not a herpesvirus homolog edge.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

BCRF1 is EBV vIL-10. KSHV K2 is vIL-6 and is annotated on a separate page. Do not treat BCRF1 as the same protein as K2. UniProt P03180 caution: do not confuse BCRF1 with BcRF1.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BCRF1 / vIL-10 | P03180 | B95-8 | 170 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for BCRF1 lists only `ebv: BCRF1`. `homologSource` is null.
- Moore et al. 1990: BCRF1 is homologous to cytokine synthesis inhibitory factor / IL-10. That is host-cytokine homology. DOI 10.1126/science.2161559
- KSHV K2 encodes vIL-6, a different cytokine fold and a different receptor pair. K2 is not overlaid here.

Current trio JSON `BCRF1.json`: `fit.core` is `[27, 169]` with note “No shared globular core — models are not overlaid.” That window is a pLDDT island, not a crystal cut. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on P03180:

- UniProt: signal 1–23; mature chain 24–170; disulfides 27–119 and 73–125; N-glycan Asn127; coiled coil 97–145.
- Zdanov et al. 1997: crystal of vIL-10 (PDB 1VLK, 1.90 Å). The deposited chain matches P03180 26–170. DOI 10.1006/jmbi.1997.0990
- Yoon et al. 2005: vIL-10 bound to soluble IL-10R1 (PDB 1Y6M); A87I mutant complex (PDB 1Y6N). vIL-10 binds IL-10R1 with about 1000-fold lower affinity than cellular IL-10; Ala87 is a contact residue that differs from cellular IL-10. On P03180, residue 87 is Val, matching the 1Y6M wild-type chain. DOI 10.1016/j.str.2005.01.016. RCSB Mutation(s): Yes on 1Y6N.
- Zeidler et al. 1997: cellular and EBV IL-10 downregulate TAP1 in B lymphocytes. DOI 10.1182/blood.v90.6.2390

Recommended overlay core for a later rebuild: none. The ordered island is the mature cytokine 24–170. That island has no KSHV or HSV-1 homolog to fit.

## Ligands

Experimental complexes only. Do not seat a docked pose.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1VLK | X-ray 1.90 Å | none | Zdanov 1997. Sequence matches P03180 26–170. |
| 1Y6M | X-ray 2.80 Å | IL-10R1 | Yoon 2005. vIL-10 P03180. |
| 1Y6N | X-ray 2.70 Å | IL-10R1 | Yoon 2005. A87I mutant; RCSB Mutation(s): Yes. |

## Sections (EBV BCRF1 numbering)

Ranges are inclusive on P03180. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| sig | 1–23 | Signal peptide | uniprot |
| nmat | 24–26 | Mature N-terminus before the 1VLK chain | literature |
| helixA | 27–51 | Approach through the first helix and disulfides | literature |
| mid | 52–86 | Mid-chain helices before residue 87 | literature |
| v87 | 87 | Receptor-contact residue 87 | literature |
| coil | 88–145 | Coiled-coil / C-terminal helix bundle | literature |
| ctail | 146–170 | C-terminus after the UniProt coiled coil | predicted |

### sig 1–23 — Signal peptide

function: UniProt signal 1–23. Sequence ends LAPECGG. Mature chain starts at 24.

homologNote: No homolog window.

### nmat 24–26 — Mature N-terminus before the 1VLK chain

function: UniProt mature chain starts at 24 (TDQ). 1VLK starts at Gln26. Residues 24–25 are therefore outside that crystal chain.

homologNote: No homolog window.

### helixA 27–51 — Approach through the first helix and disulfides

function: UniProt disulfide Cys27–Cys119. Zdanov et al. 1997: vIL-10 is an intercalated dimer of two six-helix chains, as for cellular IL-10.

homologNote: No homolog window. Human IL-10 numbering is not pasted onto BCRF1.

### mid 52–86 — Mid-chain helices before residue 87

function: Holds helix A relative to residue 87. UniProt helix assignments sit in this window. No published point mutant of a named residue in 52–86 was read here beyond the Yoon receptor complex.

homologNote: No homolog window.

### v87 87 — Receptor-contact residue 87

function: Yoon et al. 2005: Ala87 of cellular IL-10 is replaced in vIL-10; the A87I mutant was crystallized with IL-10R1 (PDB 1Y6N). P03180 residue 87 is Val. The affinity difference versus cellular IL-10 is an EBV measurement.

homologNote: No homolog window. Do not paste this residue onto KSHV K2.

### coil 88–145 — Coiled-coil / C-terminal helix bundle

function: UniProt coiled coil 97–145; disulfide Cys73–Cys125; N-glycan Asn127. Zdanov 1VLK covers this bundle through residue 170.

homologNote: No homolog window.

### ctail 146–170 — C-terminus after the UniProt coiled coil

function: UniProt coiled coil ends at 145. 1VLK continues through 170. Zeidler et al. 1997 TAP1 downregulation is a whole-protein result.

homologNote: No homolog window. Confidence `predicted` for the 146 start; the crystal chain is literature.

## Whole-protein EBV function

BCRF1 is secreted vIL-10. It binds IL-10R1 with lower affinity than cellular IL-10 (Yoon et al. 2005) and downregulates TAP1 (Zeidler et al. 1997). It is not KSHV vIL-6.

## Gaps

- Homolog call is none. K2 is a different protein.
- Pipeline core 27–169 is a pLDDT island.
- 1Y6N is an A87I mutant.
- Current trio JSON sections are UniProt seeds with empty function text. This file does not rewrite `public/data/trios/BCRF1.json`.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0.
- Moore et al. 1990. Homology of cytokine synthesis inhibitory factor (IL-10) to the Epstein-Barr virus gene BCRFI. Science 248:1230–1234. DOI 10.1126/science.2161559. PMID 2161559.
- Yoon et al. 2005. Same structure, different function: crystal structure of the Epstein-Barr virus IL-10 bound to the soluble IL-10R1 chain. Structure 13:551–564. DOI 10.1016/j.str.2005.01.016. PMID 15837194. PDB 1Y6M, 1Y6N.
- Zdanov et al. 1997. Crystal structure of Epstein-Barr virus protein BCRF1, a homolog of cellular interleukin-10. J Mol Biol 268:460–467. DOI 10.1006/jmbi.1997.0990. PMID 9159483. PDB 1VLK.
- Zeidler et al. 1997. Downregulation of TAP1 in B lymphocytes by cellular and Epstein-Barr virus-encoded interleukin-10. Blood 90:2390–2397. DOI 10.1182/blood.v90.6.2390. PMID 9310490.

PDB DOIs: 10.2210/pdb1VLK/pdb; 10.2210/pdb1Y6M/pdb; 10.2210/pdb1Y6N/pdb.
