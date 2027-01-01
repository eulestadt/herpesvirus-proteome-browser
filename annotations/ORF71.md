# KSHV ORF71 / vFLIP literature annotation

Priority chain: KSHV GK18 ORF71 / vFLIP / K13, UniProt F5HEZ4, 188 aa (sequence version 1).
Homolog call: **none** versus EBV or HSV-1. Cellular FLIP / cFLIPS is a host analog, not a herpesvirus homolog edge.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF71 / vFLIP | F5HEZ4 | GK18 | 188 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for ORF71 lists only `kshv: ORF71`. `homologSource` is null.
- UniProt F5HEZ4 has no EBV or HSV-1 ortholog cross-reference.
- Cellular cFLIP similarity is host mimicry, not a reciprocal herpesvirus ortholog call.

Current trio JSON `ORF71.json`: `fit.core` is `[1, 188]` with note “No shared globular core — models are not overlaid.” That window is full-length vFLIP 1–188. The previous 3–122 window was a pLDDT island. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on F5HEZ4:

- UniProt DED1 2–74 and DED2 93–169, PROSITE-ProRule. These are database domain bounds.
- Guasparri, Wu & Cesarman 2006: TRAF-interacting motif PYQLT in DED2; P93 and Q95 required for TRAF2 binding and NF-κB; T97 dispensable. DOI 10.1038/sj.embor.7400580. PMID 16311516. Sequence PYQLT starts at residue 93 on F5HEZ4.
- Bagneris et al. 2008: crystal of vFLIP bound to IKKγ / NEMO (PDB 3CL3). DOI 10.1016/j.molcel.2008.04.029. PMID 18538660. RCSB maps vFLIP to UniProt Q76RF1; Q76RF1 sequence is identical to F5HEZ4. Construct 1–178. Gemmi on 3CL3 chain A: Cα 2–173, catalog match, residue 1 not modeled.
- Briggs et al. 2017: vFLIP–IKKγ stapled-peptide crystal (PDB 5LDE). UniProt maps F5HEZ4 1–188. DOI 10.1128/JVI.01170-17
- Bagneris et al. 2022: R12E vFLIP crystal (PDB 7PDJ). UniProt F5HEZ4 1–188. Mutation(s): Yes. DOI 10.1016/j.jbc.2022.102012. Gemmi: chains A, C, D, and F model catalog Met1; the only catalog mismatch is R12E. Chains C, D, and F also model author 0, a cloning serine that is not catalog residue 1.

Recommended overlay core for a later rebuild: none. The ordered island is the tandem DED fold. That island has no herpesvirus homolog to fit.

## Ligands

Experimental complexes only. Do not seat a docked pose.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 3CL3 | X-ray 3.20 Å | IKKγ / NEMO fragment | Bagneris 2008. UniProt Q76RF1, sequence-identical to F5HEZ4. Host partner, not a small-molecule ligand. |
| 5LDE | X-ray 3.38 Å | IKKγ stapled peptide | Briggs 2017. Fusion construct includes protein G. UniProt F5HEZ4 1–188. |
| 7PDJ | X-ray 4.20 Å | none | Bagneris 2022. R12E mutant. UniProt F5HEZ4 1–188. |

No nucleotide or small-molecule ligand is present in these entries.

## Sections (KSHV ORF71 numbering)

Ranges are inclusive on F5HEZ4. Homolog windows: none.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ncap | 1 | N-terminal methionine before DED1 | literature |
| ded1 | 2–74 | Death effector domain 1 | literature |
| r12 | 12 | R12 (nested in ded1) | literature |
| a57 | 57 | Ala57 IKKγ cleft mutant (nested in ded1) | literature |
| link | 75–92 | Linker between DED1 and DED2 | literature |
| ded2 | 93–169 | Death effector domain 2 | literature |
| pyqlt | 93–97 | TRAF motif PYQLT (nested in ded2) | literature |
| e104 | 104–108 | E104–R108 vFLIP–vFLIP patch (nested in ded2) | literature |
| ctail | 170–188 | C-terminal tail after DED2 | literature |

### ncap 1 — N-terminal methionine before DED1

function: UniProt chain starts at 1; DED1 starts at 2. Bagneris et al. 2008 construct is 1–178, but 3CL3 chain A Cα start at residue 2. Bagneris et al. 2022 PDB 7PDJ models catalog Met1 on chains A, C, D, and F. The deposit is the R12E mutant; residue 1 itself matches F5HEZ4. No published point mutant of residue 1 was read here.

homologNote: No homolog window.

### ded1 2–74 — Death effector domain 1

function: Bagneris et al. 2008 / PDB 3CL3: tandem DED fold; the IKKγ interface covers the front face of DED1. P54G reduced IKKγ pulldown; A57L was the most impaired cleft1 mutant; Y90F retained almost wild-type binding. Chaudhary et al. 1999: vFLIPs interact with TRAFs, RIP, NIK, and IKKs and modulate NF-κB. UniProt DED1 2–74. 3CL3 vFLIP sequence matches F5HEZ4 through residue 178. Live singleton `fit.core` is 1–188, not this DED cut.

homologNote: No homolog window. Do not overlay cellular cFLIP.

### r12 12 — R12 (nested)

function: Bagneris et al. 2022 crystal is the R12E mutant (PDB 7PDJ). The paper uses R12E to study vFLIP–IKKγ assemblies. Nested inside DED1.

homologNote: No homolog window.

### link 75–92 — Linker between DED1 and DED2

function: Residues between UniProt DED1 end 74 and DED2 start 93. No published point mutant of a named residue in 75–92 was read here.

homologNote: No homolog window.

### ded2 93–169 — Death effector domain 2

function: UniProt DED2 93–169. Guasparri et al. 2006 place the TRAF motif in DED2. 3CL3 maps the IKKγ interface on the vFLIP DED fold.

homologNote: No homolog window.

### pyqlt 93–97 — TRAF motif PYQLT (nested)

function: Sequence PYQLT. Guasparri et al. 2006: P93L or Q95R abolishes TRAF2 binding and NF-κB signaling; T97L does not. Motif is unique to KSHV vFLIP among the FLIP proteins they aligned.

homologNote: LMP1 PQQAT is an EBV TRAF motif, not this KSHV sequence.

### ctail 170–188 — C-terminal tail after DED2

function: UniProt DED2 ends at 169. 3CL3 construct ends at residue 178 of the Q76RF1 map. No published point mutant of 170–188 was read here.

homologNote: No homolog window.

## Whole-protein KSHV function

vFLIP activates classical and alternative NF-κB and supports survival of KSHV-infected lymphoma cells (Chaudhary et al. 1999; Guasparri et al. 2006; UniProt F5HEZ4). It binds IKKγ / NEMO and drives IKK activation (Bagneris et al. 2008; Bagneris et al. 2022). TRAF2 and TRAF3 are required for vFLIP NF-κB signaling (Guasparri et al. 2006). CADM1 is required for chronic NF-κB activation by vFLIP (Hunte et al. 2018).

## Gaps

- Homolog call is none.
- UniProt DED bounds are PROSITE predictions; crystals confirm the tandem DED fold but this pass did not re-cut helices from the PDB.
- 3CL3 maps to Q76RF1, sequence-identical to F5HEZ4.
- 7PDJ is R12E, not wild type.
- Pipeline core 1–188 is full-length vFLIP.
- Current trio JSON sections are UniProt seeds with empty function text. This file does not rewrite `public/data/trios/ORF71.json`.

## Citations

- Bagneris et al. 2008. Mol Cell 30:620–631. DOI 10.1016/j.molcel.2008.04.029. PMID 18538660. PDB 3CL3.
- Bagneris et al. 2022. J Biol Chem 298:102012. DOI 10.1016/j.jbc.2022.102012. PMID 35525271. PDB 7PDJ.
- Briggs et al. 2017. J Virol. DOI 10.1128/JVI.01170-17. PMID 28931678. PDB 5LDE.
- Chaudhary et al. 1999. Oncogene 18:5738–5746. DOI 10.1038/sj.onc.1202976. PMID 10523854.
- Glenn et al. 1999. J Virol 73:6953–6963. DOI 10.1128/jvi.73.8.6953-6963.1999. PMID 10400794.
- Guasparri, Wu & Cesarman 2006. EMBO Rep 7:114–119. DOI 10.1038/sj.embor.7400580. PMID 16311516.
- Hunte et al. 2018. PLoS Pathog 14:e1006968. DOI 10.1371/journal.ppat.1006968. PMID 29698475.

PDB DOIs: 10.2210/pdb3CL3/pdb; 10.2210/pdb5LDE/pdb; 10.2210/pdb7PDJ/pdb.
