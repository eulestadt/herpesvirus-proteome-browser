# KSHV ORF26 literature annotation

Priority chain: KSHV GK18 ORF26 / Tri2, UniProt F5HGN8, 305 aa (sequence version 1).
Homologs: EBV B95-8 BDLF1, UniProt P25214, 301 aa; HSV-1 strain 17 UL18, UniProt P10202, 318 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same triplex-dimer ortholog set as BDLF1.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF26 | F5HGN8 | GK18 | 305 |
| EBV | BDLF1 | P25214 | B95-8 | 301 |
| HSV-1 | UL18 (VP23) | P10202 | 17 | 318 |

Sources: Zmasek et al. 2019 DAIO Table 2, DOI 10.1016/j.virol.2019.01.005; Henson et al. 2009 Table 1, DOI 10.1128/jvi.01733-08; UniProt F5HGN8 recommended name Triplex capsid protein 2.

MSA: KSHV–EBV 49.5% id / 69.4% sim, n=301; KSHV–HSV-1 19.7% id / 38.6% sim, n=295.

## Domain / core cut

RCSB UniProt search for catalog F5HGN8 returned only 6PPB (4.30 Å, Gong et al. 2019). 6PPD and 6PPH map Tri2 to UniProt C7E5A9. Dai et al. 2018 PDB 6B43 maps Tri2 to C7E5A9. DOI 10.1016/j.cell.2019.07.035. PMID 31447177. DOI 10.1038/nature25438. PMID 29342139.

Dai et al. 2018: two Tri2 molecules plus one Tri1 form the triplex; Tri2A and Tri2B embracing arms dimerize; disulfide bonds between Tri2A and Tri2B are shown, including Cys212 and Cys222 in the figure legend used here.

Gong et al. 2019 mutated the triplex hydrophobic groove: Tri2-A216R, Tri2-L217R, Tri2-A216R/L217R, and Tri2-V244R. All decreased virion production; Tri2-A216R/L217R was under the detection limit. DNA replication and RNA transcription were not significantly affected.

Neither paper printed a full numbered clamp / trunk / embracing-arm table for ORF26 in the main text used here.

UniProt F5HGN8: chain 1–305; no domain features.

Recommended overlay core if KSHV is priority: do not copy EBV Liu 2020 BDLF1 bounds onto ORF26 as KSHV paper cuts.

## Ligands

No small-molecule ligand. 6PPB, 6PPD, 6PPH, and 6B43 nonpolymer and branched counts are 0.

| PDB | Method | Resolution | UniProt mapping |
| --- | --- | --- | --- |
| 6PPB | cryo-EM | 4.30 Å | F5HGN8 |
| 6PPD | cryo-EM | 3.70 Å | C7E5A9, not catalog |
| 6PPH | cryo-EM | 3.80 Å | C7E5A9, not catalog |
| 6B43 | cryo-EM | 4.20 Å | C7E5A9, not catalog |

## Sections (KSHV numbering)

No numbered KSHV domain table was read. One chain section plus the published mutant window.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–305 | Full chain | uniprot |
| groove | 216–244 | CATC-groove mutant window | literature |
| cys212 | 212 | Dai 2018 Cys212 | literature |
| cys222 | 222 | Dai 2018 Cys222 | literature |

### chain 1–305 — Full chain

function: UniProt chain 1–305. Dai et al. 2018 model Tri2A and Tri2B without a numbered domain table in the main text used here. Nested literature rows cys212 and cys222 record Dai et al. 2018 BAC16 Cys212 and Cys222. Dai Tri2 windows 2–141, 142–282, and 283–305 stay refused.

homologNote: EBV Liu et al. 2020 clamp 1–89, trunk 90–191 and 282–299, embracing arm 192–281.

### groove 216–244 — CATC-groove mutant window

function: Gong et al. 2019 Tri2-A216R, L217R, A216R/L217R, and V244R. A216R/L217R virion production under detection limit.

homologNote: EBV Li et al. 2020 Tri2A loop 163–167 inserts into a BGLF1 groove. That is an EBV result.

Live `BDLF1.json` `segmentsByPriority.kshv` carries nested literature rows cys212 and cys222. Covering chain and groove rows stay.

## Whole-protein KSHV function

Dai et al. 2018: ORF26 is Tri2. Gong et al. 2019: groove mutants reduce virion production. UniProt F5HGN8 FUNCTION is the family triplex text.

## Gaps

- Catalog F5HGN8 experimental coverage is 6PPB only among the Gong 2019 set; 6PPD/6PPH/6B43 map to C7E5A9.
- No numbered KSHV ORF26 domain table was read.
- No small-molecule ligand.

## Citations

- Dai et al. 2018. Nature 553:521–525. DOI 10.1038/nature25438. PMID 29342139.
- Gong et al. 2019. Cell. DOI 10.1016/j.cell.2019.07.035. PMID 31447177.
- Henson et al. 2009. J Virol 83:3877–3890. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Liu et al. 2020. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- Li et al. 2020. Cell Res 30:873–884. DOI 10.1038/s41422-020-0363-0. PMID 32620850.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
