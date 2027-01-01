# EBV BVRF2 literature annotation

Priority chain: EBV B95-8 BVRF2 / assemblin precursor, UniProt P03234, 605 aa (sequence version 1).
Homologs: KSHV GK18 ORF17, UniProt Q2HRB6, 534 aa; HSV-1 strain 17 UL26, UniProt P10210, 635 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

Catalog `geneNames` is BVRF2/BdRF1. Nested scaffold ORF BdRF1 is not a separate catalog gene. UniProt P03234 CAUTION: possible confusion between BDRF1 and BdRF1. BDRF1 is the second exon of terminase subunit 3.

## Homolog call

Protease-scaffolding orthologs. The pairing is the conserved assemblin protease plus C-terminal assembly protein.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BVRF2 | P03234 | B95-8 | 605 |
| KSHV | ORF17 | Q2HRB6 | GK18 | 534 |
| HSV-1 | UL26 | P10210 | 17 | 635 |

Sources:

- Zmasek et al. 2019 DAIO Table 2: Protease-scaffolding protein_ABG is UL26 / BVRF2 / ORF17. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Henson et al. 2009 Table 1: BVRF2 Protease / KSHV ORF17 / HSV-1 VP24/p21; BdRF1 Scaffold / ORF17.5 / p22a. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Donaghy & Jupp 1995: BVRF2 homologous to HSV-1 UL26 and CMV UL80. DOI 10.1128/jvi.69.2.1265-1270.1995. PMID 7815503.
- UniProt P03234, Q2HRB6, and P10210 recommended name Capsid scaffolding protein.
- Baer et al. 1984, DOI 10.1038/310207a0.

Pairwise identity / similarity on `pipeline/work/BVRF2/msa.afa`:

- EBV–KSHV: 37.7% id / 54.6% sim, n=504
- EBV–HSV-1: 27.4% id / 42.1% sim, n=544
- KSHV–HSV-1: 25.9% id / 41.1% sim, n=487

Catalog homolog edge: “UniProt recommended name identity: capsid scaffolding protein.” Catalog `hasCore` is true. Pipeline `fit.core` is envelope `[4, 235]` from PDB 1O6E chain A, with gap 187–193 omitted. KSHV n = 208, RMSD 1.19 Å; HSV n = 180, RMSD 1.47 Å.

## Domain / core cut

Henson et al. 2009: EBV serine protease is a 605-aa polyprotein that cleaves itself between Ala235 and Ser236 (R-site) and between Ala568 and Ser569 (M-site). Catalytic domain resides in the N-terminal 235 aa.

Donaghy & Jupp 1995: two Ala-Ser recognition sequences at 568/569 and 570/571; EBV proteinase cleaves the first Ala-Ser bond and not the second.

Buisson et al. 2002: crystal of the EBV protease domain, residues 1–235, after DFP inhibition, PDB 1O6E, 2.30 Å. Homodimer. Processed C-terminus binds a pocket involving Phe210 of the other monomer. Mutant with C-terminal extension and mutated release site had strongly reduced activity. DOI 10.1016/s0022-2836(02)01040-9. PMID 12421561.

UniProt P03234:

- Chain 1–605; assemblin 1–235; assembly protein 236–605
- Active sites 48, 116, 139 (HAMAP)
- R-site 235–236 (HAMAP); M-site 568–569 (by similarity to P16753)
- NLS 410–416 (by similarity)
- Interaction with pAP 281–300 (HAMAP); MCP interaction 585–605 (HAMAP)
- Isoform pAP: residues 1–260 absent
- BdRF1 start peptide MLSGNAG is BVRF2 residue 261

van Grunsven et al. 1993: VCA-p40 is encoded by BdRF1, C-terminal identical to BVRF2. DOI 10.1128/jvi.67.7.3908-3916.1993. PMID 7685403.

Henson et al. 2009: BdRF1 is the internal scaffold; omitting BdRF1 left open shells. Capsids formed in thin sections without BVRF2 but a sedimentation band required BVRF2.

Wang et al. 2015: scaffold proteins BVRF2 and BdRF1 did not carry VCA into the nucleus in those cotransfections. DOI 10.1128/jvi.01114-15.

Live pipeline `fit.core` is envelope `[4, 235]` from PDB 1O6E chain A, with gap 187–193 omitted.

Live overlay core is EBV envelope 4–235, the 1O6E chain A modeled Cα set. Residues 1–3 have no deposited Cα. Scaffold 236–605 is the assembly-protein portion and is largely disordered on UniProt MobiDB-lite windows 235–274, 403–432, and 489–588.

## Ligands

Experimental ligand on the EBV protease crystal only.

| PDB | Method | Resolution | Ligand | Notes |
| --- | --- | --- | --- | --- |
| 1O6E | X-ray | 2.30 Å | ISP (phosphorylisopropane) | UniProt P03234, residues 1–235. Buisson et al. 2002. DFP inhibition product. PDB DOI 10.2210/pdb1O6E/pdb. |

RCSB UniProt search for P03234 returned only 1O6E. Nonpolymer instance count 2 (ISP on the dimer). Do not seat a KSHV or HSV-1 protease inhibitor on BVRF2.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| protease | 1–235 | Assemblin protease | literature |
| linker | 236–260 | Post-R-site linker before BdRF1 start | literature |
| scaffold | 261–568 | BdRF1 / assembly protein body | literature |
| msite | 569–605 | Post-M-site tail | literature |

### protease 1–235 — Assemblin protease

function: Buisson et al. 2002 crystal 1–235. Henson et al. 2009 catalytic domain N-terminal 235 aa. UniProt active sites His48, Ser116, His139 are HAMAP; Buisson 2002 abstract names the processed C-terminus and Phe210 pocket. R-site Ala235–Ser236.

homologNote: MSA pairs EBV 1–235 with KSHV 1–230 and HSV 1–247. Unal et al. 1997 KSHV R-site is Ala230–Ser231. DiIanni et al. 1993 HSV-1 R-site is Ala247–Ser248. Those are homolog papers.

### linker 236–260 — Post-R-site linker before BdRF1 start

function: After R-site cleavage the assembly protein starts at 236. BdRF1 start MLSGNAG is residue 261. UniProt isoform pAP lacks 1–260. No EBV mutant of 236–260 was read.

homologNote: MSA pairs EBV 236–260 with KSHV 231–246 and HSV 248–273, limited by length differences.

### scaffold 261–568 — BdRF1 / assembly protein body

function: van Grunsven et al. 1993 BdRF1 encodes VCA-p40. Henson et al. 2009: scaffold required for closed capsids. UniProt NLS 410–416 is by similarity. M-site Ala568–Ser569. Donaghy & Jupp 1995: cleavage at 568/569, not 570/571.

homologNote: MSA M-site 568–569 has no ungapped KSHV or HSV pair. Unal et al. 1997 KSHV M-site is Ala512–Ser513. DiIanni et al. 1993 HSV-1 M-site is Ala610–Ser611.

### msite 569–605 — Post-M-site tail

function: Donaghy & Jupp 1995 and Henson et al. 2009: M-site cleavage removes the C-terminal tail that UniProt marks as MCP interaction 585–605 (HAMAP). UniProt chain ends at 605.

homologNote: KSHV ORF17 ends at 534; HSV-1 UL26 ends at 635. HSV-1 M-site leaves a 25-aa tail (DiIanni et al. 1993).

## Whole-protein EBV function

Henson et al. 2009: BVRF2 protease and BdRF1 scaffold are two of six proteins required for EBV capsid assembly. Donaghy & Jupp 1995: BVRF2 product is an autoproteolytic polyprotein. Buisson et al. 2002: protease crystal. UniProt FUNCTION cites Henson 2009 plus HAMAP.

## Gaps

- UniProt active sites, NLS, and MCP-interaction window are HAMAP or by-similarity, not EBV mutagenesis papers read here.
- Live pipeline core envelope 4–235. HSV overlay n = 180, RMSD 1.47 Å.
- BdRF1 is not a separate catalog gene.
- M-site 568–569 does not MSA-pair to KSHV or HSV-1.
- No small-molecule ligand except 1O6E ISP.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Buisson, Hernandez, Lascoux, Schoehn, Forest, Arlaud, Seigneurin, Ruigrok & Burmeister 2002. J Mol Biol 324:89. DOI 10.1016/s0022-2836(02)01040-9. PMID 12421561.
- DiIanni, Drier, Deckman, McCann, Liu, Roizman, Colonno & Cordingley 1993. J Biol Chem. DOI 10.1016/s0021-9258(18)53960-0. PMID 8380586.
- Donaghy & Jupp 1995. J Virol 69:1265–1270. DOI 10.1128/jvi.69.2.1265-1270.1995. PMID 7815503.
- Henson et al. 2009. J Virol 83:3877–3890. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Unal et al. 1997. J Virol 71:7030–7038. DOI 10.1128/jvi.71.9.7030-7038.1997. PMID 9261433.
- van Grunsven et al. 1993. J Virol 67:3908–3916. DOI 10.1128/jvi.67.7.3908-3916.1993. PMID 7685403.
- Wang et al. 2015. J Virol 89:8922–8931. DOI 10.1128/jvi.01114-15. PMID 26085145.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
