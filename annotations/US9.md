# HSV-1 US9 literature annotation

Priority chain: HSV-1 strain 17 US9, UniProt P06481, 90 aa (sequence version 1).
Homolog call: **none**. Catalog `homologs` lists only `hsv: US9`. `homologSource` is null.
This file is HSV-1-priority. PRV Us9 papers are labeled PRV. gE/gI (US8/US7) are partners assigned elsewhere. Overlay PDBs were not edited.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| HSV-1 | US9 | P06481 | 17 | 90 | single chain |
| EBV | — | — | — | — | no homolog |
| KSHV | — | — | — | — | no homolog |

Catalog `catalog.json` lists US9 as an HSV-only singleton. Alphaherpesvirus US9 family membership is not an EBV/KSHV overlay edge. PRV Us9 residue numbers are not transferred onto P06481.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1 (HHV-1), strain 17 |
| Gene | US9 |
| UniProt | P06481 (US9_HHV11), 90 aa, reviewed, sequence version 1 |
| Protein | Envelope protein US9; 10 kDa protein |
| Sequence source | UniProt P06481; strain 17 proteome UP000009294 |

UniProt PE 1. UniProt FUNCTION cites LaVail et al. 2007 and Snyder et al. 2008. UniProt TOPO_DOM 1–67; TRANSMEM 68–88; TOPO_DOM 89–90; topology evidence ECO:0000250. UniProt MOTIF 21–24 internalization, ECO:0000255. UniProt REGION 30–39 acidic. UniProt MOD_RES 34 and 36 phosphoserine by host CK2, ECO:0000255. UniProt PTM text is ECO:0000305. UniProt P06481 has no PDB cross-reference and no AlphaFoldDB cross-reference. RCSB UniProt search returned HTTP 204. AlphaFold API returned HTTP 404. This repo holds a ColabFold `public/structures/US9/priority.pdb` of 90 residues. Trio JSON `US9.json` has `fit` null.

P06481: 21–24 YPTA; 30–39 EAYYSESEDE; Y32 Y33; S34 S36; TM 68–88 VIACLLVAVLSGGFGALLMWL.

## Published domain / core cut

No experimental structure of HSV-1 US9.

Published experimental cuts on HSV-1 US9:

- Lyman et al. 2009: HSV-1 US9-EGFP is a type II membrane protein at the TGN; HSV-1 US9 did not complement PRV Us9-null anterograde spread. DOI 10.1128/jvi.00598-09. The paper does not print P06481 TM residue numbers.
- Pedrazzi et al. 2014: HSV-1 US9, 90 aa; strain F virus used for infection controls. Y32A/Y33A and S34A/S36A did not change standalone vesicle localization. DOI 10.1371/journal.pone.0104634. Those residue numbers match P06481.
- Snyder, Polcicova & Johnson 2008: HSV-1 US9 promotes axonal transport of capsids and glycoproteins. DOI 10.1128/jvi.01241-08
- Polcicova et al. 2005: US9-null HSV-1 impaired anterograde spread from ganglia. DOI 10.1073/pnas.0503230102
- McGraw et al. 2009: HSV-1 anterograde spread required gE and gI; US9 was dispensable in their systems, sometimes with reduced spread. DOI 10.1128/jvi.00633-09

PRV papers (Brideau 2000; Tomishima & Enquist 2001) mapped PRV Us9 acidic-cluster tyrosines and CK2 serines. Those PRV numbers are not HSV-1 US9 cuts.

Database cuts:

- UniProt TM 68–88 and CK2 sites 34/36 are similarity or sequence-analysis features.
- UniProt internalization motif 21–24 is sequence analysis. Lyman 2009 noted a conserved tyrosine-based or dileucine endocytic motif across Us9 homologs; P06481 21–24 is YPTA.

Recommended overlay core: none. `hasCore` stays false.

## Ligands

None. No US9 PDB.

## Sections (HSV-1 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–20 | Cytoplasmic N-terminus | uniprot |
| ypta | 21–24 | Predicted internalization motif YPTA | uniprot |
| acid | 30–39 | Acidic cluster, including Y32 Y33 S34 S36 | literature |
| basic | 50–67 | Arginine-rich stretch before the TM | literature |
| tm | 68–88 | Predicted type II TM helix | uniprot |
| ctail | 89–90 | Predicted luminal / virion-surface dipeptide | uniprot |

### acid (30–39)

function: Pedrazzi et al. 2014 mutated Y32/Y33 and S34/S36 on HSV-1 US9 and saw no change in standalone localization. UniProt marks S34 and S36 as CK2 phosphoserines by sequence analysis. PRV S51/S53 phosphorylation papers are PRV results.

homologNote: none.

### basic (50–67) and tm (68–88)

function: Lyman et al. 2009: HSV-1 US9 is type II; the arginine-rich stretch before the hydrophobic segment is a topology determinant, not a nuclear localization signal. UniProt TM 68–88 is predicted. Frame et al. had called HSV-1 US9 a tegument protein; Lyman et al. 2009 reclassified it as a membrane protein.

homologNote: none.

### ypta (21–24)

function: UniProt internalization motif, sequence analysis. No HSV-1 YPTA mutant paper was read.

homologNote: none.

## Whole-protein HSV-1 function

Loret et al. 2008: US9 detected in extracellular HSV-1 F virions. Lyman et al. 2009: type II TGN protein. Polcicova et al. 2005 and Snyder et al. 2008: US9 contributes to HSV-1 anterograde axonal transport. McGraw et al. 2009: US9 dispensable for anterograde spread in their neuron-culture and mouse models, with gE/gI essential. LaVail et al. 2007: US9 involved in axonal transport of nucleocapsids. UniProt FUNCTION follows the 2007/2008 papers. The essentiality of US9 for HSV-1 anterograde spread is an open disagreement between those papers.

## Gaps

- No experimental structure and no experimental ligand.
- UniProt TM and CK2 sites are not experimental P06481 maps.
- PRV Us9 residue numbers are not used as HSV-1 cuts.
- Polcicova/Snyder versus McGraw disagreement is recorded, not resolved.
- Strain F papers are labeled; a strain F versus 17 US9 alignment was not tabulated.

## Citations (DOI or PubMed verified)

1. McGeoch et al. 1985. DOI 10.1016/0022-2836(85)90320-1. PMID 2984429.
2. McGeoch et al. 1988. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.
3. Polcicova et al. 2005. PNAS 102:11462–11467. DOI 10.1073/pnas.0503230102.
4. LaVail et al. 2007. Neuroscience 146:974–985. DOI 10.1016/j.neuroscience.2007.02.010. PMID 17382478.
5. Snyder, Polcicova & Johnson 2008. J Virol 82:10613–10624. DOI 10.1128/jvi.01241-08. PMID 18753205.
6. Loret, Guay & Lippé 2008. J Virol 82:8605–8618. DOI 10.1128/jvi.00904-08. PMID 18596102.
7. Lyman, Kemp, Taylor & Enquist 2009. J Virol 83:6978–6986. DOI 10.1128/jvi.00598-09. PMID 19420087.
8. McGraw, Awasthi, Wojcechowskyj & Friedman 2009. J Virol 83:8315–8326. DOI 10.1128/jvi.00633-09.
9. Pedrazzi, Nash, Meucci & Brandimarti 2014. PLoS One 9:e104634. DOI 10.1371/journal.pone.0104634.
10. Brideau, Eldridge & Enquist 2000. J Virol 74:4549–4561. DOI 10.1128/jvi.74.10.4549-4561.2000. PRV only.
