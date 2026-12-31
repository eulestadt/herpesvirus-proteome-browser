# EBV BALF4 literature annotation

Priority chain: EBV B95-8 BALF4 / gB, UniProt P03188, 857 aa (sequence version 1).
Homologs: KSHV GK18 ORF8, UniProt F5HB81, 845 aa; HSV-1 strain 17 UL27, UniProt P10211, 904 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

## Homolog call

Glycoprotein B orthologs. The pairing is the conserved class III fusogen job plus the Glycoprotein_B domain.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BALF4 (gB) | P03188 | B95-8 | 857 |
| KSHV | ORF8 (gB) | F5HB81 | GK18 | 845 |
| HSV-1 | UL27 (gB) | P10211 | 17 | 904 |

Sources for the pairing:

- Zmasek et al. 2019 DAIO Table 2: Glycoprotein B_ABG.AbG is UL27 / BALF4 / ORF8, Pfam Glycoprotein_B. HCMV UL55 is a separate SOG. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Gong, Ooka, Matsuo & Kieff 1987: EBV glycoprotein homologous to HSV gB. DOI 10.1128/jvi.61.2.499-508.1987. PMID 3027378.
- Backovic, Jardetzky & Longnecker 2007: HSV-1 gB shares 29% identity with EBV gB; EBV and HHV-8 gB share 40% identity. DOI 10.1128/jvi.00758-07. PMID 17553877.
- Backovic, Longnecker & Jardetzky 2009: HSV-1 and EBV gB share 29% identity and 43% similarity. DOI 10.1073/pnas.0810530106. PMID 19196955.
- UniProt P03188, F5HB81, and P10211 recommended name Envelope glycoprotein B; similarity line herpesviridae glycoprotein B family.

Pairwise identity / similarity on `pipeline/work/BALF4/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 42.8% id / 63.6% sim, n=818
- EBV–HSV-1: 29.2% id / 46.9% sim, n=815
- KSHV–HSV-1: 27.9% id / 47.2% sim, n=809

The MSA EBV–HSV-1 identity matches Backovic 2007/2009. Catalog homolog edge is “UniProt recommended name identity: envelope glycoprotein b.”

Do not overlay HCMV UL55 on this trio. Zmasek 2019 places UL55 in a separate SOG.

## Domain / core cut

Backovic, Longnecker & Jardetzky 2009 crystal of a trimeric EBV gB ectodomain variant (PDB 3FVC). Construct: residues 23–685 of the immature protein, with fusion-loop substitutions W112H, Y113R, W193R, L194V, I195E, W196A. Electron density for residues 42–390 and 448–679. No density for 23–41, 391–447, or 680–685. Furin site 428–432 sits in the unresolved 391–447 loop.

Domain bounds from Backovic et al. 2009, using HSV-1 Heldwein nomenclature:

- Domain I: 89–294, contains fusion loops
- Domain II: 77–88 and 295–390
- Domain III: 52–68, 455–527, and 617–624
- Domain IV: 528–616 and 42–51
- Domain V: 625–679

UniProt P03188 topology: signal 1–21; chain 22–857; virion surface 22–732; transmembrane 733–753; intravirion 754–857. Furin cleavage site 432–433. Fusion regions 108–114 and 192–200. Disordered 398–453 and 832–857. Oligomerization region 561–620. MPR 678–730 and 709–729.

Published experimental cuts:

- Backovic et al. 2007: WY112–113 and WLIW193–196 substitutions to alanine, glutamate, or HSV-1 HR / RVEA abolish epithelial and B-cell fusion. DOI 10.1128/jvi.00758-07.
- Backovic et al. 2007 Virology: furin motif RRRRR 428–432; virion gB is mostly cleaved into 78 kDa and 58 kDa fragments. DOI 10.1016/j.virol.2007.06.031. PMID 17655906.
- Sorem & Longnecker 2009: gB Δfurin is uncleaved; fusion falls 52% with epithelial cells and 28% with B cells. DOI 10.1099/vir.0.007237-0. PMID 19218203.
- Reimer et al. 2009: 28 linker insertions; insertions between 561 and 620 disrupt oligomerization; only gB30, gB421, and gB832 retained fusion, and only gB421 and gB832 complemented gB-null virus. DOI 10.1128/jvi.01817-08. PMID 18987135.
- Haan, Lee & Longnecker 2001: cytoplasmic tail 802–816 required for fusion; 817–841 negatively regulates fusion. DOI 10.1006/viro.2001.1141. PMID 11882994.

Pipeline `fit.json` core 477–622 is a pLDDT island. That window overlaps domain III and domain IV and is not a Backovic 2009 domain bound.

Recommended overlay core for a later rebuild: EBV 42–679, the 3FVC modeled ectodomain, omitting unresolved 391–447 from the Kabsch fit if those residues are missing from a rebuilt model. If the pipeline keeps 477–622, the fit note must say pLDDT island.

## Ligands

Verified experimental glycans only. No receptor, antibody counted as a gB ligand, or docked fusion-loop pose.

| PDB | Method | Resolution | Ligand | Notes |
| --- | --- | --- | --- | --- |
| 3FVC | X-ray | 3.20 Å | NAG | UniProt P03188. Fusion-loop mutant. Backovic et al. 2009. Paper: single NAG at Asn163, Asn290, Asn629. PDB DOI 10.2210/pdb3FVC/pdb. |
| 9ZUF | cryo-EM | 4.40 Å | NAG; branched Man-Man-NAG-NAG | UniProt P03188. Prefusion-stabilized deliDoP / I5350A2h construct. RCSB citation: McCallum & Veesler, “To be published.” No paper DOI on the entry. PDB DOI 10.2210/pdb9ZUF/pdb. |

RCSB UniProt search for P03188 returned only 3FVC and 9ZUF. Related EBV gB structures 7FBI, 9OAL, and 9YKA map to UniProt P0C762, not P03188. They are not used as B95-8 ligands here.

Do not seat a receptor peptide or an HSV-1 gB glycan on BALF4.

## Sections (EBV numbering)

Backovic 2009 domains are discontinuous. Section ranges below are contiguous slices that cover those domains plus UniProt topology. Nested fusion-loop and furin windows sit inside parent slices.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–21 | Signal peptide | uniprot |
| ntip | 22–41 | Mature N-terminus unresolved in 3FVC | literature |
| div_n | 42–51 | Domain IV N-terminal piece | literature |
| d3_n | 52–68 | Domain III N-terminal piece | literature |
| d2_n | 77–88 | Domain II N-terminal piece | literature |
| d1 | 89–294 | Domain I | literature |
| fl1 | 108–114 | Fusion-loop window 1 | literature |
| fl1core | 112–113 | WY fusion-loop core | literature |
| fl2 | 192–200 | Fusion-loop window 2 | literature |
| fl2core | 193–196 | WLIW fusion-loop core | literature |
| d2_c | 295–390 | Domain II C-terminal piece | literature |
| furinloop | 391–447 | Unresolved furin loop | literature |
| furin | 428–432 | Furin motif RRRRR | literature |
| d3_c | 455–527 | Domain III central piece | literature |
| div_c | 528–616 | Domain IV C-terminal piece | literature |
| oligo | 561–620 | Oligomerization window | literature |
| d3_end | 617–624 | Domain III C-terminal piece | literature |
| dv | 625–679 | Domain V | literature |
| ins675 | 675–676 | MPR-boundary insertion gB675 (nested) | literature |
| mpr | 680–732 | Membrane-proximal region | literature |
| tm | 733–753 | Transmembrane helix | literature |
| ctail | 754–857 | Cytoplasmic tail | literature |
| ypgi | 768–771 | YPGI endocytosis motif (nested) | literature |
| fusion_pos | 802–816 | Tail segment required for fusion | literature |
| fusion_neg | 817–841 | Tail segment that negatively regulates fusion | literature |
| rrrr | 836–839 | Arginine retention motif RRRR (nested) | literature |
| yhdp | 840–843 | YHDP motif (nested) | literature |
| ll | 849–850 | LL motif (nested) | literature |
| cterm | 844–857 | Distal tail after gB843 | literature |

### signal 1–21 and ntip 22–41

function: UniProt signal 1–21; chain starts at 22. Backovic et al. 2009: no density for residues 23–41.

homologNote: UniProt F5HB81 signal is 1–26; P10211 signal is 1–30. Do not copy EBV 1–21 onto the homologs.

### d1 89–294, fl1 108–114, fl1core 112–113, fl2 192–200, fl2core 193–196

function: Backovic et al. 2009 domain I 89–294. Backovic et al. 2007: WY112–113 and WLIW193–196 are required for fusion. UniProt records fusion regions 108–114 and 192–200 and mutagenesis 112–113 and 193–196 as loss of epithelial fusion. The crystal used HSV-1-like substitutions at those residues, so 3FVC does not show the wild-type WY / WLIW side chains.

homologNote: MSA pairs EBV 108–114 with KSHV 124–130 and HSV 173–179; EBV 192–200 with KSHV 208–216 and HSV 257–265. HSV-1 fusion loops VWFGHRY 173–179 and RVEAFHRY 258–265 are Hannah et al. 2007, DOI 10.1128/jvi.02755-06. KSHV native loops are LT128–129 and WFPGI209–213 (Fang et al. 2025; Ito et al. 2025). Do not paste EBV WY/WLIW onto HSV-1 or KSHV.

### d2_n, d2_c, d3_n, d3_c, d3_end, div_n, div_c, dv

function: Backovic et al. 2009 domain bounds listed above. Domain III includes the long central helix. Domain IV is the crown. Domain V inserts into the trimer interface. Zhang et al. 2022: neutralizing antibodies 3A3 and 3A5 bind D-II and D-IV. DOI 10.1073/pnas.2202371119. PMID 35917353. That cryo-EM structure is PDB 7FBI on UniProt P0C762.

homologNote: Heldwein et al. 2006 HSV-1 domain I is 154–363. Those numbers are HSV-1 KOS / P06437, not EBV.

### furinloop 391–447 and furin 428–432

function: Backovic et al. 2009: residues 391–447 unresolved; furin site 428–432. Backovic et al. 2007 Virology: RRRRR 428–432. Sorem & Longnecker 2009: deleting the furin motif blocks cleavage and reduces fusion. UniProt cleavage site 432–433; mutagenesis 428–432 complete loss of proteolytic cleavage. UniProt disordered 398–453.

homologNote: HSV-1 gB is generally uncleaved; Heldwein 2006 noted a tryptic nick near Arg474–Lys475. KSHV furin motif on F5HB81 is RKRRS 437–441. Do not copy EBV RRRRR onto HSV-1.

### oligo 561–620

function: Reimer et al. 2009: insertions around 597, 602, and 620 blocked complex oligomers; abstract states insertions between 561 and 620 disrupt oligomerization. UniProt oligomerization region 561–620.

homologNote: No KSHV or HSV-1 linker scan of the MSA-paired window was read here.

### mpr, tm, ctail and nested tail motifs

function: Reimer et al. 2009: insertions gB675, gB703, and gB717 abolished fusion; gB734 in the transmembrane domain reached the surface but did not form higher-order oligomers. Garcia et al. 2013: CTD truncations map YPGI 768–771, RRRR 836–839, YHDP 840–843, and LL 849–850; short truncations are fusion-null on B cells. Haan et al. 2001: 802–816 required for fusion; 817–841 negative regulator. Chen et al. 2014: gB843 is hyperfusogenic. Signal 1–21 stays UniProt.

homologNote: Cooper et al. 2018 solved HSV-1 full-length gB MPR/TMD/CTD (PDB 5V2S). That pedestal is HSV-1 biology. UniProt F5HB81 TM is 733–753, same numbers as EBV by coincidence of length, not a transferred EBV result.

## Whole-protein EBV function

UniProt P03188 FUNCTION: envelope spike; attachment to heparan sulfate; fusion with gH/gL; possible nuclear-egress fusion. SUBUNIT: disulfide-linked homotrimer. PTM: furin cleavage into two disulfide-linked subunits. Haan et al. 2001: gB is required for EBV glycoprotein-mediated fusion with B cells. Johannsen et al. 2004: gB is present on purified EBV virions.

## Gaps

- 3FVC is a fusion-loop mutant. Wild-type fusion-loop side chains are not in that crystal.
- 9ZUF has no published paper DOI on RCSB.
- 7FBI, 9OAL, and 9YKA use UniProt P0C762, not B95-8 P03188.
- Pipeline core 477–622 is a pLDDT island.
- UniProt lists two overlapping MPR windows, 678–730 and 709–729.
- Reimer 2009 abstract oligomerization window 561–620 is wider than the 597–620 sentence in the results. Both are recorded.
- McCool et al. 2026 prefusion EBV gB paper DOI 10.1038/s41467-025-67969-x reports PDB 9OAL / 9YKA on P0C762.

## Citations

- Backovic, Jardetzky & Longnecker 2007. J Virol 81:9596–9600. DOI 10.1128/jvi.00758-07. PMID 17553877.
- Backovic, Leser, Lamb, Longnecker & Jardetzky 2007. Virology 368:102–113. DOI 10.1016/j.virol.2007.06.031. PMID 17655906.
- Backovic, Longnecker & Jardetzky 2009. Proc Natl Acad Sci U S A 106:2880–2885. DOI 10.1073/pnas.0810530106. PMID 19196955. PDB 3FVC.
- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Cooper, Georgieva, Borbat, Freed & Heldwein 2018. Nat Struct Mol Biol 25:416–424. DOI 10.1038/s41594-018-0060-6. PMID 29728654.
- Fang et al. 2025. Adv Sci 12:e2502231. DOI 10.1002/advs.202502231. PMID 40285648.
- Gong, Ooka, Matsuo & Kieff 1987. J Virol 61:499–508. DOI 10.1128/jvi.61.2.499-508.1987. PMID 3027378.
- Garcia, Chen & Longnecker 2013. mBio 4:e00571-12. DOI 10.1128/mBio.00571-12. PMID 23341550.
- Chen, Zhang, Jardetzky & Longnecker 2014. J Virol 88:11686–11695. DOI 10.1128/jvi.01349-14. PMID 25100836.
- Haan, Lee & Longnecker 2001. Virology 290:106–114. DOI 10.1006/viro.2001.1141. PMID 11882994.
- Hannah, Heldwein, Bender, Cohen & Eisenberg 2007. J Virol 81:4858–4865. DOI 10.1128/jvi.02755-06. PMID 17314168.
- Heldwein et al. 2006. Science 313:217–220. DOI 10.1126/science.1126548. PMID 16840698.
- Ito, Zhen, Xie, Huang, Silva, Wu & Zhou 2025. J Virol 99:e01533-24. DOI 10.1128/jvi.01533-24. PMID 39818969.
- Johannsen et al. 2004. Proc Natl Acad Sci U S A 101:16286–16291. DOI 10.1073/pnas.0407320101. PMID 15534216.
- McCool et al. 2026. Nat Commun. DOI 10.1038/s41467-025-67969-x. PMID 41484092.
- Reimer, Backovic, Deshpande, Jardetzky & Longnecker 2009. J Virol 83:734–747. DOI 10.1128/jvi.01817-08. PMID 18987135.
- Sorem & Longnecker 2009. J Gen Virol 90:591–595. DOI 10.1099/vir.0.007237-0. PMID 19218203.
- Zhang et al. 2022. Proc Natl Acad Sci U S A 119. DOI 10.1073/pnas.2202371119. PMID 35917353.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.

Homolog-only papers used in homologNote lines are cited in ORF8.md and UL27.md.
