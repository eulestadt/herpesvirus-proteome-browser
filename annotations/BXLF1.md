# EBV BXLF1 — thymidine kinase

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers already cited in `lib/citations.ts`, the locked BXLF1 trio JSON, and the gold-standard TK browser. EBV sentences stay on EBV papers. KSHV and HSV-1 results are cited only as labeled homology. Gill 2015 tyrosine-kinase and cell-contraction findings are KSHV biology, not EBV BXLF1 biology.

This file is EBV-priority. Numbering is EBV B95-8, UniProt P03177. Overlay PDBs, fit numbers, ligands, and `public/data/trios/BXLF1.json` were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BXLF1 |
| UniProt | P03177, 607 aa, reviewed |
| Protein | Thymidine kinase; EC 2.7.1.21 |
| Sequence source | Locked trio JSON; UniProt P03177 |

Gustafson 1998: EBV TK phosphorylates thymidine and has thymidylate kinase activity, and does not phosphorylate ganciclovir, acyclovir, or 2′-deoxycytidine. Removal of the 243-amino-acid N-terminus does not change that substrate refusal. Gill 2007: EBV TK localizes to the periphery of centrioles, including during lytic B95-8 infection.

## Homolog call

Locked trio partners from `public/data/trios/BXLF1.json`.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BXLF1 | P03177 | B95-8 | 607 |
| KSHV | ORF21 | F5HB62 | GK18 | 580 |
| HSV-1 | UL23 | P0DTH5 | 17 | 376 |

MSA identity on the locked trio alignment, ungapped columns:

- EBV–KSHV: 33.0% id, n=525
- EBV–HSV-1: 21.1% id, n=346

Gill 2007 treats EBV TK and CeHV-15 TK as gamma-1 enzymes that cluster apart from KSHV and other gamma-2 TKs. Gill 2005 and Gill 2007 both record that KSHV TK is a cytoplasmic phosphoprotein and that EBV TK does not share that behavior.

## Locked overlay core and fit

Do not recompute. Locked `fit` in the trio JSON:

| Homolog | Cα n | RMSD |
| --- | --- | --- |
| KSHV ORF21 | 263 | 0.93 Å |
| HSV-1 UL23 | 170 | 1.44 Å |

Core: EBV **291–561**. Fit note: KSHV and HSV-1 AlphaFold models are superimposed on the EBV kinase core (Cα of MSA-paired residues 291–561, iterative 3.5 Å cutoff). The gammaherpesvirus N-termini are omitted from that superposition.

Gill 2007 published cuts on EBV numbering: N-terminal domain 1–243; C-terminal domain 244–607; active kinase annotation 244–561; strict targeting windows 244–270 and 562–607; RVPI 267–270. Those paper cuts are not the Kabsch core. The locked core starts at the ATP loop, not at Met244.

## Ligands

Locked HSV crystal poses in the overlay frame. Not docked EBV poses.

| Toggle | Source | Ligand | Fit onto overlay HSV | Note |
| --- | --- | --- | --- | --- |
| Thymidine | 1KIM | dT (THM) | Cα RMSD 0.69 Å, n=298 | Champness/Sanderson, 2.14 Å. HSV crystal pose, not an EBV ligand. |
| ATP | 1VTK | ADP | Cα RMSD 0.65 Å, n=308 | Wild/Schulz, 2.75 Å, bound at the ATP site. Wild 1995 assigned ATP; Wild 1997 showed turnover in the crystal left ADP. Not a built ATP. |

Do not seat GCV, ACV, or a docked nucleotide on BXLF1 as a crystal ligand. Gustafson 1998: EBV TK does not phosphorylate GCV or ACV.

## Sections (EBV B95-8 numbering)

Locked JSON ranges. Confidence is `literature` on this trio.

| id | EBV | KSHV | HSV-1 | title |
| --- | --- | --- | --- | --- |
| front | 1–243 | 1–191 | 1–22 | Front half — disordered N-terminal domain |
| ptap | 123–126 | 68–71 | — | PTAP tetrapeptide inside the front half |
| approach | 244–266 | 192–227 | 23–28 | Approach to the address |
| rvpi | 267–270 | 228–231 | 29–32 | RVPI — the four-codon address word |
| hinge | 271–290 | 232–259 | 33–55 | Last approach to the ATP loop |
| ploop | 291–298 | 260–267 | 56–63 | ATP loop / Site 1 (P-loop) |
| connector | 299–315 | 268–285 | 64–81 | Chain between ATP loop and catalytic base |
| base | 316–324 | 286–294 | 82–90 | Catalytic-base loop / Site 2 |
| wall | 325–354 | 295–324 | 91–124 | Wall of the thymidine pocket |
| qmkf | 355–358 | 325–328 | 125–128 | Glutamine and the first face of the stack |
| to-drh | 359–390 | 329–360 | 129–160 | Approach to the DRH motif |
| drh | 391–395 | 361–365 | 161–165 | HDRHL / Site 3 (Mg and the second phosphoryl) |
| turn | 396–400 | 366–370 | 166–170 | Loop into the stacking helix |
| stack | 401–406 | 371–376 | 171–176 | Stacking helix / Site 4 |
| crossover | 407–444 | 377–414 | 177–215 | Crossing the domain to the lid |
| lid | 445–455 | 415–425 | 216–226 | Arginine lid / Site 5 |
| body | 456–517 | 426–487 | 227–281 | Body of the kinase behind the lid |
| site6 | 518–523 | 488–493 | 284–289 | Remote helix / Site 6 |
| core-end | 524–561 | 494–531 | 290–323 | End of the kinase core |
| lobe | 562–607 | 532–580 | 324–374 | Closing lobe |

KSHV 1–191 is the MSA partner of EBV 1–243. Gill 2005 experimental KSHV N-terminal cut is 1–253. HSV has no PTAP window.

### front (1–243) and ptap (123–126)

Function: Not required for thymidine phosphorylation or for reaching the centriole. Expressed alone it stays in the cytoplasm. Removing it leaves kinase activity and still refuses GCV, ACV, and dC. Without it the C-terminus makes elongated blades instead of a tight ring (Gustafson 1998; Gill 2007). Gill 2007: EBV TK 1–243 localizes exclusively to the cytoplasm.

PTAP 123–126: Gill 2007 noted that retroviral Gag PTAP binds TSG101, then treated EBV TK PTAP as an analogy, not a measured interaction. The whole 1–243 block is dispensable for kinase activity and insufficient for centriole targeting.

HomologNote: KSHV has the gamma N-terminal domain (experimental cut 1–253) but a different job: polyproline 141–175 tethers a cytoplasmic network (Gill 2005) and Y65/Y85/Y120 are autophosphorylated (Gill 2015). Those tyrosine-kinase and cell-contraction findings are KSHV biology. HSV has no such domain — only a short NLS (Degreve 1998). KSHV has PTVP, not PTAP. HSV has no aligned residues in the PTAP window.

### approach (244–266), rvpi (267–270), hinge (271–290)

Function: Approach 244–266 is polypeptide context for RVPI, not ATP/thymidine contacts. Constructs beginning at 244 or 266 still reach the centriole; RVPI alone fills the whole cell. N-terminal end of Gill 2007’s 244–270 strict-targeting fragment.

RVPI 267–270 is necessary and not sufficient for centriolar targeting. Starting at 271 abolishes centrosomal localization. An RVPI–GFP fusion fills the whole cell. CeHV-15 keeps RVPI and is centrosomal (Gill 2007).

Hinge 271–290 is the last approach to GAPGVGKT. Starting the chain here (losing RVPI) abolishes centrosomal localization. Not a measured ATP or thymidine contact.

HomologNote: Aligned KSHV 192–227 still sits inside KSHV’s N-terminal domain and was never tested as an address. Aligned HSV 23–28 is the start of the NLS. KSHV AVPV is sequence-similar, not a centriole signal. HSV LRPR is inside the NLS (Degreve 1998). KSHV 232–259 crosses Gill 2005’s 253/254 domain cut. HSV 33–55 is scaffold after the NLS.

### ploop (291–298)

Function: ATP-binding motif GAPGVGKT. G294V loses ATP binding; K297E/Q/R lose ATP binding; T298A binds ATP but is inactive — the hydroxyl is for chemistry, not holding ATP (Wu, Hsu & Chen 2005). Balasubramaniam 1990 site 1 is the glycine-rich ATP loop.

HomologNote: Shared phosphate cradle. KSHV G260/263/265V is the kinase-dead mutant (Gill 2015). HSV His58 is the nucleoside-site brace where EBV has Pro293. HSV P-loop is GPHGMGKT at 56–63 (Wild 1997).

### connector (299–315) and base (316–324)

Function: Connector holds the P-loop relative to Glu317. No published EBV point mutants in 299–315. Glu317 ≡ HSV-1 Glu83, the predicted general base that deprotonates the 5′-OH (Wild 1997). No published EBV Glu317 mutant. Balasubramaniam 1990 left site 2 function unidentified.

HomologNote: PEPM and the catalytic Glu are conserved. KSHV Glu287; HSV Glu83.

### wall (325–354), qmkf (355–358), to-drh (359–390)

Function: Wall approaches the base-contact residues. His334 occupies the HSV Tyr101 column (3′-OH hydrogen bond in 1VTK). Truncated EBV TK still refuses GCV/ACV/dC, so the refusal lives in the kinase, which includes this wall (Gustafson 1998).

Gln355 ≡ HSV Gln125. Phe358 ≡ HSV Met128. First place the thymidine site is chemically unlike HSV-1. Candidate contributor to the ~22 μM versus ~0.5 μM thymidine Km gap.

Approach to HDRHL is scaffold only; no published EBV mutation in 359–390.

HomologNote: HSV Tyr101 is not conserved as Tyr in EBV/KSHV — a candidate for why the gammas refuse acyclic GCV/ACV. That residue has not been swapped in EBV/KSHV. KSHV QNKF keeps the gamma Phe. HSV QITM uses Met128 as the sandwich face (Wild 1997). Aligned β-approach in all three. Different loop geometry into DRH.

### drh (391–395), turn (396–400), stack (401–406)

Function: Asp392, Arg393, His394. Only D392E and R393H retain activity among Site 3 substitutions; His394 cannot be replaced (Wu 2004). Mg coordination and the second phosphoryl transfer (dTMP→dTDP). Balasubramaniam 1990 site 3 is -DRH-.

Turn LSASV positions Phe402 on thymidine. No independent EBV mutant in LSASV.

Stack VFPLML. F402Y keeps full activity; F402S keeps ~60% and loses competitiveness of AZT, IdU, and L-form substrates versus thymidine (Wu 2004). Together with Phe358, this is where the narrow gamma analog list is written. Balasubramaniam 1990 site 4 sits nearby and was assigned a nucleoside role by alignment.

HomologNote: DRH core conserved. EBV has His391 where HSV/KSHV have Phe. HSV FDRHP ends in Pro. Conserved Pro; stacking aromatic is Phe in EBV/KSHV and Tyr in HSV-1. Tyr’s extra OH changes nucleoside contacts even though F/Y is BLOSUM-similar. HSV Tyr172 stacks on thymine (Wild 1997).

### crossover (407–444), lid (445–455), body (456–517)

Function: Crossover is a fold connector from nucleoside half-site to phosphate half-site. No EBV mutants assigned here.

Lid: adenylate-kinase-like phosphoryl lid (Arg445/449/451). Cannot be the centriole signal: the lid is shared, the ring is lymphocryptovirus-specific (Gill 2007; Balasubramaniam 1990 site 5).

Body: folded core (HAVYCA at 470–475). No substrate side chain assigned. Hsu/Wu mutants sit in Sites 1/3/4, not here.

HomologNote: Aligned fold in all three. HSV takes a different path to the lid. Present in all herpes TKs. HSV with this lid is nuclear; KSHV is a cytoplasmic network (Gill 2005; Degreve 1998). EBV and KSHV share HAVYx; HSV diverges to YGLLANT.

### site6 (518–523), core-end (524–561), lobe (562–607)

Function: Balasubramaniam 1990 site 6 is a conserved structural patch. The HSV structure puts it far from substrates. Not a Km site.

Gill 2007’s “active kinase” annotation 244–561 ends at core-end. TK244–561 still finds the centriole but leaks to nucleus/cytoplasm. Tight ring needs 562–607 as well.

Closing lobe is required for the tight pericentriolar ring (WTEIY at 571–575). Deleting it leaks the protein. Not mapped to thymidine or ATP kinetics. Not sufficient as a centriole tag: KSHV has WTEIY and is not centrosomal (Gill 2007; Gill 2005).

HomologNote: Identity collapsed at site 6; similarity stays high — a remote helix can persist after sequence identity is gone. KSHV 254–531 localizes to the nucleus, like HSV-1 TK, not to centrioles (Gill 2005). HSV is closing the crystallized kinase here. KSHV 532–580 includes WTEIY and is dispensable for the reticular pattern (Gill 2005). HSV has no WTEIY lobe; W571P is the residue that destroys the motif in the alignment.

## Whole-protein EBV function

Gustafson 1998: EBV TK is a thymidine kinase with narrower substrate specificity than HSV-1 TK. The N-terminus is dispensable for that activity. Gill 2007: full-length EBV TK forms a tight pericentriolar ring; CeHV-15 TK is also centrosomal. Wu 2004 and Wu, Hsu & Chen 2005 mapped nucleoside and ATP-site residues on EBV numbering. No EBV crystal of BXLF1 is used in this overlay.

## Honest gaps

- No experimental BXLF1 structure. Overlay uses AlphaFold / Viro3D models locked from the TK browser.
- PTAP–TSG101 is an analogy in Gill 2007, not a measured EBV interaction.
- Glu317 is assigned by homology to HSV-1 Glu83 (Wild 1997). No EBV Glu317 mutant was published in the papers used here.
- HSV Tyr101 / Met128 / His58 swaps on EBV were not reported in the papers used here.
- Gill 2015 Y65/Y85/Y120 autophosphorylation and Rho-mediated contraction are KSHV ORF21 results. Do not write them as BXLF1 function.
- Locked KSHV front range 1–191 is the MSA partner of EBV 1–243, not the Gill 2005 cut 1–253.
- HSV 282–283 and 375–376 are outside the locked JSON section ranges.
- The trio `sources` string names Gustafson 1998 and a later KSHV ORF21 paper. Only Gustafson 1998 is in `lib/citations.ts`. The later KSHV paper is not given an Author-year token here.
- 1VTK is the HSV crystal used for the ADP pose. RCSB lists that entry as strain F. Catalog UL23 is strain 17. 1KIM is strain 17.

## Citations

Every Author-year token above resolves in `lib/citations.ts`.

1. Wu, Hsu & Chen 2005. Characterization of three essential residues in the conserved ATP-binding region of Epstein-Barr virus thymidine kinase. Biochemistry 44:4785–4793. DOI 10.1021/bi0484872.
2. Wu 2004. Identification and characterization of the conserved nucleoside-binding sites in the Epstein-Barr virus thymidine kinase. Biochem J 379:795–803. DOI 10.1042/bj20031832.
3. Gustafson 1998. The Epstein-Barr virus thymidine kinase does not phosphorylate ganciclovir or acyclovir and demonstrates a narrow substrate specificity compared to the herpes simplex virus type 1 thymidine kinase. Antimicrob Agents Chemother 42:2923–2931. DOI 10.1128/AAC.42.11.2923.
4. Gill 2007. Epstein-Barr virus thymidine kinase is a centrosomal resident precisely localized to the periphery of centrioles. J Virol 81:6523–6535. DOI 10.1128/JVI.00147-07.
5. Gill 2005. Functional divergence of Kaposi’s sarcoma-associated herpesvirus and related gamma-2 herpesvirus thymidine kinases. J Virol 79:14647–14659. DOI 10.1128/JVI.79.23.14647-14659.2005. KSHV comparator on this page.
6. Gill 2015. KSHV-TK is a tyrosine kinase that disrupts focal adhesions and induces Rho-mediated cell contraction. EMBO J 34:448–465. DOI 10.15252/embj.201490358. KSHV comparator on this page.
7. Wild 1997. The structures of thymidine kinase from herpes simplex virus type 1 in complex with substrates and a substrate analogue. Protein Sci 6:2097–2106. DOI 10.1002/pro.5560061005. PDB 1VTK.
8. Wild 1995. The three-dimensional structure of thymidine kinase from herpes simplex virus type 1. FEBS Lett 368:289–292. DOI 10.1016/0014-5793(95)00680-8.
9. Champness et al. 1998. Exploring the active site of herpes simplex virus type-1 thymidine kinase by X-ray crystallography of complexes with aciclovir and other ligands. Proteins 32:350–361. DOI 10.1002/(SICI)1097-0134(19980815)32:3<350::AID-PROT10>3.0.CO;2-8. PDB 1KIM.
10. Balasubramaniam 1990. Herpesviral deoxythymidine kinases contain a site analogous to the phosphoryl-binding arginine-rich region of porcine adenylate kinase. J Gen Virol 71:2979–2987. DOI 10.1099/0022-1317-71-12-2979.
11. Degreve 1998. Differential intracellular compartmentalization of herpetic thymidine kinases. J Virol 72:9535–9543. DOI 10.1128/JVI.72.12.9535-9543.1998. HSV comparator on this page.

PDB DOI: 10.2210/pdb1KIM/pdb; 10.2210/pdb1VTK/pdb.
