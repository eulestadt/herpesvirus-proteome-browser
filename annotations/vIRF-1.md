# KSHV vIRF-1 literature annotation

Priority chain: KSHV GK18 vIRF-1 / K9, UniProt F5HF68, 449 aa.
Homolog call: **none**. vIRF-2, vIRF-3, and vIRF-4 are other KSHV IRF-like proteins, not catalog homologs of vIRF-1.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | vIRF-1 | F5HF68 | GK18 | 449 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for vIRF-1 lists only `kshv: vIRF-1`. `homologSource` is null.
- Gao et al. 1997: K9 / vIRF is an IRF homolog. Host-family homology. DOI 10.1038/sj.onc.1201571

Current trio JSON `vIRF-1.json`: `fit.core` is `[252, 388]` with note “No shared globular core — models are not overlaid.” That window is a pLDDT island C-terminal to the DBD, not the crystal DBD cut. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false.

Published experimental cuts on F5HF68:

- UniProt: disordered 1–60; IRF tryptophan pentad / DNA-binding 89–195; propionyllysine 406 and 442.
- Hew et al. 2013: crystal of DBD 88–196 with DNA (PDB 4HLY, 1.48 Å). The deposited chain matches F5HF68 89–196 after the expression tag. Arg163 contacts DNA bases. Paper contacts listed as Arg164 and Arg171 do not match F5HF68 (M164, T171). DOI 10.1093/nar/gkt082
- Chavoshi et al. 2016: USP7 complex with vIRF-1 peptide SPGEGPSG (PDB 4YSI). UniProt maps the peptide to F5HF68 44–51. DOI 10.1074/jbc.m115.710632
- Lin et al. 2001: vIRF-1 blocks IRF-3 recruitment of CBP/p300. DOI 10.1038/sj.onc.1204163
- Zimring et al. 1998: vIRF represses IRF-1-mediated transcription. DOI 10.1128/jvi.72.1.701-707.1998

Recommended overlay core for a later rebuild: none. The ordered island is the DBD, approximately 89–195. Pipeline core 252–388 must not be labeled a paper cut.

## Ligands

Experimental complexes only.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 4HLY | X-ray 1.48 Å | DNA | Hew 2013. Sequence matches F5HF68 89–196. |
| 4YSI | X-ray 1.02 Å | vIRF-1 peptide 44–51 on USP7 | Chavoshi 2016. |

## Sections (KSHV vIRF-1 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–43 | Disordered N-terminus before USP7 peptide | uniprot |
| usp7 | 44–51 | USP7-binding peptide SPGEGPSG | literature |
| linker | 52–88 | Linker before the DBD | predicted |
| dbd | 89–195 | DNA-binding domain | literature |
| r163 | 163 | DNA-contact Arg163 (nested in dbd) | literature |
| mid | 196–405 | Mid-chain after DBD, including pipeline island | predicted |
| k406 | 406 | Propionyllysine 406 | literature |
| ctail | 407–441 | Approach to Lys442 | predicted |
| k442 | 442 | Propionyllysine 442 | literature |
| end | 443–449 | C-terminal residues | predicted |

### nterm 1–43 — Disordered N-terminus before USP7 peptide

function: UniProt disordered 1–60. No published point mutant of 1–43 was read here.

homologNote: No homolog window. Confidence `uniprot`.

### usp7 44–51 — USP7-binding peptide SPGEGPSG

function: Chavoshi et al. 2016 PDB 4YSI. Sequence on F5HF68 is SPGEGPSG.

homologNote: No homolog window. vIRF-4 USP7 peptide is vIRF-4 numbering (Lee et al. 2011) and is not superimposed.

### linker 52–88 — Linker before the DBD

function: Hew DBD construct starts at 88. No published point mutant of 52–88 was read here.

homologNote: No homolog window. Confidence `predicted`.

### dbd 89–195 — DNA-binding domain

function: UniProt IRF tryptophan pentad 89–195. Hew et al. 2013 winged HTH; isolated DBD binds DNA; full-length vIRF-1 did not in that thermal-shift assay.

homologNote: No homolog window. Do not paste vIRF-2 Arg82/Arg85 onto vIRF-1.

### r163 163 — DNA-contact Arg163 (nested)

function: Hew et al. 2013: Arg163 hydrogen-bonds DNA bases. F5HF68 residue 163 is Arg. Paper Arg164 and Arg171 are not Arg on F5HF68.

homologNote: No homolog window.

### mid 196–405 — Mid-chain after DBD, including pipeline island

function: Pipeline `fit.core` 252–388 sits here because of pLDDT, not a published domain. Lin et al. 2001 IRF-3/CBP block is a whole-protein result. No published point mutant of a named residue in 196–405 was read here.

homologNote: No homolog window. Confidence `predicted`.

### k406 406 — Propionyllysine 406

function: UniProt N6-propionyllysine 406; mutagenesis: strong loss of propionylation. Shi et al. 2023. DOI 10.1371/journal.ppat.1011324

homologNote: No homolog window.

### ctail 407–441 — Approach to Lys442

function: Holds Lys406 relative to Lys442. No published point mutant of 407–441 was read here.

homologNote: No homolog window. Confidence `predicted`.

### k442 442 — Propionyllysine 442

function: UniProt N6-propionyllysine 442; mutagenesis: strong loss of propionylation. Shi et al. 2023.

homologNote: No homolog window.

### end 443–449 — C-terminal residues

function: Chain ends at 449. No published point mutant of 443–449 was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

vIRF-1 represses interferon responses by blocking IRF-1 and IRF-3 transcription (Gao et al. 1997; Zimring et al. 1998; Lin et al. 2001). The isolated DBD binds DNA (Hew et al. 2013).

## Gaps

- Homolog call is none.
- Pipeline core 252–388 is a pLDDT island.
- Hew 2013 Arg164/Arg171 do not match F5HF68.
- Current trio JSON sections are UniProt seeds with empty function text.

## Citations

- Chavoshi et al. 2016. Identification of Kaposi sarcoma herpesvirus (KSHV) vIRF1 protein as a novel interaction partner of human deubiquitinase USP7. J Biol Chem 291:6281–6291. DOI 10.1074/jbc.m115.710632. PMID 26786098. PDB 4YSI.
- Gao et al. 1997. KSHV ORF K9 (vIRF) is an oncogene which inhibits the interferon signaling pathway. Oncogene 15:1979–1985. DOI 10.1038/sj.onc.1201571. PMID 9365244.
- Hew et al. 2013. The crystal structure of the DNA-binding domain of vIRF-1 from the oncogenic KSHV reveals a conserved fold for DNA binding and reinforces its role as a transcription factor. Nucleic Acids Res 41:4295–4306. DOI 10.1093/nar/gkt082. PMID 23435230. PDB 4HLY.
- Lee et al. 2011. Bilateral inhibition of HAUSP deubiquitinase by a viral interferon regulatory factor protein. Nat Struct Mol Biol 18:1336–1344. DOI 10.1038/nsmb.2142. vIRF-4 paper; analog comparison only.
- Lin et al. 2001. HHV-8 encoded vIRF-1 represses the interferon antiviral response by blocking IRF-3 recruitment of the CBP/p300 coactivators. Oncogene 20:800–811. DOI 10.1038/sj.onc.1204163. PMID 11314014.
- Shi et al. 2023. Immune evasion strategy involving propionylation by the KSHV interferon regulatory factor 1 (vIRF1). PLoS Pathog 19:e1011324. DOI 10.1371/journal.ppat.1011324. PMID 37023208.
- Zimring et al. 1998. Human herpesvirus 8 encodes an interferon regulatory factor (IRF) homolog that represses IRF-1-mediated transcription. J Virol 72:701–707. DOI 10.1128/jvi.72.1.701-707.1998. PMID 9420276.

PDB DOIs: 10.2210/pdb4HLY/pdb; 10.2210/pdb4YSI/pdb.
