# EBV BILF1 literature annotation

Priority chain: EBV B95-8 BILF1, UniProt P0DXO9, 312 aa.
Homolog call: **none**. KSHV ORF74 is a viral GPCR analog only. BILF1 and ORF74 are not catalog homologs and are not overlaid.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. KSHV MIR1/MIR2 (K3/K5) biology is not transferred onto BILF1. Tsutsumi et al. 2021 cite K3/K5 as other herpesvirus MHC-I downregulators; that sentence is a literature comparison, not an overlay.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BILF1 | P0DXO9 | B95-8 | 312 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: KSHV ORF74 / vGPCR (UniProt Q98146, GK18, 342 aa), **not superimposed**.

Why the call is none:

- Catalog `homologs` for BILF1 lists only `ebv: BILF1`. `homologSource` is null.
- Paulsen et al. 2005 and Beisser et al. 2005 identify BILF1 as a constitutively active GPCR. ORF74 is a separate KSHV GPCR with chemokine binding; BILF1 ligands remain unknown in Tsutsumi et al. 2021.

Current trio JSON `BILF1.json`: `fit` is null. Overlay PDBs were not rewritten.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on P0DXO9:

- UniProt topology: extracellular 1–40; TM1 41–61; IC1 62–67; TM2 68–88; EC1 89–95; TM3 96–116; IC2 117–138; TM4 139–159; EC2 160–192; TM5 193–213; IC3 214–228; TM6 229–249; EC3 250–269; TM7 270–290; cytoplasmic 291–312. Disulfides 28–258 and 97–174.
- UniProt mutagenesis: C28 and C258 reduce surface expression without loss of Gi signaling; C97 and C174 reduce surface expression and abolish Gi signaling; E75, F115, R121, R122, K125, K282 reduce constitutive Gi signaling.
- Paulsen et al. 2005: BILF1 is a constitutively active GPCR. DOI 10.1128/jvi.79.1.536-546.2005
- Beisser et al. 2005: BILF1 inhibits PKR phosphorylation. DOI 10.1128/jvi.79.1.441-449.2005
- Zuo et al. 2009: BILF1 targets MHC class I for lysosomal degradation. DOI 10.1371/journal.ppat.1000255
- Griffin et al. 2013: BILF1 downregulates a wide range of HLA class I molecules; cytoplasmic C-terminus required. DOI 10.4049/jimmunol.1102462
- Fares et al. 2019: extracellular N-terminus and third extracellular loop contribute to MHC-I downregulation. DOI 10.1128/mbio.01707-18
- Tsutsumi et al. 2021: cryo-EM of BILF1–Gi (PDB 7JHJ, 3.20 Å); ECL2 lids the chemokine vestibule; TM microswitches support ligand-independent Gi coupling. DOI 10.1016/j.immuni.2021.06.001. RCSB maps BILF1 to UniProt P0DXP0. P0DXP0 and P0DXO9 sequences are identical; 7JHJ chain E is 321 aa because of a C-terminal cleavage tag (AAALEVLFQ).
- gemmi measurement of deposited 7JHJ mmCIF: BILF1 is author chain R (label asym E). Entity sequence is catalog P0DXO9 1–312 plus tag AAALEVLFQ. Author numbering matches catalog UniProt. Deposited Cα cover every residue **28–304**. Residues 1–27 and 305–312 have no Cα. Tag 313–321 is unmodeled. Cholesterol hemisuccinate Y01 is a ligand, not a BILF1 residue.

Recommended overlay core for a later rebuild: none. The 7TM bundle has no catalog homolog to fit.

## Ligands

Experimental complex only. Cholesterol hemisuccinate in 7JHJ is a crystallization additive. No BILF1 chemokine ligand is seated.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 7JHJ | cryo-EM 3.20 Å | Gi heterotrimer + scFv16 | Tsutsumi 2021. BILF1 sequence matches P0DXO9; UniProt map is P0DXP0. |

## Sections (EBV BILF1 numbering)

Ranges are inclusive on P0DXO9. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–40 | Extracellular N-terminus | literature |
| tm1 | 41–61 | TM1 | literature |
| icl1 | 62–67 | Intracellular loop 1 | literature |
| tm2 | 68–88 | TM2, including E75 | literature |
| ecl1 | 89–95 | Extracellular loop 1 | literature |
| tm3 | 96–116 | TM3, including C97 and F115 | literature |
| icl2 | 117–138 | Intracellular loop 2, including R121/R122/K125 | literature |
| tm4 | 139–159 | TM4 | literature |
| ecl2 | 160–192 | Extracellular loop 2 lid | literature |
| tm5 | 193–213 | TM5 | literature |
| icl3 | 214–228 | Intracellular loop 3 | literature |
| tm6 | 229–249 | TM6 | literature |
| ecl3 | 250–269 | Extracellular loop 3, including C258 | literature |
| tm7 | 270–290 | TM7, including K282 | literature |
| ctail | 291–312 | Cytoplasmic C-terminus | literature |

### nterm 1–40 — Extracellular N-terminus

function: UniProt extracellular 1–40. Cys28 disulfide to Cys258. Fares et al. 2019: extracellular N-terminus contributes to MHC-I downregulation. C28 mutagenesis reduces surface expression without loss of Gi signaling.

homologNote: No homolog window. ORF74 N-terminus is ORF74 numbering and is not superimposed.

### tm2 68–88 — TM2, including E75

function: UniProt TM2 68–88. UniProt mutagenesis E75: about 50% loss of constitutive Gi signaling. Tsutsumi et al. 2021 discuss TM microswitches of constitutive activity.

homologNote: No homolog window.

### tm3 96–116 — TM3, including C97 and F115

function: UniProt TM3 96–116. Cys97 disulfide to Cys174. C97 mutagenesis: reduced surface expression and complete loss of Gi signaling. F115: about 40% loss of constitutive Gi signaling.

homologNote: No homolog window.

### icl2 117–138 — Intracellular loop 2, including R121/R122/K125

function: UniProt IC2 117–138. Mutagenesis R121, R122, K125 reduce constitutive Gi signaling (about 50%, 80%, 25%).

homologNote: No homolog window.

### ecl2 160–192 — Extracellular loop 2 lid

function: UniProt EC2 160–192. Cys174 disulfide to Cys97. Tsutsumi et al. 2021: ECL2 forms a lid that caps the extracellular vestibule. Fares et al. 2019: third extracellular loop contributes to MHC-I downregulation.

homologNote: No homolog window. ORF74 ECL2 constitutive-activation language (Liu et al. 2024) is ORF74 biology, not a BILF1 result.

### ecl3 250–269 — Extracellular loop 3, including C258

function: UniProt EC3 250–269. Cys258 disulfide to Cys28. C258 mutagenesis reduces surface expression without loss of Gi signaling.

homologNote: No homolog window.

### tm7 270–290 — TM7, including K282

function: UniProt TM7 270–290. K282 mutagenesis: about 60% loss of constitutive Gi signaling. K288: no effect in the UniProt record.

homologNote: No homolog window.

### ctail 291–312 — Cytoplasmic C-terminus

function: UniProt cytoplasmic 291–312. Griffin et al. 2013: cytoplasmic C-terminus required for MHC-I downregulation. Tsutsumi et al. 2021: MHC-I depletion can be separated from Gi signaling.

homologNote: No homolog window. KSHV K3/K5 ubiquitinate MHC-I cytoplasmic tails (Coscoy & Ganem 2000). That is KSHV MIR biology. BILF1 MHC-I downregulation is an EBV measurement and is not that ubiquitin-ligase mechanism.

### tm1, icl1, ecl1, tm4, tm5, icl3, tm6

Windows tm1 41–61, icl1 62–67, ecl1 89–95, tm4 139–159, tm5 193–213, icl3 214–228, and tm6 229–249 sit entirely inside the measured 7JHJ Cα span 28–304. Same modeled-span rule as BORF2.

function: UniProt topology bounds. Tsutsumi et al. 2021: PDB 7JHJ models every residue in the named window. Author numbering on chain R matches catalog UniProt P0DXO9. UniProt P0DXO9 mutagenesis also records M240 and L241 inside TM6.

homologNote: No homolog window.

### Partial 7JHJ coverage on already literature windows

nterm 1–40 is only partly modeled: Cα start at 28, so 1–27 are absent. ctail 291–312 is only partly modeled: Cα end at 304, so 305–312 are absent. Those two windows stay literature on the cuts already named above.

## Whole-protein EBV function

BILF1 is a constitutively active Gi-coupled GPCR (Paulsen et al. 2005; Tsutsumi et al. 2021). It downregulates MHC class I (Zuo et al. 2009; Griffin et al. 2013) and hetero-oligomerizes with CXCR4 (Nijmeijer et al. 2010). Transformation depends on constitutive signaling (Lyngaa et al. 2010).

## Gaps

- Homolog call is none. ORF74 is an analog only.
- 7JHJ maps to P0DXP0; sequence is identical to P0DXO9; the deposited chain includes a C-terminal tag.
- Measured 7JHJ Cα span is 28–304. nterm 1–27 and ctail 305–312 are unmodeled.
- Current trio JSON `fit` is null.
- BILF1 ligand remains unknown in Tsutsumi et al. 2021.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Beisser et al. 2005. The Epstein-Barr virus BILF1 gene encodes a G protein-coupled receptor that inhibits phosphorylation of RNA-dependent protein kinase. J Virol 79:441–449. DOI 10.1128/jvi.79.1.441-449.2005. PMID 15596837.
- Fares et al. 2019. Distinct roles of extracellular domains in the Epstein-Barr virus-encoded BILF1 receptor for signaling and major histocompatibility complex class I downregulation. mBio 10:e01707-18. DOI 10.1128/mbio.01707-18. PMID 30647152.
- Griffin et al. 2013. EBV BILF1 evolved to downregulate cell surface display of a wide range of HLA class I molecules through their cytoplasmic tail. J Immunol 190:1672–1684. DOI 10.4049/jimmunol.1102462. PMID 23315076.
- Liu et al. 2024. Structural insights into KSHV-GPCR constitutive activation and CXCL1 chemokine recognition. Proc Natl Acad Sci USA 121:e2403217121. DOI 10.1073/pnas.2403217121. Analog comparison only.
- Lyngaa et al. 2010. Cell transformation mediated by the Epstein-Barr virus G protein-coupled receptor BILF1 is dependent on constitutive signaling. Oncogene 29:4388–4398. DOI 10.1038/onc.2010.173. PMID 20543866.
- Nijmeijer et al. 2010. The Epstein-Barr virus-encoded G protein-coupled receptor BILF1 hetero-oligomerizes with human CXCR4, scavenges Gαi, and constitutively impairs CXCR4 functioning. J Biol Chem 285:29632–29641. DOI 10.1074/jbc.m110.115618. PMID 20622011.
- Paulsen et al. 2005. Epstein-Barr virus-encoded BILF1 is a constitutively active G protein-coupled receptor. J Virol 79:536–546. DOI 10.1128/jvi.79.1.536-546.2005. PMID 15596846.
- Tsutsumi et al. 2021. Structural basis for the constitutive activity and immunomodulatory properties of the Epstein-Barr virus-encoded G protein-coupled receptor BILF1. Immunity 54:1405–1416. DOI 10.1016/j.immuni.2021.06.001. PMID 34216564. PDB 7JHJ.
- Zuo et al. 2009. The Epstein-Barr virus G-protein-coupled receptor contributes to immune evasion by targeting MHC class I molecules for degradation. PLoS Pathog 5:e1000255. DOI 10.1371/journal.ppat.1000255. PMID 19119421.

PDB DOI: 10.2210/pdb7JHJ/pdb.
