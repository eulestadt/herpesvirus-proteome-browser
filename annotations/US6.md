# HSV-1 US6 literature annotation

Priority chain: HSV-1 strain 17 US6 / gD, UniProt Q69091, 394 aa (sequence version 1).
Homolog call: **none**. Catalog lists only `hsv: US6`.
This file is HSV-1-priority. Overlay PDBs were not edited.

Numbering note: many gD papers use mature numbering after the 25-residue signal. UniProt Q69091 numbering is used below. Mature residue n = UniProt n+25.

## Homolog call

**none.**

Strain notes:

- Catalog Q69091 is strain 17, 394 aa, signal 1–25.
- Patton gD UniProt P57083 differs from Q69091 at residues 4, 25, 30, 365, 367, and 369. Residue 30 is Val in strain 17 and Ala in Patton / KOS.
- KOS gD UniProt A1Z0Q5 differs from Q69091 at 25, 30, 365, 367, and 369.
- Structures 1JMA, 1L2G, 2C36, and 2C3A map to P57083, not Q69091.
- Structure 3SKU maps to UniProt Q991M3, not Q69091.
- Structure 3U82 maps to Q69091, strain 17.

## Domain / core cut

Catalog structure:

- 3U82, X-ray 3.16 Å, chain A UniProt 26–310, gD bound to nectin-1. Zhang et al. 2011. DOI 10.1038/ncomms1571. PMID 22146396. RCSB lists no nonpolymer. Zhang used mature numbering; visible residues mature P23–A253 = UniProt 48–278. DBREF maps PDB 1–285 to UniProt 26–310.

Patton / P57083 structures, labeled as not Q69091 coordinates:

- 1JMA gD–HVEM, Carfi et al. 2001, DOI 10.1016/s1097-2765(01)00298-2, PMID 11511370. HVEM contacts mature 7–15 and 24–32 = UniProt 32–40 and 49–57. NAG and sulfate on the entry.
- 1L2G unliganded truncated gD.
- 2C36 / 2C3A unliganded gD, Krummenacher et al. 2005, DOI 10.1038/sj.emboj.7600875, PMID 16292345. Zinc and chloride; glycans.
- 3SKU gD–nectin-1, Di Giovine et al. 2011, DOI 10.1371/journal.ppat.1002277, PMID 21980294. Q991M3.

UniProt Q69091:

- Signal 1–25; chain 26–394; virion surface 26–340; TM 341–361; intravirion 362–394
- TNFRSF14 interaction 26–57, by similarity to P57083
- Profusion 261–305, by similarity to HSV-2 Q05059. Cocchi et al. 2004 used mature numbering: profusion domain mature 261–305 = UniProt 286–330. UniProt 261–305 matches the Cocchi mature numbers, not Q69091 precursor numbers. This note uses Cocchi mature numbers converted to UniProt 286–330 and records the UniProt window separately.
- Disulfides 91–214, 131–227, 143–152 (Long et al. 1992, PMID 1328685)
- N-sites 119, 146, 287
- Binding sites 64 and 240 by similarity to P57083 / 2C36

Published cuts, converted to UniProt Q69091 where the paper used mature numbering:

- Carfi et al. 2001: Ig-like core mature 56–184 = UniProt 81–209; HVEM hairpin mature 1–32 = UniProt 26–57.
- Connolly et al. 2005: mature Y38 = UniProt Y63 is required for nectin-1 binding and nectin-1-dependent fusion. DOI 10.1128/jvi.79.2.1282-1295.2005. PMID 15613355.
- Cocchi et al. 2004: soluble gD mature 1–305 rescues gD-null virus; receptor sites mature 1–250; profusion mature 261–305. DOI 10.1073/pnas.0401883101. PMID 15123804.
- Fusco, Forghieri & Campadelli-Fiume 2005: profusion subdomains mature 260–285 and 285–310. DOI 10.1073/pnas.0503907102. PMID 15972328.
- Zhang et al. 2011: strain 17 gD–nectin-1 complex 3U82.
- Long et al. 1992: disulfide map. DOI 10.1128/jvi.66.11.6668-6685.1992.
- Avitabile et al. 2007: gD–gB–gH complexes. DOI 10.1128/jvi.01343-07. PMID 17670828.
- Li, Liao et al. 2019: gD–viperin interaction. DOI 10.3389/fimmu.2019.02810. PMID 31921110.

## Ligands

3U82: no ligand on RCSB. Do not seat Patton NAG, zinc, or HVEM on the strain 17 model as Q69091 coordinates. Nectin-1 is a receptor chain, not a gD ligand toggle.

## Sections (HSV-1 UniProt numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| signal | 1–25 | Signal peptide | uniprot |
| hvem | 26–57 | HVEM-binding N-terminus | literature |
| nectin | 48–278 | 3U82 visible nectin-1 interface window | literature |
| gap58 | 58–62 | Linker after the HVEM hairpin | literature |
| y63 | 63 | Tyr63 / mature Y38 nectin-1 hot spot | literature |
| gap64 | 64–80 | Linker before the Ig-like core | literature |
| ig | 81–209 | Ig-like core | literature |
| cys | 91–214 | Disulfide 91–214 | literature |
| gap210 | 210–278 | Ectodomain through the 3U82 C-edge | literature |
| gap279 | 279–285 | Ectodomain after the 3U82 C-edge | uniprot |
| pfd | 286–330 | Profusion domain, Cocchi mature 261–305 | literature |
| stem | 331–340 | Remaining ectodomain | uniprot |
| tm | 341–361 | Transmembrane helix | uniprot |
| ctail | 362–394 | Cytoplasmic tail | uniprot |

### hvem and y63

function: Carfi 2001 HVEM contacts, Patton structure. Strain 17 differs at UniProt 30 (Val versus Ala). Connolly 2005 Y38A blocks nectin-1. UniProt Q69091 residue 63 is Tyr.

homologNote: none.

### pfd 286–330

function: Cocchi 2004 and Fusco 2005 mature profusion domain, converted by +25. UniProt lists 261–305 by similarity; that window is the Cocchi mature numbering.

homologNote: none.

### 3U82 window

function: Zhang 2011 strain 17 complex. Visible mature 23–253 = UniProt 48–278. Measured 3U82 chain A author Cα 23–253, 231 residues, no gaps. Offset +25 maps exactly onto catalog Q69091 48–278.

### gap58 58–62, gap64 64–80, gap210 210–278

function: These windows sit entirely inside measured 3U82 UniProt 48–278. Confidence `literature` on that modeled-span rule. Patton crystals mapped to P57083 are not seated.

### gap279 279–285

function: Outside measured 3U82 UniProt 48–278. Confidence stays `uniprot`. Stem, TM, and C-tail stay outside 3U82.

## Whole-protein HSV-1 function

gD binds HVEM, nectin-1, and 3-O-sulfated heparan sulfate and triggers fusion with gB and gH/gL. Strain 17 structure is 3U82.

## Gaps

- Most classic gD crystals are Patton P57083 or Q991M3, not Q69091.
- Strain 17 differs from Patton at UniProt 30, inside the HVEM hairpin.
- UniProt profusion 261–305 is mature numbering.

## Citations

- Avitabile et al. 2007. DOI 10.1128/jvi.01343-07. PMID 17670828.
- Carfi et al. 2001. Mol Cell 8:169–179. DOI 10.1016/s1097-2765(01)00298-2. PMID 11511370. PDB 1JMA, P57083.
- Connolly et al. 2005. J Virol 79:1282–1295. DOI 10.1128/jvi.79.2.1282-1295.2005. PMID 15613355.
- Di Giovine et al. 2011. PLoS Pathog. DOI 10.1371/journal.ppat.1002277. PMID 21980294. PDB 3SKU, Q991M3.
- Cocchi et al. 2004. PNAS 101:7445–7450. DOI 10.1073/pnas.0401883101. PMID 15123804.
- Fusco, Forghieri & Campadelli-Fiume 2005. PNAS 102:9323–9328. DOI 10.1073/pnas.0503907102. PMID 15972328.
- Krummenacher et al. 2005. EMBO J. DOI 10.1038/sj.emboj.7600875. PMID 16292345. PDB 2C36, 2C3A.
- Li, Liao et al. 2019. Front Immunol. DOI 10.3389/fimmu.2019.02810. PMID 31921110.
- Long et al. 1992. J Virol 66:6668–6685. DOI 10.1128/jvi.66.11.6668-6685.1992. PMID 1328685.
- Zhang et al. 2011. Nat Commun 2:577. DOI 10.1038/ncomms1571. PMID 22146396. PDB 3U82, Q69091.
