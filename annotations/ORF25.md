# KSHV ORF25 literature annotation

Priority chain: KSHV GK18 ORF25 / MCP, UniProt Q2HRA7, 1376 aa (sequence version 1).
Homologs: EBV B95-8 BcLF1, UniProt P03226, 1381 aa; HSV-1 strain 17 UL19, UniProt P06491, 1374 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same major-capsid-protein ortholog set as BcLF1.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF25 | Q2HRA7 | GK18 | 1376 |
| EBV | BcLF1 | P03226 | B95-8 | 1381 |
| HSV-1 | UL19 (VP5) | P06491 | 17 | 1374 |

Sources: Zmasek et al. 2019 DAIO Table 2, Major capsid protein_ABG = UL19 / BcLF1 / ORF25, DOI 10.1016/j.virol.2019.01.005; Wu et al. 2000, ORF25 homologous to HSV-1 VP5, DOI 10.1128/jvi.74.20.9646-9654.2000; UniProt Q2HRA7 recommended name Major capsid protein.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 56.7% id / 74.0% sim, n=1375
- KSHV–HSV-1: 30.4% id / 47.3% sim, n=1321

Wu et al. 2000: ORF25 and VP5 CLUSTALW identity 25%; LALIGN 30.2% identity / 59.7% similarity.

## Domain / core cut

Experimental structures of GK18 ORF25 on UniProt Q2HRA7: PDB 6PPB (4.30 Å), 6PPD (3.70 Å), 6PPH (3.80 Å), Gong et al. 2019, DOI 10.1016/j.cell.2019.07.035, PMID 31447177. RCSB nonpolymer and branched counts are 0.

Dai et al. 2018 capsid model PDB 6B43 maps MCP to UniProt D0UZN7, not Q2HRA7. 6B43 is the structure paper for the domain description below; it is a different UniProt accession from the catalog GK18 entry. DOI 10.1038/nature25438. PMID 29342139.

Published KSHV cuts from Dai et al. 2018:

- MCP is 1376 aa, L-shaped, tower plus floor. Tower: upper, channel, buttress. Floor: Johnson fold, helix-hairpin, dimerization, N-lasso. The paper does not print a full residue table for every domain.
- N-terminal 60 residues encompass the N-lasso. ΔN8 retained titre; ΔN16 reduced titre 98.7%; ΔN32, ΔN40, and ΔN60 abolished detectable virions; ΔN40 abolished capsid assembly.
- MCPud construct used for SCP pulldown: aa 478–1033.
- Helix 763–778 borders the SCP stem-helix groove.
- Tyr774, Val839, Phe840, and Leu883 are named MCP residues in the SCP contact. Hydrophilic substitution of that hydrophobic set on MCPud 478–1033 abolished SCP co-immunoprecipitation.
- Hexon MCP model: aa 1–1141 and 1164–1376 (1142–1163 not in that model list).
- Extended Data: N-terminal segment 1–186 includes N-lasso, N-arm, E-loop, and spine helix.
- Cys443–Cys1231 disulfide across neighbouring MCPs secures the hexon channel wall.
- Hexon channel constricted to 14 Å at the channel domain.

Wu et al. 2000: 24 Å cryo-EM of the HHV-8 capsid; pentons and hexons inferred to be ORF25 pentamers and hexamers by homology to HSV-1 VP5. No atomic model.

UniProt Q2HRA7: chain 1–1376; no domain or mutagenesis features on the REST record.

Recommended overlay core if KSHV is priority: ORF25 478–1033, labeled Dai et al. 2018 MCPud construct, not a crystal domain table. Do not copy EBV Liu 2020 bounds onto KSHV as if they were KSHV paper cuts.

## Ligands

None. 6PPB, 6PPD, 6PPH, and 6B43 report no nonpolymer or branched entities. Do not seat DNA or SCP peptides as ORF25 ligands.

## Sections (KSHV numbering)

KSHV paper cuts are used where Dai et al. 2018 named residues. Remaining windows are MSA maps of the Liu et al. 2020 EBV cuts and are labeled `predicted`. Stretches that neither a Dai residue cut nor those MSA maps cover are listed as predicted remainders, not as paper cuts.

This table is written to `segmentsByPriority.kshv` on `BcLF1.json`. The EBV primary table is unchanged. Live KSHV N-lasso is 1–60, not the MSA map 1–58 of EBV 1–60.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nlasso | 1–60 | N-lasso window used for truncation | literature |
| narm | 1–186 | N-terminal floor segment in Extended Data Fig. 7 | literature |
| mcpud | 478–1033 | Upper-domain construct | literature |
| scpgroove | 763–778 | Helix bordering the SCP groove | literature |
| y774 | 774 | Tyr774, SCP contact | literature |
| v839 | 839 | Val839, SCP contact | literature |
| f840 | 840 | Phe840, SCP contact | literature |
| l883 | 883 | Leu883, SCP contact | literature |
| cys443 | 443 | Cys443, hexon-channel disulfide | literature |
| cys1231 | 1231 | Cys1231, partner of Cys443 | literature |
| gap | 1142–1163 | Residues omitted from the 6B43 hexon MCP model list | literature |
| jfold_map | 59–187 | Johnson-fold map of EBV 61–189 | predicted |
| floor_gap | 188–290 | Floor stretch without a Dai residue cut | predicted |
| dimer_map | 291–369 | Dimerization map of EBV 295–374 | predicted |
| jfold3_gap | 370–405 | Johnson-fold stretch without a Dai residue cut | predicted |
| channel_map | 406–477 | Channel map of EBV 411–483 | predicted |
| tower_gap | 1034–1113 | Tower stretch without a Dai residue cut | predicted |
| buttress_map | 1114–1323 | Buttress map of EBV 1120–1328 | predicted |
| ctail | 1324–1376 | C-terminal channel map of EBV 1329–1381 | predicted |

narm 1–186 overlaps nlasso 1–60.

### nlasso 1–60 — N-lasso window used for truncation

function: Dai et al. 2018: the N-terminal 60 residues encompass the N-lasso. Serial truncation is summarized in Domain / core cut. Type III floor interaction is N-lasso lashing around a neighbouring N-arm and E-loop. Penton MCP N-termini are flexible and do not lash.

homologNote: MSA pairs KSHV 1–60 with EBV 1–62. EBV N-lasso bounds are Liu 2020 1–60 and Li 2020 1–61. HSV-1 N-lasso 1–50 is Dai & Zhou 2018.

### narm 1–186 — N-terminal floor segment

function: Dai et al. 2018 Extended Data Fig. 7: aa 1–186 include N-lasso, N-arm, E-loop, and spine helix. No residue-level split of those four elements was printed in the main text read here.

homologNote: Do not paste EBV Johnson-fold 61–189 onto this KSHV 1–186 window. The windows overlap but are not the same cut.

### mcpud 478–1033 — Upper-domain construct

function: Dai et al. 2018 co-immunoprecipitated SCP-Flag with MCPud 478–1033. Helix 763–778 borders the SCP groove. KSHV SCP crosslinks neighbouring MCPs in the hexon.

homologNote: MSA pairs KSHV 478–1033 with EBV 484–1039. EBV upper domain Liu 2020 is 484–1042. Bowman 2003 HSV-1 VP5ud is 451–1054.

### scpgroove 763–778 — Helix bordering the SCP groove

function: Dai et al. 2018: KSHV helix 763–778 borders the groove that binds the SCP stem helix. The corresponding HSV-1 stretch 767–781 is a loop. Tyr774 on this helix is named separately.

homologNote: This helix/loop difference is a KSHV–HSV-1 comparison in the KSHV paper. No EBV residue was named for that groove in Liu 2020 main text read here.

### y774 774, v839 839, f840 840, l883 883 — SCP-contact residues

function: Dai et al. 2018 named Tyr774, Val839, Phe840, and Leu883 as hydrophobic MCP residues that contact SCP. Phe840 inserts into an SCP pocket formed by SCP Leu15, Leu24, Val25, Leu49, Leu52, and Ile53. Tyr774 stacks with SCP Phe51. Hydrophilic substitution of the named hydrophobic set on MCPud 478–1033 abolished SCP co-immunoprecipitation; three control substitutions away from SCP did not. Catalog Q2HRA7 residues are Y774, V839, F840, and L883.

homologNote: MSA pairs KSHV 774 with EBV 780; KSHV 839 with EBV 845 and HSV 846; KSHV 840 with EBV 846 and HSV 847; KSHV 883 with EBV 889 and HSV 890. Those homolog residues were not mutated in Dai et al. 2018. Do not copy the KSHV numbers onto BcLF1 or UL19.

### cys443 443 and cys1231 1231 — Hexon-channel disulfide

function: Dai et al. 2018: six disulfides between Cys443 and Cys1231 of neighbouring MCPs secure the hexon channel wall. UniProt Q2HRA7 sequence has Cys at 443 and 1231.

homologNote: No EBV or HSV-1 paper read here reported the equivalent cysteine pair as a tested disulfide.

### gap 1142–1163 — Residues omitted from the hexon model list

function: Dai et al. 2018 hexon MCP model is aa 1–1141 and 1164–1376. Residues 1142–1163 are absent from that list. The paper does not assign a function to the omitted stretch in the text read here.

homologNote: This is a KSHV model-coverage gap, not an EBV deletion.

### jfold_map, dimer_map, channel_map, buttress_map, ctail

function: Dai et al. 2018 name these domains without a complete KSHV residue table in the text read here. The ranges in the section table are MSA maps of Liu et al. 2020 EBV cuts. Confidence `predicted`.

homologNote: EBV bounds stay on BcLF1.md. HSV-1 numbered domains stay on UL19.md.

### floor_gap 188–290, jfold3_gap 370–405, tower_gap 1034–1113

function: Dai et al. 2018 did not publish a complete numbered domain table in the main text read here. This stretch is not a Dai residue cut.

homologNote: EBV Liu et al. 2020 numbered domains stay on BcLF1.md. Do not copy those EBV bounds onto KSHV as if they were KSHV paper cuts.

## Whole-protein KSHV function

UniProt Q2HRA7 FUNCTION: same T=16 hexon/penton self-assembly statement as the other MCP entries. Wu et al. 2000: ORF25 is the HHV-8 major capsid protein. Dai et al. 2018: N-lasso is essential for KSHV capsid assembly.

## Gaps

- Dai et al. 2018 did not publish a complete numbered domain table in the main text read here.
- 6B43 MCP UniProt is D0UZN7; catalog and Gong 2019 PDBs use Q2HRA7.
- Pipeline overlay for this trio is EBV-priority BcLF1 484–1042; HSV fit n = 305, RMSD 1.27 Å.
- No small-molecule ligand.
- Gong et al. 2019 full domain text was not re-read beyond the RCSB citation.

## Citations

- Dai, Gong, Lim, Jih, Wu, Sun & Zhou 2018. Nature 553:521–525. DOI 10.1038/nature25438. PMID 29342139. PDB 6B43.
- Dai & Zhou 2018. Science 360:eaao7298. DOI 10.1126/science.aao7298. PMID 29622628.
- Gong, Dai, Jih, Liu, Bi, Sun & Zhou 2019. DNA-packing portal and capsid-associated tegument complexes in the tumor herpesvirus KSHV. Cell 178:1329–1343. DOI 10.1016/j.cell.2019.07.035. PMID 31447177. PDB 6PPB, 6PPD, 6PPH.
- Li et al. 2020. Cell Res 30:873–884. DOI 10.1038/s41422-020-0363-0. PMID 32620850.
- Liu et al. 2020. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- Wu et al. 2000. J Virol 74:9646–9654. DOI 10.1128/jvi.74.20.9646-9654.2000. PMID 11000237.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Bowman et al. 2003. EMBO J. DOI 10.1093/emboj/cdg086. PMID 12574112. HSV comparator only.

PDB DOI: 10.2210/pdb6B43/pdb; 10.2210/pdb6PPB/pdb; 10.2210/pdb6PPD/pdb; 10.2210/pdb6PPH/pdb.
