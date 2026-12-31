# EBV BcLF1 literature annotation

Priority chain: EBV B95-8 BcLF1 / MCP / VCA, UniProt P03226, 1381 aa (sequence version 1).
Homologs: KSHV GK18 ORF25, UniProt Q2HRA7, 1376 aa; HSV-1 strain 17 UL19 / VP5, UniProt P06491, 1374 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

## Homolog call

Major-capsid-protein orthologs, not a fold guess. The pairing is the conserved T=16 hexon/penton job plus the Herpes_MCP domain architecture.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BcLF1 (MCP, VCA) | P03226 | B95-8 | 1381 |
| KSHV | ORF25 | Q2HRA7 | GK18 | 1376 |
| HSV-1 | UL19 (VP5) | P06491 | 17 | 1374 |

Sources for the pairing:

- Zmasek et al. 2019 DAIO Table 2: Major capsid protein_ABG is UL19 / BcLF1 / ORF25, Pfam Herpes_MCP. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Wu, Lo, Yu, Stoops, Forghani & Zhou 2000: HHV-8 ORF25 protein is homologous to HSV-1 VP5; CLUSTALW identity 25%, LALIGN 30.2% identity / 59.7% similarity over 1409 aa. DOI 10.1128/jvi.74.20.9646-9654.2000. PMID 11000237.
- UniProt P03226, Q2HRA7, and P06491 all carry recommended name “Major capsid protein” and similarity line “Belongs to the herpesviridae major capsid protein family.”
- Baer et al. 1984 is the B95-8 sequence citation on UniProt P03226. DOI 10.1038/310207a0. PMID 6087149.
- McGeoch et al. 1988 is the HSV-1 strain 17 UL sequence citation on UniProt P06491. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.

Pairwise identity / similarity on the pipeline MAFFT L-INS-i alignment already in `pipeline/work/BcLF1/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 56.7% id / 74.0% sim, n=1375
- EBV–HSV-1: 27.7% id / 45.8% sim, n=1322
- KSHV–HSV-1: 30.4% id / 47.3% sim, n=1321

Wu et al. 2000 reported 25% identity between ORF25 and VP5. The MSA EBV–HSV-1 number is in the same limited-identity range. Do not overlay triplex, SCP, or portal proteins on this trio.

Catalog currently records the homolog edge as “UniProt recommended name identity: major capsid protein.” That is weaker than the DAIO and Wu 2000 sources above.

## Domain / core cut

Experimental cryo-EM models of B95-8 BcLF1 exist (see Ligands). Two 2020 papers published slightly different domain bounds. Both are recorded. They are not silently merged.

Liu et al. 2020 (PDB 6W19, 6W2D, 6W2E), 1381-aa MCP divided into tower and floor:

- Tower: upper 484–1042; channel 411–483 and 1329–1381; buttress 1120–1328; helix-hairpin 190–231
- Floor: dimerization 295–374; N-lasso 1–60; HK97-like Johnson fold 61–189, 232–294, 375–410, and 1043–1119
- DOI 10.1038/s41564-020-0758-1. PMID 32719506.

Li et al. 2020 (PDB 7BQX, 7BR7, 7BR8, 7BSI):

- Tower: upper 487–1043; channel 411–486 and 1334–1381; buttress 1119–1333; helix-hairpin 190–239
- Floor: dimerization 298–375; N-lasso 1–61; Johnson fold 62–189, 240–297, 376–410, and 1044–1118
- DOI 10.1038/s41422-020-0363-0. PMID 32620850.

The two papers agree on the domain names and disagree by 1–8 residues at several bounds. Section cuts below follow Liu et al. 2020, with the Li et al. 2020 bounds named in the domain-cut notes.

UniProt P03226 lists chain 1–1381 and no domain, region, or mutagenesis features. Pfam names Herpes_MCP and Herpes_MCP_upper_sf appear on the UniProt entry page; residue ranges were not on the REST feature table used here.

Published experimental cuts other than the structure papers:

- Henson, Perkins, Cothran & Desai 2009: six proteins, including BcLF1, are required for EBV capsid assembly in insect cells. BFRF3 nuclear concentration required BcLF1 and scaffold BdRF1. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Wang et al. 2015: HA-VCA (BcLF1) stays cytoplasmic when expressed alone; BORF1 carries VCA into the nucleus. Scaffold proteins BVRF2 and BdRF1 did not carry VCA into the nucleus in those cotransfections. DOI 10.1128/jvi.01114-15.
- Chang et al. 2015: BGLF4 promotes nuclear import of VCA / BcLF1. DOI 10.1128/JVI.02880-14. PMID 25410863.

Computational / pipeline cut, not a paper domain boundary:

- Pipeline `fit.json` uses core 849–1077 from a pLDDT island (`coreSource: plddt_island`). That window sits inside the published upper domain and is not a Liu 2020 or Li 2020 domain bound.

Recommended overlay core for a later rebuild (annotation only; this job does not rewrite PDBs): EBV 484–1042, labeled Liu et al. 2020 upper domain. If the pipeline keeps 849–1077, the fit note must say pLDDT island, not paper cut.

## Ligands

No small-molecule ligand. RCSB UniProt search for P03226 returned 6W19, 6W2D, 6W2E, 7BQX, 7BR7, 7BR8, and 7BSI. Each entry reports nonpolymer entity count 0 and branched entity count 0. These are capsid protein assemblies, not ligand complexes.

Do not seat DNA, a scaffolding peptide, or a tegument fragment as a BcLF1 ligand. Portal DNA contacts in Liu et al. 2020 are BBRF1 / portal biology, not a BcLF1 ligand pose.

| PDB | Method | Resolution | What is present | Citation |
| --- | --- | --- | --- | --- |
| 7BR8 | cryo-EM | 3.80 Å | MCP, SCP, Tri1, Tri2; C5 penton, CATC absent | Li et al. 2020 |
| 6W2D | cryo-EM | 4.00 Å | MCP plus CATC proteins | Liu et al. 2020 |
| 7BSI | cryo-EM | 4.10 Å | asymmetric unit of the tegumented capsid | Li et al. 2020 |
| 7BQX | cryo-EM | 4.20 Å | C5 portal vertex | Li et al. 2020 |
| 7BR7 | cryo-EM | 4.30 Å | portal-proximal penton, CATC binding | Li et al. 2020 |
| 6W2E | cryo-EM | 4.40 Å | CATC-containing subparticle | Liu et al. 2020 |
| 6W19 | cryo-EM | 5.50 Å | capsid and CATC | Liu et al. 2020 |

PDB DOI pattern: 10.2210/pdb6W19/pdb (same form for the other IDs).

## Sections (EBV numbering)

Ranges are inclusive on BcLF1 and follow Liu et al. 2020. Homolog windows are MSA-paired spans from `pipeline/work/BcLF1/msa.afa`.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nlasso | 1–60 | N-lasso | literature |
| jfold1 | 61–189 | Johnson-fold N-terminal segment | literature |
| helixhairpin | 190–231 | Helix-hairpin | literature |
| jfold2 | 232–294 | Johnson-fold after the helix-hairpin | literature |
| dimer | 295–374 | Dimerization domain | literature |
| jfold3 | 375–410 | Johnson-fold after dimerization | literature |
| channeln | 411–483 | Channel, N-terminal segment | literature |
| upper | 484–1042 | Upper domain | literature |
| jfold4 | 1043–1119 | Johnson-fold C-terminal segment | literature |
| buttress | 1120–1328 | Buttress | literature |
| channelc | 1329–1381 | Channel, C-terminal segment | literature |

### nlasso 1–60 — N-lasso

function: Liu et al. 2020 place the N-lasso at aa 1–60. Li et al. 2020 place it at 1–61 and describe three floor interaction types: intracapsomer β-augmentation, intercapsomer dimerization-helix pairing, and N-lasso lashing that extends the five-stranded sheet to seven strands. Li et al. 2020: penton MCP N-termini are partly flexible and do not form a canonical lasso; the P6 N-lasso adopts an open configuration. No published EBV point mutant of this window was read.

homologNote: MSA pairs EBV 1–60 with KSHV 1–58 (n=58) and HSV 1–62 (n=56). Dai et al. 2018 truncated the KSHV MCP N-terminus: ΔN8 retained titre; ΔN16 cut titre by 98.7%; ΔN32/40/60 abolished detectable virions; ΔN40 abolished capsid assembly. That is a KSHV ORF25 result. Dai & Zhou 2018 place HSV-1 N-lasso at 1–50.

### jfold1 61–189 — Johnson-fold N-terminal segment

function: Liu et al. 2020 assign 61–189 as the first Johnson-fold segment. Li et al. 2020 assign 62–189. This is floor scaffold, including the E-loop that accepts N-lasso β-augmentation in the Li 2020 description. No EBV point mutant in 61–189 was read.

homologNote: MSA pairs EBV 61–189 with KSHV 59–187 and HSV 63–193. Dai & Zhou 2018 Johnson-fold segments on HSV-1 VP5 are 51–193, 232–298, 365–396, and 1061–1113.

### helixhairpin 190–231 — Helix-hairpin

function: Liu et al. 2020 helix-hairpin is 190–231. Li et al. 2020 use 190–239. Li et al. 2020: a helix bundle of four short helices from the P3 helix-hairpin and buttress holds the C5 N-lasso helix. No EBV point mutant was read.

homologNote: MSA pairs EBV 190–231 with KSHV 188–229 and HSV 194–235. Dai & Zhou 2018 HSV-1 helix-hairpin is 194–231.

### jfold2 232–294 — Johnson-fold after the helix-hairpin

function: Liu et al. 2020 assign 232–294. Li et al. 2020 assign 240–297. No EBV point mutant was read.

homologNote: MSA pairs EBV 232–294 with KSHV 230–290 and HSV 236–292.

### dimer 295–374 — Dimerization domain

function: Liu et al. 2020 dimerization domain is 295–374. Li et al. 2020 use 298–375. Li et al. 2020 type 2 interaction is pairing of dimerization-domain helices across local two-fold axes. Penton MCP dimerization domains do not form that type 2 contact with P1. No EBV point mutant was read.

homologNote: MSA pairs EBV 295–374 with KSHV 291–369 and HSV 293–370. Dai & Zhou 2018 HSV-1 dimerization domain is 299–364.

### jfold3 375–410 — Johnson-fold after dimerization

function: Liu et al. 2020 assign 375–410. Li et al. 2020 assign 376–410. No EBV point mutant was read.

homologNote: MSA pairs EBV 375–410 with KSHV 370–405 and HSV 371–407.

### channeln 411–483 — Channel, N-terminal segment

function: Liu et al. 2020 channel is 411–483 plus 1329–1381. Li et al. 2020 use 411–486 and 1334–1381. The channel lines the capsomer pore. No EBV channel mutant was read.

homologNote: MSA pairs EBV 411–483 with KSHV 406–477 and HSV 408–485. Dai et al. 2018: KSHV hexon channel is most constricted at the channel domain; Cys443–Cys1231 disulfides secure neighbouring KSHV MCPs. Those cysteine numbers are KSHV.

### upper 484–1042 — Upper domain

function: Liu et al. 2020 upper domain is 484–1042. Li et al. 2020 use 487–1043. Liu et al. 2020: SCP binds the upper domain; the SCP stem helix inserts into a major groove and the bridging helix into a minor groove of the neighbouring MCP. Li et al. 2020: hexon SCP middle helix 36–60 binds one MCP groove. Pipeline pLDDT core 849–1077 overlaps this domain and the following Johnson-fold segment. No EBV upper-domain point mutant was read.

homologNote: MSA pairs EBV 484–1042 with KSHV 478–1036 (n=559) and HSV 486–1048 (n=528). Dai et al. 2018 expressed KSHV MCPud 478–1033 and mapped SCP binding; KSHV helix 763–778 borders the SCP groove, whereas HSV-1 767–781 is a loop. Bowman et al. 2003 crystallized HSV-1 VP5ud 451–1054 (PDB 1NO7). Those constructs are homolog papers.

### jfold4 1043–1119 — Johnson-fold C-terminal segment

function: Liu et al. 2020 assign 1043–1119. Li et al. 2020 assign 1044–1118. No EBV point mutant was read.

homologNote: MSA pairs EBV 1043–1119 with KSHV 1037–1113 and HSV 1049–1124.

### buttress 1120–1328 — Buttress

function: Liu et al. 2020 buttress is 1120–1328. Li et al. 2020 use 1119–1333. Li et al. 2020: hexon buttress has an elbow-like helix-turn-helix; penton buttress is a long straight helix that contacts the floor. No EBV point mutant was read.

homologNote: MSA pairs EBV 1120–1328 with KSHV 1114–1323 and HSV 1125–1328. Dai & Zhou 2018 HSV-1 buttress segments are 397–406, 1048–1060, and 1114–1334.

### channelc 1329–1381 — Channel, C-terminal segment

function: Liu et al. 2020 C-terminal channel segment is 1329–1381. Li et al. 2020 use 1334–1381. UniProt chain ends at 1381. No EBV point mutant was read.

homologNote: MSA pairs EBV 1329–1381 with KSHV 1324–1376 and HSV 1329–1374. KSHV and HSV-1 chains end at 1376 and 1374.

## Whole-protein EBV function (for the empty-state / gene card)

UniProt P03226 FUNCTION: self-assembles into a T=16 capsid of 150 hexons and 12 pentons; hexons are MCP hexamers; 11 pentons are MCP pentamers and the twelfth vertex is the portal. Location: host nucleus and virion. Henson et al. 2009: BcLF1 is required with BORF1, BDLF1, BFRF3, BdRF1, and BVRF2 for closed EBV capsids in insect cells. Wang et al. 2015: VCA alone is cytoplasmic; BORF1 brings VCA to nuclear speckles. Johannsen et al. 2004 catalogued BcLF1 among proteins of purified EBV virions. DOI 10.1073/pnas.0407320101. PMID 15534216.

## Gaps

- Liu et al. 2020 and Li et al. 2020 domain bounds differ by a few residues. Section table follows Liu 2020.
- UniProt P03226 has no domain or mutagenesis features.
- No published EBV BcLF1 point-mutant paper was read.
- Pipeline core 849–1077 is a pLDDT island, not a paper cut.
- HSV-1 strain 17 AlphaFold PDB is missing from this repo (`proteins.hsv.pdb` empty). Strain 17 experimental coverage on UniProt P06491 is only 1NO7 (upper domain). Full HSV-1 capsid PDB 6CGR maps to UniProt G8HBD2, not P06491.
- KSHV capsid PDB 6B43 maps MCP to UniProt D0UZN7, not catalog Q2HRA7. Catalog Q2HRA7 PDBs are 6PPB, 6PPD, and 6PPH.
- Wang et al. 2015 full author list was taken from the Crossref/PMC record; the DOI is 10.1128/jvi.01114-15.
- No small-molecule ligand on any P03226 PDB.

## Citations

Every Author-year token above resolves here. DOIs were checked against Europe PMC or PubMed title/year.

- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Bowman, Baker, Rixon, Chiu & Quiocho 2003. Structure of the herpesvirus major capsid protein. EMBO J 22:757–765. DOI 10.1093/emboj/cdg086. PMID 12574112.
- Chang, Lee, Su, Tsai & Chen 2015. BGLF4 kinase modulates the structure and transport preference of the nuclear pore complex to facilitate nuclear import of Epstein-Barr virus lytic proteins. J Virol 89:1703–1718. DOI 10.1128/JVI.02880-14. PMID 25410863.
- Dai, Gong, Lim, Jih, Wu, Sun & Zhou 2018. Structure and mutagenesis reveal essential capsid protein interactions for KSHV replication. Nature 553:521–525. DOI 10.1038/nature25438. PMID 29342139.
- Dai & Zhou 2018. Structure of the herpes simplex virus 1 capsid with associated tegument protein complexes. Science 360:eaao7298. DOI 10.1126/science.aao7298. PMID 29622628.
- Henson, Perkins, Cothran & Desai 2009. Self-assembly of Epstein-Barr virus capsids. J Virol 83:3877–3890. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Johannsen et al. 2004. Proteins of purified Epstein-Barr virus. Proc Natl Acad Sci U S A 101:16286–16291. DOI 10.1073/pnas.0407320101. PMID 15534216.
- Li, Zhang, Dong, Pang, Xu, Zhong, Zeng & Yu 2020. CryoEM structure of the tegumented capsid of Epstein-Barr virus. Cell Res 30:873–884. DOI 10.1038/s41422-020-0363-0. PMID 32620850.
- Liu, Cui, Wang, Li, Gong, Dai, Bi, Sun & Zhou 2020. Structures of capsid and capsid-associated tegument complex inside the Epstein-Barr virus. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- McGeoch et al. 1988. The complete DNA sequence of the long unique region in the genome of herpes simplex virus type 1. J Gen Virol 69:1531–1574. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.
- Wang, Kuo, Chang, Hung, Chang & Liu 2015. Assembly of Epstein-Barr virus capsid in promyelocytic leukemia nuclear bodies. J Virol 89:8922–8931. DOI 10.1128/jvi.01114-15. PMID 26085145.
- Wu, Lo, Yu, Stoops, Forghani & Zhou 2000. Three-dimensional structure of the human herpesvirus 8 capsid. J Virol 74:9646–9654. DOI 10.1128/jvi.74.20.9646-9654.2000. PMID 11000237.
- Zmasek, Knipe, Pellett & Scheuermann 2019. Classification of human Herpesviridae proteins using Domain-architecture Aware Inference of Orthologs (DAIO). Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.

Homolog-only papers used in homologNote lines are cited in ORF25.md and UL19.md.
