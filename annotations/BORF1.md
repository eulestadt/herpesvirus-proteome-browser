# EBV BORF1 literature annotation

Priority chain: EBV B95-8 BORF1 / Tri1 / TRX1, UniProt P03187, 364 aa (sequence version 1).
Homologs: KSHV GK18 ORF62, UniProt F5H8Y5, 331 aa; HSV-1 strain 17 UL38 / VP19C, UniProt P32888, 465 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

## Homolog call

Triplex-monomer orthologs. The pairing is the conserved Tri1 job (one copy per triplex, with two Tri2 copies) plus the herpesvirus TRX1 family.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BORF1 (Tri1) | P03187 | B95-8 | 364 |
| KSHV | ORF62 | F5H8Y5 | GK18 | 331 |
| HSV-1 | UL38 (VP19C) | P32888 | 17 | 465 |

Sources for the pairing:

- Zmasek et al. 2019 DAIO Table 2: Triplex monomer_ABG is UL38 / VP19c / BORF1 / ORF62, Pfam Herpes_VP19C. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Henson et al. 2009 Table 1: BORF1 Triplex 1, KSHV ORF62, HSV-1 VP19C. DOI 10.1128/jvi.01733-08. PMID 19158247.
- UniProt P03187, F5H8Y5, and P32888 recommended name Triplex capsid protein 1; similarity line herpesviridae TRX1 protein family.
- Baer et al. 1984 is the B95-8 sequence citation on UniProt P03187. DOI 10.1038/310207a0. PMID 6087149.
- McGeoch et al. 1988 is the HSV-1 strain 17 UL sequence citation on UniProt P32888. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.

Pairwise identity / similarity on the pipeline MAFFT L-INS-i alignment already in `pipeline/work/BORF1/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 36.6% id / 59.6% sim, n=317
- EBV–HSV-1: 26.8% id / 39.1% sim, n=325
- KSHV–HSV-1: 23.1% id / 35.8% sim, n=299

HSV-1 UL38 is 465 aa versus EBV 364 aa. Dai & Zhou 2018: HSV-1 Tri1 is about 40% longer than β- and γ-herpesvirus Tri1 homologs. Do not overlay Tri2, MCP, or SCP on this trio.

Catalog currently records the homolog edge as “UniProt recommended name identity: triplex capsid protein 1.”

## Domain / core cut

Experimental cryo-EM models of B95-8 BORF1 exist (see Ligands). Two 2020 papers published slightly different domain bounds. Both are recorded. They are not silently merged.

Liu et al. 2020 (PDB 6W19, 6W2D, 6W2E):

- N-anchor: 1–88; loop–helix–loop–helix–loop–helix motif 1–63; extended loop 76–88
- Trunk: 89–228
- Third-wheel: 229–364
- DOI 10.1038/s41564-020-0758-1. PMID 32719506.

Li et al. 2020 (PDB 7BQX, 7BR7, 7BR8, 7BSI):

- N-anchor: 1–87
- Trunk: 88–228
- Third-wheel: 229–364
- DOI 10.1038/s41422-020-0363-0. PMID 32620850.

Section cuts below follow Liu et al. 2020, with the Li et al. 2020 bounds named in the domain-cut notes.

UniProt P03187 lists chain 1–364 and no domain or mutagenesis features.

Published experimental cuts other than the structure papers:

- Henson et al. 2009: BORF1 is required with BcLF1, BDLF1, BFRF3, BdRF1, and BVRF2 for closed EBV capsids in insect cells. Omitting both triplex proteins abolished capsid structures. DOI 10.1128/jvi.01733-08.
- Wang et al. 2015: GFP-BORF1 is nuclear and punctate when expressed alone. Sequence LQRRIA at aa 12–17 is an NLS; LQAAIA mutant GFP-mBORF1 stays cytoplasmic. BORF1 carries VCA, BDLF1, and BFRF3 to nuclear speckles that colocalize with PML-NBs. DOI 10.1128/jvi.01114-15. PMID 26085145.

Computational / pipeline cut, not a paper domain boundary:

- Pipeline `fit.json` uses core 163–238 from a pLDDT island (`coreSource: plddt_island`). That window sits inside the published trunk and is not a Liu 2020 or Li 2020 domain bound.

Recommended overlay core for a later rebuild (annotation only; this job does not rewrite PDBs): EBV 89–228, labeled Liu et al. 2020 trunk. If the pipeline keeps 163–238, the fit note must say pLDDT island, not paper cut.

## Ligands

No small-molecule ligand. RCSB UniProt search for P03187 returned 6W19, 6W2D, 6W2E, 7BQX, 7BR7, 7BR8, and 7BSI. Each entry reports nonpolymer entity count 0 and branched entity count 0.

Do not seat DNA or a CATC fragment as a BORF1 ligand.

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

Ranges are inclusive on BORF1 and follow Liu et al. 2020. Homolog windows are MSA-paired spans from `pipeline/work/BORF1/msa.afa`.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nanchor | 1–88 | N-anchor | literature |
| trunk | 89–228 | Trunk | literature |
| thirdwheel | 229–364 | Third-wheel | literature |

### nanchor 1–88 — N-anchor

function: Liu et al. 2020 place the N-anchor at aa 1–88. Li et al. 2020 place it at 1–87. Liu et al. 2020: the extended loop 76–88 penetrates the capsid shell through a hole on a local threefold axis; each helix of the 1–63 motif binds one of three inner-floor valleys of surrounding MCP subunits. N-anchor conformation of triplex Ta differs from Tb–Tf. CATC binding rotates trunk and third-wheel of Ta by 120° while the N-anchor orientation stays put. Wang et al. 2015 NLS LQRRIA is aa 12–17, inside this window. No published EBV BORF1 N-anchor truncation virus was read.

homologNote: MSA pairs EBV 1–88 with KSHV 1–68 (n=68) and HSV 1–108 (n=71). Dai et al. 2018 truncated the KSHV ORF62 N-anchor: Tri1ΔN20 retained titre; Tri1ΔN40 and Tri1ΔN65 abolished detectable virions; Tri1ΔN65 accumulated empty capsid-like particles. That is a KSHV ORF62 result. Dai & Zhou 2018: HSV-1 VP19C inserts an N-terminal N-anchor through the capsid floor.

### trunk 89–228 — Trunk

function: Liu et al. 2020 trunk is 89–228. Li et al. 2020 use 88–228. Liu et al. 2020: portal tentacle helices appear to contact Tri1 trunk fragment 197–200 of periportal Ta through Tyr199. Pipeline pLDDT core 163–238 overlaps this domain and the start of the third-wheel. No EBV trunk point mutant was read.

homologNote: MSA pairs EBV 89–228 with KSHV 69–202 and HSV 109–290. Dai & Zhou 2018 HSV-1 third-wheel starts at 103, so the HSV trunk window is not the same cut as EBV 89–228.

### thirdwheel 229–364 — Third-wheel

function: Liu et al. 2020 and Li et al. 2020 both place the third-wheel at 229–364. Li et al. 2020: the third-wheel binds the two interdigitated embracing arms of Tri2A and Tri2B. UniProt chain ends at 364. No EBV third-wheel point mutant was read.

homologNote: MSA pairs EBV 229–364 with KSHV 203–331 and HSV 291–465. Dai & Zhou 2018 HSV-1 third-wheel is 103–356 and 412–465, with an insertional-arm 357–411 that EBV and KSHV Tri1 lack. HSV-1 Cys266–Tri2B Cys298 disulfide is an HSV-1 result.

## Whole-protein EBV function (for the empty-state / gene card)

Liu et al. 2020 and Li et al. 2020: each of 320 EBV triplexes is a heterotrimer of one BORF1 Tri1 and two BDLF1 Tri2 conformers. Henson et al. 2009: BORF1 is required for closed EBV capsids in insect cells. Wang et al. 2015: BORF1 NLS 12–17; BORF1 carries VCA, BDLF1, and BFRF3 into the nucleus. UniProt P03187 FUNCTION (HAMAP plus papers): structural component of the T=16 capsid; TRX1 required for efficient TRX2 nuclear transport. Johannsen et al. 2004 catalogued capsid proteins of purified EBV virions. DOI 10.1073/pnas.0407320101. PMID 15534216.

## Gaps

- Liu et al. 2020 and Li et al. 2020 N-anchor / trunk bounds differ by 1 residue. Section table follows Liu 2020.
- UniProt P03187 has no domain or mutagenesis features.
- No published EBV BORF1 point-mutant or N-anchor truncation virus was read.
- Pipeline core 163–238 is a pLDDT island, not a paper cut.
- HSV-1 strain 17 AlphaFold coverage on UniProt P32888 has no PDB cross-reference. Full HSV-1 capsid PDB 6CGR maps Tri1 to UniProt F8REX2, not P32888.
- KSHV capsid PDB 6B43 maps Tri1 to UniProt Q76RF6, not catalog F5H8Y5. Catalog F5H8Y5 PDBs are 6PPB, 6PPD, and 6PPH.
- No small-molecule ligand on any P03187 PDB.

## Citations

Every Author-year token above resolves here. DOIs were checked against Europe PMC or PubMed title/year.

- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Dai, Gong, Lim, Jih, Wu, Sun & Zhou 2018. Structure and mutagenesis reveal essential capsid protein interactions for KSHV replication. Nature 553:521–525. DOI 10.1038/nature25438. PMID 29342139.
- Dai & Zhou 2018. Structure of the herpes simplex virus 1 capsid with associated tegument protein complexes. Science 360:eaao7298. DOI 10.1126/science.aao7298. PMID 29622628.
- Henson, Perkins, Cothran & Desai 2009. Self-assembly of Epstein-Barr virus capsids. J Virol 83:3877–3890. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Johannsen et al. 2004. Proteins of purified Epstein-Barr virus. Proc Natl Acad Sci U S A 101:16286–16291. DOI 10.1073/pnas.0407320101. PMID 15534216.
- Li, Zhang, Dong, Pang, Xu, Zhong, Zeng & Yu 2020. CryoEM structure of the tegumented capsid of Epstein-Barr virus. Cell Res 30:873–884. DOI 10.1038/s41422-020-0363-0. PMID 32620850.
- Liu, Cui, Wang, Li, Gong, Dai, Bi, Sun & Zhou 2020. Structures of capsid and capsid-associated tegument complex inside the Epstein-Barr virus. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- McGeoch et al. 1988. The complete DNA sequence of the long unique region in the genome of herpes simplex virus type 1. J Gen Virol 69:1531–1574. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.
- Wang, Kuo, Chang, Hung, Chang & Liu 2015. Assembly of Epstein-Barr virus capsid in promyelocytic leukemia nuclear bodies. J Virol 89:8922–8931. DOI 10.1128/jvi.01114-15. PMID 26085145.
- Zmasek, Knipe, Pellett & Scheuermann 2019. Classification of human Herpesviridae proteins using Domain-architecture Aware Inference of Orthologs (DAIO). Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.

Homolog-only papers used in homologNote lines are cited in ORF62.md and UL38.md.
