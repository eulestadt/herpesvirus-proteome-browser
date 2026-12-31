# KSHV ORF21 — thymidine kinase

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers already cited in `lib/citations.ts`, the locked BXLF1 trio JSON, and the gold-standard TK browser. KSHV sentences stay on KSHV papers. EBV BXLF1 centriole targeting and HSV-1 nuclear TK results are labeled comparators. Gill 2015 tyrosine-kinase and cell-contraction findings are KSHV ORF21 biology.

This file is KSHV-priority. Numbering is KSHV GK18, UniProt F5HB62. Overlay PDBs, fit numbers, ligands, and `public/data/trios/BXLF1.json` were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF21 |
| UniProt | F5HB62, 580 aa, reviewed |
| Protein | Thymidine kinase |
| Sequence source | Locked trio JSON; UniProt F5HB62 |

Gill 2005: KSHV TK is a cytoplasmic phosphoprotein that alters cell morphology and adhesion. Gill 2015: KSHV-TK is a tyrosine kinase that disrupts focal adhesions and induces Rho-mediated cell contraction. Those papers are the KSHV function sources for this page.

## Homolog call

Same locked TK trio as BXLF1.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF21 | F5HB62 | GK18 | 580 |
| EBV | BXLF1 | P03177 | B95-8 | 607 |
| HSV-1 | UL23 | P0DTH5 | 17 | 376 |

MSA identity on the locked trio alignment, ungapped columns:

- KSHV–EBV: 33.0% id, n=525
- KSHV–HSV-1: 14.9% id, n=349

Gill 2005 treats KSHV ORF21 as the gamma-2 TK with a novel N-terminal domain. Gill 2007 places KSHV TK in the cytoplasmic class, distinct from centrosomal EBV TK.

## Locked overlay core and fit

The locked overlay is stored on EBV numbering. Do not recompute.

| Homolog | Cα n | RMSD |
| --- | --- | --- |
| KSHV ORF21 | 263 | 0.93 Å |
| HSV-1 UL23 | 170 | 1.44 Å |

EBV core 291–561. KSHV MSA partner of that core is the kinase body used for the 263 Cα fit. Gill 2005 experimental KSHV cuts: N-terminus 1–253; kinase 254–531; C-terminus 532–580. Those paper cuts are not a replacement Kabsch core.

## Ligands

Same locked HSV crystal poses as BXLF1. Not docked KSHV poses.

- Thymidine: 1KIM dT, Champness/Sanderson, transferred with the HSV kinase (Cα RMSD 0.69 Å, n=298).
- ATP toggle: 1VTK ADP at the ATP site, Wild/Schulz (Cα RMSD 0.65 Å, n=308). Wild 1995 assigned ATP; Wild 1997 corrected the crystal ligand to ADP.

Gill 2015 used a kinase-dead KSHV mutant, not a KSHV–nucleotide crystal.

## Sections (KSHV ORF21 numbering)

Locked JSON ranges remapped to KSHV. Confidence `literature` where Gill 2005 or Gill 2015 names the cut or residue; kinase-site chemistry that was measured on EBV or HSV is labeled as homology.

| id | KSHV | EBV | HSV-1 | title |
| --- | --- | --- | --- | --- |
| front | 1–191 | 1–243 | 1–22 | MSA partner of the EBV front half |
| ptap | 68–71 | 123–126 | — | PTVP tetrapeptide |
| approach | 192–227 | 244–266 | 23–28 | Approach toward the kinase |
| rvpi | 228–231 | 267–270 | 29–32 | AVPV, sequence partner of EBV RVPI |
| hinge | 232–259 | 271–290 | 33–55 | Crosses the 253/254 domain cut |
| ploop | 260–267 | 291–298 | 56–63 | ATP loop |
| connector | 268–285 | 299–315 | 64–81 | Chain between ATP loop and catalytic base |
| base | 286–294 | 316–324 | 82–90 | Catalytic-base loop |
| wall | 295–324 | 325–354 | 91–124 | Wall of the nucleoside pocket |
| qmkf | 325–328 | 355–358 | 125–128 | QNKF sandwich face |
| to-drh | 329–360 | 359–390 | 129–160 | Approach to the DRH motif |
| drh | 361–365 | 391–395 | 161–165 | FDRHL |
| turn | 366–370 | 396–400 | 166–170 | Loop into the stacking helix |
| stack | 371–376 | 401–406 | 171–176 | Stacking helix |
| crossover | 377–414 | 407–444 | 177–215 | Crossing the domain to the lid |
| lid | 415–425 | 445–455 | 216–226 | Arginine lid |
| body | 426–487 | 456–517 | 227–281 | Body of the kinase behind the lid |
| site6 | 488–493 | 518–523 | 284–289 | Remote helix / Site 6 |
| core-end | 494–531 | 524–561 | 290–323 | End of the kinase; Gill 254–531 ends here |
| lobe | 532–580 | 562–607 | 324–374 | C-terminal lobe with WTEIY |

Published KSHV windows that do not match the MSA front range: Gill 2005 N-terminus 1–253; polyproline 141–175; kinase 254–531. Y65, Y85, and Y120 sit inside the locked front / PTVP neighborhood and are Gill 2015 residues.

### front (1–191), ptap (68–71), and published N-terminus 1–253

Function: Gill 2005: KSHV TK 1–253 is the unique N-terminal domain. Expressed alone, 1–253 is nuclear and colocalizes with nuclear speckles. The first 141 aa are dispensable for localization and cell-shape change. Amino acids 141–175, beginning with polyproline, are critical for reticular cytoplasmic localization and morphological change. KSHV TK 175–580 loses the network and is diffuse in the cytoplasm; further truncation to 207–580 redistributes toward the nucleus.

Gill 2015: autophosphorylation of Y65, Y85, and Y120 is required for focal-adhesion disassembly and cell contraction. Phospho-Y65 and phospho-Y85 bind Crk SH2 domains; phospho-Y120 binds PI3-kinase p85. Y65F or Y85F alone still contracts cells; Y65/Y85F and Y65/Y85/Y120F do not. Sequence on F5HB62: Tyr65, Tyr85, Tyr120.

PTVP 68–71 is the MSA partner of EBV PTAP. Gill 2007 discussed EBV PTAP as a TSG101 analogy. No KSHV paper used here measured a PTVP–TSG101 interaction.

HomologNote: EBV 1–243 is dispensable for kinase activity and for centriole targeting (Gustafson 1998; Gill 2007). EBV TK is centrosomal, not a cytoplasmic tyrosine kinase. HSV 1–22 is the start of the HSV NLS, not a gamma N-terminal domain (Degreve 1998). Do not write Gill 2015 contraction onto BXLF1.

### approach (192–227), rvpi (228–231), hinge (232–259)

Function: Locked MSA windows. Gill 2005 did not test KSHV 192–227 as an address. AVPV 228–231 is sequence-similar to EBV RVPI and is not a published KSHV centriole signal. Hinge 232–259 crosses the Gill 2005 253/254 cut: 254–580 and 254–531 are nuclear.

HomologNote: EBV RVPI 267–270 is necessary and not sufficient for centriolar targeting (Gill 2007). HSV LRPR 29–32 sits inside the Degreve 1998 NLS. Those are homolog localization results.

### ploop (260–267) through stack (371–376)

Function: Gill 2015 kinase-dead KSHV-TK-DEAD changes G260, G263, and G265 to valine. That mutant loses tyrosine phosphorylation, is diffuse in the cytoplasm, does not form the reticular network, and does not induce contraction. Sequence on F5HB62: P-loop GVMGVGKS at 260–267; Glu287 in PEPM; QNKF at 325–328; FDRHL at 361–365; VFPLMH at 371–376; Met262 where HSV has His58; Phe328 and Phe372 as the gamma sandwich aromatics.

No KSHV paper used here mutated Glu287, the DRH residues, or Phe372. Those assignments stay homology to Wild 1997, Wu 2004, and Wu, Hsu & Chen 2005.

HomologNote: EBV G294V / K297 / T298 mutants are Wu, Hsu & Chen 2005. EBV D392E, R393H, His394, F402Y, and F402S are Wu 2004. HSV Glu83, Gln125, Met128, Tyr101, and Tyr172 are Wild 1997 crystal contacts. None of those residue numbers is KSHV numbering.

### lid (415–425), body, site6, core-end (494–531), lobe (532–580)

Function: Gill 2005: KSHV TK 254–531 localizes to the nucleus, like HSV-1 TK. A nearly full-length mutant 1–531 still associates with the network and still changes cell morphology, so the C-terminal 49 aa (532–580) are dispensable for the reticular pattern. WTEIY is present at 541–545. Gill 2007: KSHV has WTEIY and is not centrosomal.

Lid, body, and site 6 have no KSHV point-mutant paper in the sources used here. Balasubramaniam 1990 site 5 is the arginine-rich phosphoryl lid shared by herpesvirus TKs; site 6 is a conserved patch of unidentified function.

HomologNote: EBV 562–607 is required for the tight pericentriolar ring (Gill 2007). That C-terminal job is EBV. HSV has no WTEIY lobe. HSV-1 TK with the shared lid is nuclear (Degreve 1998).

## Whole-protein KSHV function

Gill 2005: full-length KSHV TK decorates a cytoplasmic reticular network, is constitutively tyrosine phosphorylated, and induces rounding, detachment, and anchorage-independent survival. Isolated N- and C-terminal domains do not reconstitute that distribution. Fusion of KSHV 1–253 to HSV-1 TK moves HSV-1 TK to the cytoplasm but does not recreate the KSHV network or morphology change.

Gill 2015: KSHV-TK associates with actin stress fibers, raises GTP-RhoA, and contracts cells through RhoA–ROCK–myosin II after focal-adhesion disassembly. HSV-1 TK does not produce that contraction. Kinase activity is required for FAK association; Y2F and Y3F still associate with FAK but do not contract cells.

## Honest gaps

- No experimental ORF21 structure. Overlay is the locked AlphaFold homolog on the EBV core.
- Locked front range 1–191 is the MSA partner of EBV 1–243. Gill 2005 N-terminus is 1–253.
- No KSHV mutagenesis of DRH, Glu287, or the sandwich aromatics was read in the papers used here.
- Gustafson 1998 measured EBV substrate refusal. KSHV nucleoside Km numbers from papers outside `lib/citations.ts` are not given Author-year tokens here.
- Gill 2015 findings stay on this page. They are not EBV BXLF1 function.
- 1KIM / 1VTK remain HSV crystal poses.

## Citations

Every Author-year token above resolves in `lib/citations.ts`.

1. Gill 2005. Functional divergence of Kaposi’s sarcoma-associated herpesvirus and related gamma-2 herpesvirus thymidine kinases: novel cytoplasmic phosphoproteins that alter cellular morphology and disrupt adhesion. J Virol 79:14647–14659. DOI 10.1128/JVI.79.23.14647-14659.2005.
2. Gill 2015. KSHV-TK is a tyrosine kinase that disrupts focal adhesions and induces Rho-mediated cell contraction. EMBO J 34:448–465. DOI 10.15252/embj.201490358.
3. Gill 2007. Epstein-Barr virus thymidine kinase is a centrosomal resident precisely localized to the periphery of centrioles. J Virol 81:6523–6535. DOI 10.1128/JVI.00147-07. EBV comparator on this page.
4. Gustafson 1998. Antimicrob Agents Chemother 42:2923–2931. DOI 10.1128/AAC.42.11.2923. EBV comparator on this page.
5. Wu, Hsu & Chen 2005. Biochemistry 44:4785–4793. DOI 10.1021/bi0484872. EBV comparator on this page.
6. Wu 2004. Biochem J 379:795–803. DOI 10.1042/bj20031832. EBV comparator on this page.
7. Wild 1997. Protein Sci 6:2097–2106. DOI 10.1002/pro.5560061005. PDB 1VTK. HSV structure used as a labeled map.
8. Wild 1995. FEBS Lett 368:289–292. DOI 10.1016/0014-5793(95)00680-8.
9. Champness et al. Proteins 32:350–361. DOI 10.1002/(SICI)1097-0134(19980815)32:3<350::AID-PROT10>3.0.CO;2-8. PDB 1KIM.
10. Balasubramaniam 1990. J Gen Virol 71:2979–2987. DOI 10.1099/0022-1317-71-12-2979.
11. Degreve 1998. J Virol 72:9535–9543. DOI 10.1128/JVI.72.12.9535-9543.1998. HSV comparator on this page.

PDB DOI: 10.2210/pdb1KIM/pdb; 10.2210/pdb1VTK/pdb.
