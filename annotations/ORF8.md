# KSHV ORF8 literature annotation

Priority chain: KSHV GK18 ORF8 / gB, UniProt F5HB81, 845 aa (sequence version 1).
Homologs: EBV B95-8 BALF4, UniProt P03188, 857 aa; HSV-1 strain 17 UL27, UniProt P10211, 904 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same glycoprotein B ortholog set as BALF4.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF8 (gB) | F5HB81 | GK18 | 845 |
| EBV | BALF4 | P03188 | B95-8 | 857 |
| HSV-1 | UL27 | P10211 | 17 | 904 |

Sources: Zmasek et al. 2019 DAIO Table 2, Glycoprotein B_ABG.AbG = UL27 / BALF4 / ORF8, DOI 10.1016/j.virol.2019.01.005; Backovic et al. 2007, EBV and HHV-8 gB share 40% identity, DOI 10.1128/jvi.00758-07; UniProt F5HB81 recommended name Envelope glycoprotein B.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 42.8% id / 63.6% sim, n=818
- KSHV–HSV-1: 27.9% id / 47.2% sim, n=809

## Domain / core cut

Experimental structures on UniProt F5HB81:

- 8Y48, cryo-EM 3.26 Å, chains A/B/C = 1–653, Fang et al. 2025, DOI 10.1002/advs.202502231, PMID 40285648
- 9CU4, cryo-EM 3.30 Å, chains A/B/C = 54–687, D470P, Ito et al. 2025, DOI 10.1128/jvi.01533-24, PMID 39818969
- 9LLD, cryo-EM 3.60 Å, gB plus 2C4 Fab, Fang et al. 2025

Ito et al. 2025 domain schematic for KSHV gB 1–845:

- SP 1–53
- DI 54–317
- DII 318–408
- DIII 409–510
- DIV 511–676
- DV 677–845, then MPR, TM, cytoplasmic domain
- Furin marked near residue 448
- Map resolved 54–677; residues 1–53 and 409–447 lacked density
- Fusion-loop residues labeled T129, L128, Y125 and P211, Y214, W209
- Disulfides C157–C222, C85–C484, C68–C528, C550–C587, C315–C362
- Glycans observed at Asn 179, 254, 275, 355, 368, 372, 385, 599, 614, 628

Fang et al. 2025 numbered domains on the 8Y48 model spanning 53–653, with 411–453 unresolved:

- DI K103–P316
- DII H93–K102 and L317–T410
- DIII I72–Y92 and D454–C528
- DIV E53–S71 and I529–I618
- DV continues from DIV
- Native fusion loops LT128–129 and WFPGI209–213
- 8Y48 construct replaced those loops with HSV-1-like HR / RVEA and replaced furin RKRRS with GGSGG

The two papers use different domain bounds. Both are recorded. Section cuts follow Ito et al. 2025, with Fang bounds named in notes.

UniProt F5HB81: signal 1–26; chain 27–845; virion surface 27–732; TM 733–753; intravirion 754–845; fusion regions 124–130 and 208–216; disordered 29–57, 411–451, 802–845; MPR 678–730; internalization motif 830–833. UniProt signal 1–26 and Ito SP 1–53 are different cuts.

RGD motif: Wang, Akula, Sharma-Walia, Zeng & Chandran 2003 place RGD at aa 27–29. UniProt F5HB81 sequence is RGD at 27–29. D29A (RGD to RGA) abolished cell adhesion. DOI 10.1128/jvi.77.5.3131-3147.2003. PMID 12584338.

Garrigues, Rubinchikova, Dipersio & Rose 2008: integrin αVβ3 binds the KSHV gB RGD motif and functions as an entry receptor. DOI 10.1128/jvi.01673-07. PMID 18045938.

Pertel 2002: KSHV gB, gH, and gL mediate cell fusion; deleting the distal 58 aa of the cytoplasmic tail increased surface expression and 293T fusion. DOI 10.1128/jvi.76.9.4390-4400.2002. PMID 11932406.

Ito et al. 2025: D470P in the DIII central helix blocked gB incorporation into virions; the recombinant ectodomain still adopted the postfusion fold.

Recommended overlay core if KSHV is priority: ORF8 54–677, Ito et al. 2025 resolved ectodomain. Pipeline EBV core 42–679 is not a KSHV cut.

## Ligands

| PDB | Ligand | Notes |
| --- | --- | --- |
| 9CU4 | NAG; branched oligomannose | Ito et al. 2025. D470P. PDB DOI 10.2210/pdb9CU4/pdb. |
| 8Y48 | none on RCSB | Fang et al. 2025. SEQADV records fusion-loop and furin substitutions versus UniProt F5HB81, including L128H, T129R, W209R, F210V, P211E, G212A, I213T, and RKRRS 437–441 to GGSGG. RCSB polymer mutation field is empty; the substitutions are in SEQADV. PDB DOI 10.2210/pdb8Y48/pdb. |
| 9LLD | none on RCSB | 2C4 Fab complex. Fang et al. 2025. PDB DOI 10.2210/pdb9LLD/pdb. |

Do not seat integrin, heparan sulfate, or an EBV NAG on ORF8.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| sp | 1–53 | Signal peptide plus unresolved N-terminus (Ito) | literature |
| rgd | 27–29 | RGD integrin motif | literature |
| di | 54–317 | Domain I | literature |
| fl1 | 124–130 | Fusion-loop window 1 | literature |
| fl2 | 208–216 | Fusion-loop window 2 | literature |
| dii | 318–408 | Domain II | literature |
| furinloop | 409–447 | Unresolved DII–DIII linker | literature |
| furin | 437–441 | Furin motif RKRRS | literature |
| diii | 409–510 | Domain III | literature |
| d470 | 470 | D470, DIII hinge mutant | literature |
| div | 511–676 | Domain IV | literature |
| dv | 677–732 | Domain V through ectodomain end | literature |
| mpr | 678–730 | Membrane-proximal region | uniprot |
| tm | 733–753 | Transmembrane helix | uniprot |
| ctail | 754–845 | Cytoplasmic tail | literature |
| dtail | 788–845 | Distal 58 residues deleted by Pertel (nested) | literature |

### sp 1–53 and rgd 27–29

function: Ito et al. 2025: residues 1–53 unresolved; signal peptide 1–23 plus a Pro/Ser/Thr-rich stretch in that paper. UniProt signal is 1–26. Wang et al. 2003: RGD 27–29 mediates adhesion; RGA mutant does not. Garrigues et al. 2008: αVβ3 binds that RGD motif.

homologNote: EBV BALF4 and HSV-1 UL27 do not carry this RGD motif. Do not paste KSHV RGD onto the homologs.

### di 54–317, fl1 124–130, fl2 208–216

function: Ito et al. 2025 DI 54–317; fusion loops face the membrane in the postfusion trimer. UniProt fusion regions 124–130 and 208–216. Fang et al. 2025 native loops LT128–129 and WFPGI209–213. 8Y48 and the Fang construct do not contain the native hydrophobic loops.

homologNote: EBV WY112–113 / WLIW193–196 and HSV-1 W174 / Y179 / A261 are homolog mutagenesis papers.

### furinloop 409–447, furin 437–441, d470 470

function: Ito et al. 2025: 409–447 unresolved; furin near 448 on the schematic. UniProt F5HB81 sequence has RKRRS at 437–441. Fang methods print both RKRRS 437–441 and RKRRS 447–451; sequence and 8Y48 SEQADV support 437–441. D470P is the Ito virion-incorporation mutant.

homologNote: EBV furin motif is RRRRR 428–432. HSV-1 gB is generally uncleaved.

### dii, diii, div, dv, mpr, tm, ctail

function: Ito et al. 2025 domain bounds. Fang et al. 2025 2C4 binds DIV; contacts named include S563, S564, L566, T568. Pertel 2002 deleted the distal 58 aa of the cytoplasmic tail, which on F5HB81 is 788–845, and increased surface display. UniProt MPR 678–730 and TM 733–753 stay UniProt because no KSHV MPR or TM insertion scan was read.

homologNote: EBV Haan 2001 tail windows 802–816 and 817–841 are EBV results. MSA pairs KSHV 754–845 with EBV 754–857.

## Whole-protein KSHV function

UniProt F5HB81 FUNCTION: envelope spike; RGD binding to ITGAV–ITGB3; fusion with gH/gL. Pertel 2002: gB with gH/gL mediates fusion. Wang et al. 2003 and Garrigues et al. 2008: RGD–integrin entry/adhesion.

## Gaps

- Ito 2025 and Fang 2025 domain bounds differ.
- Fang methods furin numbering 437–441 versus 447–451.
- 8Y48 RCSB mutation field is empty despite SEQADV substitutions.
- No KSHV fusion-loop point-mutant paper equivalent to Backovic 2007 was read.
- Pipeline overlay is EBV-priority BALF4 42–679; HSV fit n = 306, RMSD 1.55 Å.
- UniProt F5HB81 does not list a furin SITE feature.

## Citations

- Backovic et al. 2007. J Virol 81:9596–9600. DOI 10.1128/jvi.00758-07. PMID 17553877.
- Fang et al. 2025. Adv Sci 12:e2502231. DOI 10.1002/advs.202502231. PMID 40285648. PDB 8Y48, 9LLD.
- Garrigues, Rubinchikova, Dipersio & Rose 2008. Integrin alphaVbeta3 binds to the RGD motif of glycoprotein B of Kaposi's sarcoma-associated herpesvirus and functions as an RGD-dependent entry receptor. J Virol 82:1570–1580. DOI 10.1128/jvi.01673-07. PMID 18045938.
- Ito, Zhen, Xie, Huang, Silva, Wu & Zhou 2025. J Virol 99:e01533-24. DOI 10.1128/jvi.01533-24. PMID 39818969. PDB 9CU4.
- Pertel 2002. J Virol 76:4390–4400. DOI 10.1128/jvi.76.9.4390-4400.2002. PMID 11932406.
- Wang, Akula, Sharma-Walia, Zeng & Chandran 2003. J Virol 77:3131–3147. DOI 10.1128/jvi.77.5.3131-3147.2003. PMID 12584338.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
