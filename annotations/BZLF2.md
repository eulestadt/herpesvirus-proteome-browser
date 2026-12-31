# EBV BZLF2 / gp42 literature annotation

Priority chain: EBV B95-8 BZLF2 / glycoprotein 42, UniProt P03205, 223 aa.
Homolog call: **none**. Catalog `homologs` lists only `ebv: BZLF2`. `homologSource` is null.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. gp42 is an EBV tropism protein. Do not invent a KSHV or HSV-1 gp42 homolog. Catalog group is `ie`; the protein is a late glycoprotein by the entry papers below.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BZLF2 / gp42 | P03205 | B95-8 | 223 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Li, Turk & Hutt-Fletcher 1995: BZLF2 has no apparent homolog in other known human herpesviruses. DOI 10.1128/jvi.69.7.3987-3994.1995

No shared globular core with another catalog chain. Overlay core: none. Pipeline `fit.core` is `[88, 222]` with note “No shared globular core — models are not overlaid.” That window is a pLDDT island, not the published cleavage / lectin cut. This pass does not rewrite JSON or PDBs.

## Published domain / core cut

- Li et al. 1995: gp42 and gp38 are alternatively processed BZLF2 products; type II membrane protein anchored by an uncleaved signal; complexes with gH/gL. DOI 10.1128/jvi.69.7.3987-3994.1995
- Spriggs et al. 1996: extracellular BZLF2 binds HLA-DR beta chain; first 90 aa of the Fc fusion are not required for HLA-DR recognition. DOI 10.1128/jvi.70.8.5557-5563.1996
- UniProt P03205: topological intradomain 1–8; TM helix 9–29; virion surface 30–223; soluble gp42 chain 34–223; cleavage 33–34; C-type lectin 111–217; five disulfides.
- Kirschner et al. 2007: N-terminal NT1 37–56 and NT2 67–96; peptide 36–81 binds gH/gL. DOI 10.1128/jvi.00575-07
- Silva et al. 2004: hydrophobic pocket mutants can lose fusion without losing HLA class II binding; F210A disrupts fusion. DOI 10.1128/jvi.78.11.5946-5956.2004
- Mullen et al. 2002: gp42–HLA-DR1 crystal 1KG0; HLA contacts include Y107 and R220. DOI 10.1016/s1097-2765(02)00465-3
- Kirschner et al. 2009: unbound gp42 crystal 3FD4; 158 loop 156–161. DOI 10.1016/j.str.2008.12.010
- UniProt mutagenesis: 107, 125, 160, 220 lose HLA binding and fusion; 210 binds HLA but cannot mediate fusion.

Recommended overlay core: none for a multi-virus fit. The experimental ectodomain island is approximately 86–221 (1KG0 modeled Cα 86–221; 3FD4 modeled Cα 83–222). Pipeline 88–222 is close to that crystal body but is labeled pLDDT in the current fit note.

## Ligands

Experimental complexes only.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1KG0 | X-ray 2.65 Å | HLA-DR1 plus HA peptide on the MHC | gp42 UniProt 86–221. Mullen 2002. No small-molecule ligand. |
| 3FD4 | X-ray 2.40 Å | none | Unbound gp42, UniProt 33–223. Modeled Cα 83–222. Kirschner 2009. |
| 5W0K | X-ray 3.10 Å | gH/gL and CL40 Fab | gp42 N-domain UniProt 47–81. Sathiyamoorthy 2017. |
| 5T1D | X-ray 3.10 Å | gH/gL and E1D1 Fab | gp42 chain maps to UniProt P0C6Z5, not P03205. Strain mismatch. |
| 6C5V | EM 4.8 Å | gH/gL, AMMO1 Fab; NAG | gp42 P03205; gL chain maps to Q1HVF6, not P03212. |
| 7S07 / 7S1B | X-ray | gH/gL/gp42 plus Fabs; NAG | Chen 2022. |
| 7YOY | cryo-EM | gH/gL-gp42 plus Fabs | Hong 2023. |
| 8TNN / 8TNT / 8TOO | X-ray | gp42 or gH/gL/gp42 plus Fabs; NAG on 8TNN/8TNT | Bu 2024. 8TOO is gp42–4C12, UniProt 85–223. |

HLA-DR and antibodies are protein partners. NAG is an experimental glycan on several complexes. Do not seat a docked HLA pose beyond the crystal.

## Sections (EBV gp42 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| cyto | 1–8 | Intravirion N-terminus | uniprot |
| tm | 9–29 | Transmembrane helix | uniprot |
| ecto | 30–36 | Cleavage / soluble-chain start | literature |
| nt1 | 37–56 | NT1 gH/gL-proximal stretch | literature |
| link | 57–66 | Between NT1 and NT2 | literature |
| nt2 | 67–96 | NT2 | literature |
| stalk | 97–110 | Approach to the lectin domain | literature |
| ctld | 111–217 | C-type lectin domain | literature |
| hla | 104–107 | HLA-contact loop, Y107 (nested) | literature |
| loop158 | 156–161 | 158 loop (nested) | literature |
| pocket | 185–210 | Hydrophobic-pocket residues Y185 and F210 (nested) | literature |
| r220 | 220 | HLA salt-bridge residue R220 | literature |
| ctail | 218–223 | C-terminus after the lectin domain | uniprot |

### cyto 1–8 — Intravirion N-terminus

function: UniProt topological domain 1–8, intravirion. Li et al. 1995: uncleaved signal anchors gp42. No point mutant in 1–8 was read here.

homologNote: No homolog window.

### tm 9–29 — Transmembrane helix

function: UniProt transmembrane 9–29. Li et al. 1995: membrane anchor is the uncleaved signal / hydrophobic N-terminus.

homologNote: No homolog window.

### ecto 30–36 — Cleavage / soluble-chain start

function: UniProt soluble gp42 chain starts at 34; potential cleavage 33–34. Spriggs et al. 1996 used an extracellular Fc fusion.

homologNote: No homolog window.

### nt1 37–56 — NT1 gH/gL-proximal stretch

function: Kirschner et al. 2007: five-residue deletions in 37–56 reduce fusion below 25% of wild type. NT1 is residues 37–56.

homologNote: No homolog window.

### link 57–66 — Between NT1 and NT2

function: Kirschner et al. 2007: deletions 57–61 and 62–66 reduce fusion only to about 50%.

homologNote: No homolog window.

### nt2 67–96 — NT2

function: Kirschner et al. 2007: NT2 is 67–96; deletions in 72–96 reduce fusion below 25%. Peptide 36–81 binds gH/gL with nanomolar affinity. PDB 5W0K models gp42 47–81 on gH/gL.

homologNote: No homolog window.

### stalk 97–110 — Approach to the lectin domain

function: UniProt C-type lectin starts at 111. Measured 1KG0 chain C Cα 86–221 and 3FD4 chain A 83–222 / chain B 76–222 have no gaps. Stalk 97–110 sits inside both crystals. No published point mutant limited to 97–110 was required for the HLA call.

homologNote: No homolog window.

### ctld 111–217 — C-type lectin domain

function: UniProt domain 111–217. Mullen et al. 2002: gp42 is a C-type lectin that binds HLA-DR1 on a surface distinct from canonical lectin ligand sites. Disulfides on UniProt: 99–138, 102–115, 128–214, 132–216, 192–208.

homologNote: No homolog window.

### hla 104–107 — HLA-contact loop, Y107 (nested)

function: Mullen et al. 2002: T104, R105, E106, Y107 contact HLA-DR1; Y107 hydrogen-bonds Eβ46. UniProt mutagenesis 107: loss of HLA class II binding and fusion. Silva et al. 2004 confirm the HLA-contact region.

homologNote: No homolog window.

### loop158 156–161 — 158 loop (nested)

function: Kirschner et al. 2009: 158 loop residues 156–161 shift between unbound and HLA-bound gp42 and line the hydrophobic pocket. UniProt mutagenesis 160: loss of HLA binding and fusion.

homologNote: No homolog window.

### pocket 185–210 — Hydrophobic-pocket residues Y185 and F210 (nested)

function: Silva et al. 2004: Y185F retains fusion; F210A binds HLA class II but loses fusion. UniProt mutagenesis 210: binds HLA but unable to mediate fusion. The hydrophobic pocket is required for fusion and is not the HLA site.

homologNote: No homolog window.

### r220 220 — HLA salt-bridge residue R220

function: Mullen et al. 2002: R220 salt-bridges HLA Eβ46. UniProt mutagenesis 220: loss of HLA binding and fusion competence.

homologNote: No homolog window.

### ctail 218–223 — C-terminus after the lectin domain

function: UniProt chain ends at 223. 1KG0 modeled Cα ends at 221. 3FD4 modeled Cα ends at 222. Residue 223 is outside both crystals. The window stays mixed. No published point mutant of 221–223 was read here. Cyto and TM stay UniProt.

homologNote: No homolog window.

## Whole-protein EBV function

gp42 complexes with gH/gL and is required for B-cell infection; antibody F-2-1 blocks B-cell infection and not epithelial infection (Li et al. 1995). Wang et al. 1998: gH/gL plus gp42 infects B cells; gH/gL without gp42 infects epithelial cells. DOI 10.1128/jvi.72.7.5552-5558.1998. gp42 binds HLA class II (Spriggs 1996; Mullen 2002). HLA binding and the hydrophobic pocket together support fusion triggering (Kirschner 2009; Silva 2004). Soluble gp42 can inhibit HLA class II antigen presentation (Spriggs 1996; UniProt FUNCTION).

## Gaps

- Homolog call is none.
- Pipeline core 88–222 is a pLDDT island on a singleton; crystal body is approximately 83–222.
- 5T1D gp42 chain is P0C6Z5, not B95-8 P03205.
- 6C5V gL chain is Q1HVF6, not P03212.
- Catalog group `ie` does not match the glycoprotein literature.
- Current trio JSON is UniProt-seeded. This file does not rewrite `public/data/trios/BZLF2.json`.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0.
- Bu et al. 2024. Epstein-Barr virus gp42 antibodies reveal sites of vulnerability for receptor binding and fusion to B cells. Immunity. DOI 10.1016/j.immuni.2024.02.008. PMID 38479361. PDB 8TNN / 8TNT / 8TOO.
- Chen et al. 2022. Epstein-Barr virus gH/gL has multiple sites of vulnerability for virus neutralization and fusion inhibition. Immunity. DOI 10.1016/j.immuni.2022.10.003. PMID 36306784. PDB 7S07 / 7S1B.
- Hong et al. 2023. Non-overlapping epitopes on the gHgL-gp42 complex. Cell Rep Med. DOI 10.1016/j.xcrm.2023.101296. PMID 37992686. PDB 7YOY.
- Kirschner et al. 2007. Binding-Site Interactions between Epstein-Barr Virus Fusion Proteins gp42 and gH/gL. J Virol. DOI 10.1128/jvi.00575-07.
- Kirschner et al. 2009. Structure of Epstein-Barr virus glycoprotein 42 suggests a mechanism for triggering receptor-activated virus entry. Structure 17:223–233. DOI 10.1016/j.str.2008.12.010. PMID 19217393. PDB 3FD4.
- Li, Turk & Hutt-Fletcher 1995. The Epstein-Barr virus (EBV) BZLF2 gene product associates with the gH and gL homologs of EBV. J Virol 69:3987–3994. DOI 10.1128/jvi.69.7.3987-3994.1995. PMID 7539502.
- Mullen et al. 2002. Structure of the Epstein-Barr virus gp42 protein bound to the MHC class II receptor HLA-DR1. Mol Cell 9:375–385. DOI 10.1016/s1097-2765(02)00465-3. PMID 11864610. PDB 1KG0.
- Sathiyamoorthy et al. 2016. Structural basis for Epstein–Barr virus host cell tropism mediated by gp42 and gHgL. Nat Commun. DOI 10.1038/ncomms13557. PMID 27929061. PDB 5T1D.
- Sathiyamoorthy et al. 2017. Inhibition of EBV-mediated membrane fusion by anti-gHgL antibodies. Proc Natl Acad Sci USA. DOI 10.1073/pnas.1704661114. PMID 28939750. PDB 5W0K.
- Silva et al. 2004. Mutational Analyses of Epstein-Barr Virus Glycoprotein 42 Reveal Functional Domains Not Involved in Receptor Binding but Required for Membrane Fusion. J Virol 78:5946–5956. DOI 10.1128/jvi.78.11.5946-5956.2004.
- Snijder et al. 2018. An Antibody Targeting the Fusion Machinery Neutralizes Dual-Tropic Infection and Defines a Site of Vulnerability on Epstein-Barr Virus. Immunity. DOI 10.1016/j.immuni.2018.03.026. PMID 29669253. PDB 6C5V.
- Spriggs et al. 1996. The extracellular domain of the Epstein-Barr virus BZLF2 protein binds the HLA-DR beta chain and inhibits antigen presentation. J Virol 70:5557–5563. DOI 10.1128/jvi.70.8.5557-5563.1996. PMID 8764069.
- Wang et al. 1998. Epstein-Barr Virus Uses Different Complexes of Glycoproteins gH and gL To Infect B Lymphocytes and Epithelial Cells. J Virol 72:5552–5558. DOI 10.1128/jvi.72.7.5552-5558.1998.

PDB DOIs: 10.2210/pdb1KG0/pdb; 10.2210/pdb3FD4/pdb; 10.2210/pdb5W0K/pdb.
