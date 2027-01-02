# EBV BLLF1 / gp350 literature annotation

Priority chain: EBV B95-8 BLLF1 / gp350, UniProt P03200, 907 aa (sequence version 1).
Homolog call: **none**. gp350 is EBV-unique in this catalog. No KSHV or HSV-1 overlay.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BLLF1 / gp350 | P03200 | B95-8 | 907 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for BLLF1 lists only `ebv: BLLF1`. `homologSource` is null.
- Rebuild prompt lists BLLF1 as EBV-unique.
- Spec §7.2: unique genes ship with one chain.

Current trio JSON `BLLF1.json`: `fit` is null; one EBV chain; literature rows with non-empty function text, including the Tanner VE, amino-terminal 470, and codon-863 truncation rows. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on gp350:

- Beisel et al. 1985: gp350 and gp220 are encoded by the same gene; gp220 lacks an internal segment. DOI 10.1128/jvi.54.3.665-674.1985. UniProt alternative sequence: isoform GP220 lacks 502–750.
- Szakonyi et al. 2006: crystal of the N-terminal 470 residues (PDB 2H6O). Three β-barrel domains: D1 4–153, D2 165–305, D3 317–426, joined by 11-residue linkers. Glycans shield all but one surface; that glycan-free surface is the CR2-binding site. DOI 10.1038/nsmb1161. PMID 17072314. RCSB maps 2H6O to UniProt Q9QP87, not P03200. P03200 residue 21 is Glu; Q9QP87 residue 21 is Asp. Young et al. 2008 note the same crystal-versus-construct numbering difference.
- Young et al. 2008: CR2-binding surface includes E21, D22, Y151, E155, I160, W162, D208, E210, D296 on their gp350 numbering. DOI 10.1128/jvi.01673-08. UniProt P03200 mutagenesis records the same residue numbers.
- Joyce et al. 2025: crystals of P03200 gp350 1–425 with CR2 or antibodies (PDB 8SGN, 8SIC, 8SM0, 8SM1). DOI 10.1016/j.immuni.2025.01.010. PMID 39909035.
- UniProt P03200: virion-surface 1–860; TM 861–881; intravirion 882–907; disordered 423–830.

Recommended overlay core for a later rebuild: none. The ordered island is the N-terminal ectodomain, approximately 1–470. That island has no herpesvirus homolog to fit.

## Ligands

Experimental complexes only. Do not seat a docked pose. NAG is an experimental glycan on the listed crystals. EDO, TRS, GOL, SO4, and ZN are crystallization additives or ions, not physiological ligands.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 2H6O | X-ray 3.50 Å | none modeled | Szakonyi 2006. UniProt Q9QP87 1–470. No non-polymer entity on the RCSB record. |
| 8SGN | X-ray 2.20 Å | Fab Cy651H02 + NAG | Joyce et al. 2025. UniProt P03200 1–425. |
| 8SIC | X-ray 2.76 Å | Fab Cy137C02 + NAG | Joyce et al. 2025. UniProt P03200 1–425. |
| 8SM0 | X-ray 1.68 Å | CR2 SCR1–2 + NAG | Joyce et al. 2025. CR2 is the host receptor. UniProt P03200 1–425. |
| 8SM1 | X-ray 3.29 Å | Fab 769A9 + NAG | Joyce et al. 2025. UniProt P03200 1–425. |
| 8ZNI | cryo-EM 3.29 Å | CR2 + NAG | Sun 2025. DOI 10.1016/j.celrep.2024.115168. PMID 39792550. gp350 chain maps UniProt Q3KST4, not P03200. |
| 9MA0 | cryo-EM 3.33 Å | Fab 4A11 | RCSB primary citation: Ma & Sun, no DOI/PMID on the entry record. UniProt P03200 1–470. |
| 9MA7 | cryo-EM 3.14 Å | Fabs 1A12, 1H5, 2E9 | Same deposition authors; no DOI/PMID on the entry record. UniProt P03200 1–470. |

CR2 is the physiological receptor of the N-terminal ectodomain. Antibodies are experimental binders.

## Sections (EBV gp350 numbering)

Ranges are inclusive on P03200. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| n470 | 1–470 | Amino-terminal 470 ligand window | literature |
| d1 | 4–153 | β-barrel domain 1 | literature |
| ve | 28–29 | VE deletion 28–29 | literature |
| cr2 | 21–296 | CR2-binding surface residues spanning D1–D2 | literature |
| link1 | 154–164 | Linker 1 | literature |
| d2 | 165–305 | β-barrel domain 2 | literature |
| link2 | 306–316 | Linker 2 | literature |
| d3 | 317–426 | β-barrel domain 3 | literature |
| stalk | 427–860 | Membrane-proximal ectodomain / disordered stalk | uniprot |
| gp220 | 502–750 | Segment absent from gp220 | literature |
| tm | 861–881 | Transmembrane helix | uniprot |
| a863 | 863 | Truncation after codon 863 | literature |
| ctail | 882–907 | Intravirion C-terminus | uniprot |

### n470 1–470, ve 28–29, and a863

function: Tanner, Whang, Sample, Sears & Kieff 1988, B95-8: deletion of amino acids 28 and 29 (VE) inactivated CR2 ligand activity. Catalog 28–29 is VE. The amino-terminal 470 amino acids contain the key ligand domain; 72A1 and Bos-1 epitopes lie in 1–470. gp350A terminates after codon 863, the second codon of the transmembrane domain; the 863-aa protein is secreted and still binds CR2. Catalog residue 863 is V; length is 907. UniProt TM 861–881 is not a Tanner cut.

homologNote: No homolog window.

### d1 4–153 — β-barrel domain 1

function: Szakonyi et al. 2006 / Young et al. 2008: D1 residues 4–153. Young et al. 2008: E21A, D22A, and Y151A decrease CR2 binding. UniProt mutagenesis: E21 40% loss, D22 complete loss, Y151 complete loss of CR2 interaction.

homologNote: No homolog window.

### cr2 21–296 — CR2-binding surface residues spanning D1–D2

function: Young et al. 2008: charged CR2 contacts E21, D22, E155, D208, E210, D296; non-charge contacts Y151, I160, W162. UniProt also records E201, D215. Nested across D1, linker 1, and D2. Szakonyi et al. 2006: the glycan-free face is the receptor site; deglycosylated gp350 still binds CR2.

homologNote: No homolog window.

### link1 154–164 — Linker 1

function: Young et al. 2008: 11-residue linker 154–164. I160 and W162 sit in this linker and contribute to CR2 binding.

homologNote: No homolog window.

### d2 165–305 — β-barrel domain 2

function: Szakonyi et al. 2006 / Young et al. 2008: D2 residues 165–305. CR2 contacts D208, E210, D215, D296 fall in or at the edge of this domain.

homologNote: No homolog window.

### link2 306–316 — Linker 2

function: Young et al. 2008: second 11-residue linker. No published point mutant of a named residue in 306–316 was read here.

homologNote: No homolog window.

### d3 317–426 — β-barrel domain 3

function: Szakonyi et al. 2006 / Young et al. 2008: D3 residues 317–426. Joyce et al. 2025 crystals of P03200 cover 1–425. UniProt disordered region starts at 423.

homologNote: No homolog window.

### stalk 427–860 — Membrane-proximal ectodomain / disordered stalk

function: UniProt disordered 423–830 and virion-surface domain through 860. No crystal of this stalk was found in this pass. Holds the N-terminal receptor domain relative to the TM helix. Confidence `uniprot` for the disorder bounds.

homologNote: No homolog window.

### gp220 502–750 — Segment absent from gp220

function: UniProt alternative sequence: isoform GP220 lacks 502–750. Beisel et al. 1985: gp350 and gp220 arise from the same gene by splicing.

homologNote: No homolog window.

### tm 861–881 — Transmembrane helix

function: UniProt TM 861–881. Johannsen et al. 2004 identify gp350 among purified EBV virion proteins. DOI 10.1073/pnas.0407320101.

homologNote: No homolog window.

### ctail 882–907 — Intravirion C-terminus

function: UniProt topological domain 882–907, intravirion. No published point mutant of a named residue in 882–907 was read here.

homologNote: No homolog window.

## Whole-protein EBV function

gp350 is the major EBV envelope glycoprotein that attaches virions to B cells by binding CR2 / CD21 (Beisel et al. 1985; Szakonyi et al. 2006; Young et al. 2008). Attachment facilitates gp42–HLA class II engagement and membrane fusion (UniProt P03200 function line, citing the CR2 literature). gp350 is heavily glycosylated (Morgan et al. 1984; UniProt lists 37 N-linked sites). Joyce et al. 2025 and Sun et al. 2025 provide receptor and antibody structures.

## Gaps

- Homolog call is none.
- 2H6O maps to UniProt Q9QP87, not P03200. Residue 21 differs (D versus E).
- 8ZNI maps to UniProt Q3KST4, not P03200.
- 9MA0 and 9MA7 have no DOI or PMID on the RCSB records used here.
- 2H6O has no modeled glycans on the RCSB record, although the paper discusses glycan shielding.
- Live trio JSON now carries the Tanner VE, amino-terminal 470, and codon-863 truncation rows.
- Stalk 427–860 has no experimental structure in this pass.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Beisel, Tanner, Matsuo et al. 1985. J Virol 54:665–674. DOI 10.1128/jvi.54.3.665-674.1985. PMID 2987520.
- Johannsen et al. 2004. Proc Natl Acad Sci USA. DOI 10.1073/pnas.0407320101. PMID 15534216.
- Joyce et al. 2025. Immunity. DOI 10.1016/j.immuni.2025.01.010. PMID 39909035. PDB 8SGN, 8SIC, 8SM0, 8SM1.
- Morgan et al. 1984. J Gen Virol 65:397–. DOI 10.1099/0022-1317-65-2-397. PMID 6319581.
- Sun et al. 2025. Cell Rep. DOI 10.1016/j.celrep.2024.115168. PMID 39792550. PDB 8ZNI.
- Szakonyi et al. 2006. Nat Struct Mol Biol 13:996–1001. DOI 10.1038/nsmb1161. PMID 17072314. PDB 2H6O.
- Tanner, Whang, Sample, Sears & Kieff 1988. J Virol 62:4452–4464. DOI 10.1128/jvi.62.12.4452-4464.1988. PMID 2460635.
- Young et al. 2008. J Virol. DOI 10.1128/jvi.01673-08. PMID 18786993.

PDB DOIs: 10.2210/pdb2H6O/pdb; 10.2210/pdb8SGN/pdb; 10.2210/pdb8SIC/pdb; 10.2210/pdb8SM0/pdb; 10.2210/pdb8SM1/pdb; 10.2210/pdb8ZNI/pdb; 10.2210/pdb9MA0/pdb; 10.2210/pdb9MA7/pdb.
