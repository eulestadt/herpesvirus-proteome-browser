# HSV-1 US8 literature annotation

Priority chain: HSV-1 strain 17 US8 / gE, UniProt P04488, 550 aa (sequence version 1).
Homolog call: **none**. Catalog lists only `hsv: US8`. Partner protein is gI / US7.
Overlay PDBs were not edited.

## Homolog call

**none.**

Structures on UniProt P04488:

- 2GIY, X-ray 1.78 Å, chains A/B = 213–390, CgE. Sprague et al. 2006. RCSB source strain KOS. UniProt maps P04488. No nonpolymer.
- 2GJ7, X-ray 5.00 Å, gE chains E/F = 21–419 plus Fc. Sprague et al. 2006. RCSB source KOS; DBREF maps gE to P04488 21–419. Deposited ATOM records contain Fc and gE only; gI is absent from the coordinate file. No nonpolymer.

A KOS gE UniProt entry was not found in this pass. Strain 17 numbering is used because UniProt P04488 maps both PDBs. The KOS source line is recorded.

## Domain / core cut

UniProt P04488:

- Signal 1–20; chain 21–550; virion surface 21–419; TM 420–440; intravirion 441–550
- Fc-binding 235–380
- VP22 / UL11 interaction 470–495
- Internalization motifs 463–466 and 472–475
- Acidic 476–484; phosphoserine 476, 477, 503
- Disulfides 271–297, 280–289, 314–323 from 2GIY / Sprague 2006
- 2GIY secondary structure 221–387

Published cuts (precursor / strain 17 numbering unless noted):

- Basu et al. 1995: linker insertions between 235 and 380 lost monomeric IgG binding. Insertions at 235 and 264 lost gI co-precipitation. DOI 10.4049/jimmunol.154.1.260. PMID 7995945.
- Rizvi & Raghavan 2001: protease boundary near mature residue 188 = UniProt 208. NgE binds gI; CgE is the Fc domain in Sprague 2006. DOI 10.1128/jvi.75.23.11897-11901.2001.
- Sprague et al. 2006: CgE residues 213–390, precursor numbering with residue 1 as the leader start. CgE binds Fc at the CH2–CH3 interface. 2GIY 1.78 Å; 2GJ7 5 Å. DOI 10.1371/journal.pbio.0040148. PMID 16646632.
- Johnson et al. 1988 and Johnson et al. 2001; Sprague 2004; Farnsworth 2006: Fc receptor and junction sorting with gI.
- Farnsworth, Wisner & Johnson 2007: cytoplasmic residues required for secondary envelopment and VP22 / UL11 binding. Binding depended primarily on residues 495 to 550. Farnsworth & Johnson 2006 stated gE numbering includes the signal sequence and is based on HSV-1 strain 17. Catalog P04488 495–550 starts PDSPSTNGSG and ends SSVFW. DOI 10.1128/jvi.01842-06. PMID 17035313.
- O'Regan et al. 2007: VP22 interaction with gE tail. DOI 10.1016/j.virol.2006.08.024. PMID 16997344.
- Stylianou et al. 2009: VP22 recruitment via gE. DOI 10.1128/jvi.00069-09. PMID 19279114.
- Miriagou et al. 2000: cytoplasmic tail phosphorylated. DOI 10.1099/0022-1317-81-4-1027. PMID 10725429.
- Hope & Marsden 1983: sulfation. DOI 10.1099/0022-1317-64-9-1943. PMID 6310034.

UniProt gI-interaction window 63–88 is a similarity call. Basu 1995 and Rizvi 2001 place gI interaction in the N-terminal ectodomain, with insertion effects at 235 and 264. Both cuts are recorded.

## Ligands

2GJ7 contains IgG1 Fc. Fc is the experimental ligand of the complex. 2GIY has no ligand. Do not seat a docked antibody.

## Sections (HSV-1 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| signal | 1–20 | Signal peptide | uniprot |
| nge | 21–208 | NgE, gI-binding N-terminal domain | literature |
| linker | 209–212 | NgE / CgE boundary | literature |
| cge | 213–390 | CgE crystal domain | literature |
| fc | 235–380 | Fc-binding window | literature |
| gi_ins | 235 and 264 | Insertions that lost gI co-precipitation | literature |
| stem | 391–419 | Remaining ectodomain | uniprot |
| tm | 420–440 | Transmembrane helix | uniprot |
| ctail | 441–550 | Cytoplasmic tail | uniprot |
| tegument | 470–495 | VP22 and UL11 interaction window | literature |
| ct495550 | 495–550 | C-terminal VP22/UL11 window 495–550 (nested) | literature |
| acid | 476–484 | Acidic cluster | uniprot |

### nge and cge

function: Rizvi 2001 NgE–gI complex. Sprague 2006 CgE 213–390 crystal. Basu 1995 Fc window 235–380.

homologNote: none.

### ctail and tegument

function: Farnsworth, Wisner & Johnson 2007 cytoplasmic requirements. UniProt 470–495. Nested literature row ct495550 is Farnsworth, Wisner & Johnson 2007 residues 495–550 on strain-17 numbering stated by Farnsworth & Johnson 2006. Miriagou 2000 phosphorylation.

## Whole-protein HSV-1 function

gE, with gI, is an IgG Fc receptor and a cell-junction sorting glycoprotein. CgE is the crystallographic Fc-binding domain.

## Gaps

- 2GIY and 2GJ7 source strain is KOS; UniProt maps P04488.
- 2GJ7 coordinates omit gI.
- UniProt 63–88 gI window is by similarity.

## Citations

- Basu et al. 1995. J Immunol 154:260–267. DOI 10.4049/jimmunol.154.1.260. PMID 7995945.
- Farnsworth & Johnson 2006. DOI 10.1128/jvi.80.7.3167-3179.2006.
- Farnsworth, Wisner & Johnson 2007. DOI 10.1128/jvi.01842-06. PMID 17035313.
- Hope & Marsden 1983. DOI 10.1099/0022-1317-64-9-1943. PMID 6310034.
- Johnson et al. 1988. DOI 10.1128/jvi.62.4.1347-1354.1988. PMID 2831396.
- Johnson et al. 2001. DOI 10.1128/jvi.75.2.821-833.2001. PMID 11134295.
- Miriagou et al. 2000. DOI 10.1099/0022-1317-81-4-1027. PMID 10725429.
- O'Regan et al. 2007. DOI 10.1016/j.virol.2006.08.024. PMID 16997344.
- Rizvi & Raghavan 2001. DOI 10.1128/jvi.75.23.11897-11901.2001. PMID 11689673.
- Sprague, Martin & Bjorkman 2004. DOI 10.1074/jbc.m313281200. PMID 14734541.
- Sprague, Wang, Baker & Bjorkman 2006. PLoS Biol 4:e148. DOI 10.1371/journal.pbio.0040148. PMID 16646632. PDB 2GIY, 2GJ7.
- Stylianou et al. 2009. DOI 10.1128/jvi.00069-09. PMID 19279114.
