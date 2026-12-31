# KSHV vIRF-4 literature annotation

Priority chain: KSHV GK18 vIRF-4, UniProt Q2HR73, 911 aa.
Homolog call: **none**. Other KSHV vIRFs are not catalog homologs of vIRF-4.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | vIRF-4 | Q2HR73 | GK18 | 911 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` for vIRF-4 lists only `kshv: vIRF-4`. `homologSource` is null.

Current trio JSON `vIRF-4.json`: `fit.core` is `[779, 869]` with note “No shared globular core — models are not overlaid.” That window is a pLDDT island, not a published domain cut. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false.

Published experimental cuts on Q2HR73:

- UniProt: IRF tryptophan pentad 7–114; disordered 147–184, 211–302, 494–537, 681–727.
- Lee et al. 2011: vIRF-4 peptide binds HAUSP/USP7 TRAF domain (PDB 2XXN). UniProt maps the peptide to Q2HR73 202–216. Sequence on Q2HR73 is SVWIPVNEGASTSGM. DOI 10.1038/nsmb.2142
- Lee et al. 2009: vIRF-4 targets MDM2 to deregulate p53. DOI 10.1128/jvi.02353-08
- Lee et al. 2014: vIRF-4 modulates cellular gene expression and accelerates lytic gene induction. DOI 10.1128/jvi.02106-13
- Hwang et al. 2017: vIRF-4 binds IRF7 and inhibits IFN-α production. DOI 10.1016/j.bbrc.2017.03.101

Recommended overlay core for a later rebuild: none. Pipeline island 779–869 is pLDDT, not a paper cut.

## Ligands

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 2XXN | X-ray 1.60 Å | vIRF-4 peptide 202–216 on USP7 | Lee 2011. UniProt Q2HR73. |

## Sections (KSHV vIRF-4 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| dbd | 1–114 | N-terminal IRF-like pentad / DBD window | uniprot |
| linker | 115–201 | Linker before the USP7 peptide | predicted |
| usp7 | 202–216 | USP7 / HAUSP peptide | literature |
| body | 217–778 | Central body, including disordered stretches | uniprot |
| island | 779–869 | C-terminal pLDDT island | predicted |
| ctail | 870–911 | C-terminal tail | predicted |

### dbd 1–114 — N-terminal IRF-like pentad / DBD window

function: UniProt DNA-binding / IRF pentad 7–114. No vIRF-4 DBD crystal was found. Confidence `uniprot` for the bounds.

homologNote: No homolog window. Do not paste vIRF-1 or vIRF-2 DBD crystals onto vIRF-4.

### linker 115–201 — Linker before the USP7 peptide

function: Holds the pentad relative to the USP7 peptide. UniProt disordered 147–184 sits in this window. No published point mutant of 115–201 was read here.

homologNote: No homolog window. Confidence `predicted`.

### usp7 202–216 — USP7 / HAUSP peptide

function: Lee et al. 2011 PDB 2XXN; UniProt map 202–216. Sequence SVWIPVNEGASTSGM.

homologNote: No homolog window. vIRF-1 USP7 peptide 44–51 is vIRF-1 numbering and is not superimposed.

### body 217–778 — Central body, including disordered stretches

function: UniProt disordered 211–302, 494–537, 681–727. Lee et al. 2009 MDM2/p53 and Hwang et al. 2017 IRF7 binding are whole-protein results. No published point mutant of a named residue in 217–778 was read here.

homologNote: No homolog window. Confidence `uniprot` for the disordered bounds.

### island 779–869 — C-terminal pLDDT island

function: Pipeline `fit.core` 779–869. No published domain cut names this window.

homologNote: No homolog window. Confidence `predicted`.

### ctail 870–911 — C-terminal tail

function: Chain ends at 911. No published point mutant of 870–911 was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

vIRF-4 binds USP7, MDM2, and IRF7 and modulates p53 and interferon responses (Lee et al. 2009; Lee et al. 2011; Hwang et al. 2017).

## Gaps

- Homolog call is none.
- No full-chain experimental structure.
- Pipeline core 779–869 is a pLDDT island.
- Current trio JSON sections are UniProt seeds with empty function text.

## Citations

- Hwang et al. 2017. KSHV-encoded viral interferon regulatory factor 4 (vIRF4) interacts with IRF7 and inhibits interferon alpha production. Biochem Biophys Res Commun 486:700–705. DOI 10.1016/j.bbrc.2017.03.101. PMID 28342865.
- Lee et al. 2009. Kaposi's sarcoma-associated herpesvirus viral interferon regulatory factor 4 targets MDM2 to deregulate the p53 tumor suppressor pathway. J Virol 83:6739–6747. DOI 10.1128/jvi.02353-08. PMID 19369353.
- Lee et al. 2011. Bilateral inhibition of HAUSP deubiquitinase by a viral interferon regulatory factor protein. Nat Struct Mol Biol 18:1336–1344. DOI 10.1038/nsmb.2142. PMID 22056774. PDB 2XXN.
- Lee et al. 2014. Kaposi's sarcoma-associated herpesvirus viral interferon regulatory factor 4 (vIRF4) targets expression of cellular IRF4 and the Myc gene to facilitate lytic replication. J Virol 88:2183–2194. DOI 10.1128/jvi.02106-13. PMID 24335298.

PDB DOI: 10.2210/pdb2XXN/pdb.
