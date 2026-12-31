# EBV BLLF3 — dUTPase

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Function sentences below are drafts tied to those sources. EBV biology is not copied onto KSHV ORF54 or HSV-1 UL50 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BLLF3 |
| UniProt | P03195 (DUT_EBVB9), 278 aa, reviewed, sequence version 1 |
| Protein | Deoxyuridine 5′-triphosphate nucleotidohydrolase; dUTPase |
| Sequence source | UniProt P03195; B95-8 proteome UP000153037 |

UniProt FUNCTION is HAMAP-only (ECO:0000255): produces dUMP and lowers dUTP so that uracil is not incorporated into viral DNA. UniProt SUBUNIT: monomer, citing Tarbouriech et al. 2005. UniProt CAUTION: BLLF3 is named BLLF2 in Baer et al. 1984. Experimental EBV papers used below are Sommer et al. 1996, Tarbouriech et al. 2005, Freeman et al. 2009, Glaser et al. 2006, and Ariza et al. 2009.

## Homolog call

Core-gene / positional orthologs of the herpesvirus dUTPase, not a BLAST dump. ICTV lists the shared gene as deoxyuridine triphosphatase and notes that the betaherpesvirus member is not an active enzyme. This trio is the active alpha/gamma set: HSV-1 UL50, EBV BLLF3, KSHV ORF54.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BLLF3 | P03195 | B95-8 | 278 |
| KSHV | ORF54 | Q2HR78 | GK18 | 295 |
| HSV-1 | UL50 | P10234 | 17 | 371 |

Sources for the pairing:

- ICTV Orthoherpesviridae report, Table 2: UL50 (HSV-1), UL72 (HCMV), ORF54 (KSHV), protein name “Deoxyuridine triphosphatase; not an active enzyme in members of the subfamily Betaherpesvirinae.” https://ictv.global/report/chapter/orthoherpesviridae/orthoherpesviridae. Profile citation: Gatherer et al. 2021, DOI 10.1099/jgv.0.001673. The table names KSHV ORF54 rather than EBV BLLF3.
- Zmasek et al. 2019 DAIO Table 2: deoxyuridine 5′-triphosphate nucleotidohydrolase_ABG lists UL50, BLLF3, and ORF54. DOI 10.1016/j.virol.2019.01.005.
- ViralZone Orthoherpesviridae lists BLLF3 dUTPase and HSV-1 UL50 dUTPase. https://viralzone.expasy.org/176
- McGeoch 1990 placed herpesvirus dUTPases in the dUTPase family by sequence motifs. DOI 10.1093/nar/18.14.4105.
- Madrid & Ganem 2012 compared KSHV ORF54 with EBV BLLF3 and HSV-1 UL50 as the related dUTPases, and found NKp44L downregulation only for ORF54. DOI 10.1128/JVI.00252-12.

Catalog currently records the homolog edge as “dUTPase (UniProt DUT); ViralZone marks UL50 alpha-wide, gammas keep DUT.”

This trio, MAFFT L-INS-i already on disk (`pipeline/work/BLLF3/msa.afa`), ungapped columns; similarity = BLOSUM62 > 0:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| BLLF3 vs ORF54 | 32.5% | 48.7% | 277 |
| BLLF3 vs UL50 | 27.8% | 41.4% | 266 |
| ORF54 vs UL50 | 26.1% | 40.1% | 272 |

Williams, Cox & Ariza 2017 reported 31% identity between EBV and HHV-8 dUTPases on their alignment. The MSA number above is consistent with that limited identity. That review lists HHV-8 ORF54 as 317 aa; GK18 UniProt Q2HR78 is 295 aa. Use 295 for this catalog.

Do not overlay HCMV UL72 on this trio. ICTV marks the betaherpesvirus gene as not an active dUTPase.

## Published domain / core cut

Tarbouriech et al. 2005 is the crystal domain cut. B95-8 enzyme. PDB 2BSY (dUMP, 1.50 Å) ordered residues 4–116 and 121–256. PDB 2BT1 (α,β-imino-dUTP plus Mg2+, 2.70 Å) also ordered the linker 117–120. The C-terminal 22 residues were disordered in both structures.

Published domain bounds from that paper:

- Domain I: residues 1–116
- Domain II: residues 117–219
- Domain III: residues 220–278; little secondary structure; motif 5 at the C terminus was not visible
- Active site at the domain I / domain II interface. Motifs 1, 2, and 4 from domain II; motif 3 from domain I
- Disulfide Cys4–Cys246

Freeman et al. 2009 experimental cuts:

- C4S: activity essentially unchanged; Ser4 disordered in PDB 2WE0
- Linker 114–133, containing part of motif I, differs between the dUMP and imino-dUTP structures
- Catalytic Asp76 of motif III; Asp131 of the linker
- ΔV construct removes the last 22 residues (257–278) and is inactive; PDB 2WE3 holds Mg2+-dUTP
- Motif V Arg268 and Phe273

UniProt P03195 BINDING features: substrate 76, 84, 171–173, and 273–274. The 171–173 and 273–274 calls are HAMAP, not a crystal contact list. RCSB maps all six EBV PDBs to P03195 residues 1–278, except 2WE3 which stops at 256.

**Recommended overlay core for this trio:** EBV BLLF3 **4–256**, the ordered crystal span of Tarbouriech et al. 2005. Leave out disordered 257–278 from the Kabsch fit, and keep motif V as its own section because Freeman et al. 2009 showed that tail is required for catalysis. The current pipeline core on EBV BLLF3 **3–223** is a pLDDT island (`coreSource: plddt_island` in `pipeline/work/BLLF3/fit.json`), not this published cut. AlphaFold of P03195 has pLDDT < 50 at 259–278 and a longest pLDDT ≥ 70 island 3–223, which matches the pipeline window and stops before domain III and motif V. Current HSV fit has n = 0 and an empty HSV PDB path in `BLLF3.json`. UniProt P10234 has no AlphaFoldDB cross-reference.

## Sections (EBV numbering)

Confidence: `literature` when a paper or structure names the cut or the residues; `uniprot` for UniProt-only features.

| id | range | title | confidence |
| --- | --- | --- | --- |
| ntip | 1–3 | N-terminal tip before Cys4 | literature |
| cys4 | 4 | Cys4, disulfide partner of Cys246 | literature |
| dom1 | 5–70 | Domain I before motif 3 | literature |
| motif3 | 71–84 | Motif 3, catalytic Asp76 | literature |
| d76 | 76 | Catalytic aspartate Asp76 | literature |
| dom1b | 85–113 | Domain I after motif 3 | literature |
| linker | 114–133 | Interdomain linker and motif 1 | literature |
| d131 | 131 | Linker aspartate Asp131 | literature |
| dom2 | 134–219 | Domain II body | literature |
| bind2 | 171–172 | Arg171 and Ser172, dUMP alternate conformations | literature |
| dom3 | 220–245 | Ordered domain III before Cys246 | literature |
| cys246 | 246 | Cys246, disulfide partner of Cys4 | literature |
| dom3b | 247–256 | Last ordered residues of domain III | literature |
| motif5 | 257–278 | Disordered C-terminal motif 5 | literature |
| r268 | 268 | Motif 5 arginine Arg268 | literature |
| f273 | 273 | Motif 5 lid phenylalanine Phe273 | literature |

### ntip (1–3) and cys4 (4)

function: Tarbouriech et al. 2005: residue 4 is the first ordered residue in 2BSY; Cys4–Cys246 disulfide. The authors noted that the bridge might be a purification artifact, and that these cysteines are not conserved across monomeric herpesvirus dUTPases. Freeman et al. 2009: the disulfide is present in solution; C4S and DTT-reduced enzyme keep wild-type activity, so the bridge is not required for catalysis. In 2WE0, Ser4 is disordered.

homologNote: GK18 ORF54 residue 4 is Asp, not Cys. Strain 17 UL50 residue 4 is Trp. Do not draw an EBV disulfide on the homologs. MSA pairs EBV 1–3 with KSHV 1–3 and HSV 1–3.

### dom1 (5–70) and motif3 (71–84) and d76 (76)

function: Tarbouriech et al. 2005: domain I is residues 1–116 and contributes motif 3. Named active-site residues in that paper include His71, Gly73, Ile75, Asp76, Gly78, and Arg84. Asp76 is the motif 3 catalytic aspartate. Ile75 and a tyrosine help discriminate deoxyribose from ribose. Arg84 main-chain atoms hydrogen-bond the uracil. Loops 75–78 differ between the dUMP and imino-dUTP complexes.

homologNote: MSA pairs EBV 71–84 with KSHV 76–89 (HTGLIDGGYRGEIQ) and HSV 90–105. Those windows are alignment, not published KSHV or HSV-1 motif maps. Madrid & Ganem 2012 wrote that they mutated ORF54 “residue 104 from aspartic acid to asparagine (D104N).” GK18 UniProt Q2HR78 residue 104 is Arg, and the aspartates in that chain are at 4, 70, 72, 81, 123, 135, 139, 153, 189, 258, 269, and 283. This pass does not remap their mutant onto GK18 numbering.

### linker (114–133) and d131 (131)

function: Tarbouriech et al. 2005: residues 117–120 are the domain linker and are ordered in 2BT1 but not in 2BSY; loop 115–132 contains part of motif 1 and is only partly visible in the dUMP complex; Gln115 delimits that flexible loop. Freeman et al. 2009: linker 114–133; Asp131 mutants D131S, D131N, and D131E lose most catalytic activity; D131N is the allele crystallized as PDB 2WE1 with dUMP. Double mutant D131S/G78D partly restores activity and is PDB 2WE2.

homologNote: MSA pairs EBV 114–133 with KSHV 119–137 and HSV 152–220, with a large HSV insertion. No KSHV or HSV-1 paper read here mutated the paired aspartate.

### dom2 (134–219) and bind2 (171–172)

function: Tarbouriech et al. 2005: domain II is residues 117–219 and contributes motifs 1, 2, and 4. Arg171 and Ser172 take alternate conformations in the dUMP complex. Arg171 coordinates catalytic water W23. 2BSY chain A models Cα for catalog Arg171 and Ser172, and the deposit SITE records list those two residues. The paper does not name residue 173 or a 171–173 window. Residue 173 stays in domain II. UniProt P03195 lists substrate binding at 171–173 by HAMAP. No published EBV point mutant of Arg171 or Ser172 was read in this pass.

homologNote: MSA pairs EBV 134–219 with KSHV 138–226 and HSV 221–309. Nested bind2 pairs EBV 171–172 with KSHV 178–179 and HSV 260–261. UniProt Q2HR78 HAMAP substrate window is 178–180; UniProt P10234 HAMAP substrate window is 260–262. Those are database features on the homologs, not EBV crystal contacts.

### dom3 (220–256), cys246 (246), and dom3b (247–256)

function: Tarbouriech et al. 2005: domain III is residues 220–278, with little secondary structure; ordered residues stop at 256. Cys246 is the second cysteine of the disulfide. Loop 236–239 differs between the two 2005 complexes. Freeman et al. 2009 left Cys246 in place in the C4S structure.

homologNote: MSA pairs EBV 220–256 with KSHV 227–267 and HSV 310–348. UniProt Q2HR78 marks 260–295 disordered; UniProt P10234 marks 350–371 disordered. Those UniProt tails are not EBV crystal bounds.

### motif5 (257–278), r268 (268), and f273 (273)

function: Tarbouriech et al. 2005: the C-terminal 22 residues, including motif 5, are disordered; the paper text calls the motif 5 arginine the “EBV equivalent Arg270.” B95-8 sequence at 268 is Arg and at 270 is Gly. Freeman et al. 2009 named Arg268 and Phe273 as the motif 5 residues, deleted 257–278 in the inactive ΔV construct (PDB 2WE3, Mg2+-dUTP), found R268A reduced catalytic efficiency about 300-fold, and found F273A activity undetectable. UniProt HAMAP substrate binding 273–274 matches Phe273–Gly274. This pass keeps both published arginine numbers and does not rewrite Tarbouriech 2005.

homologNote: MSA pairs EBV 257–278 with KSHV 268–295 and HSV 349–371. UniProt P10234 HAMAP substrate window 366–367 sits in that HSV tail. No KSHV or HSV-1 motif 5 mutant was read here.

## Ligands (experimental PDB only)

Verified on RCSB. Do not seat sulfate, the 2WE0 “malate-like intermediate” TEO, or europium as BLLF3 ligands.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 2BSY | X-ray 1.50 Å | dUMP (CCD UMP) | Product complex. Sulfate also present. Tarbouriech et al. 2005. PDB DOI 10.2210/pdb2BSY/pdb. |
| 2BT1 | X-ray 2.70 Å | α,β-imino-dUTP (CCD DUP) and Mg2+ | Substrate-analog complex. Tarbouriech et al. 2005. PDB DOI 10.2210/pdb2BT1/pdb. |
| 2WE0 | X-ray 2.01 Å | dUMP | C4S mutant. Sulfate and TEO also present. Freeman et al. 2009. PDB DOI 10.2210/pdb2WE0/pdb. |
| 2WE1 | X-ray 1.80 Å | dUMP | D131N mutant. Freeman et al. 2009. PDB DOI 10.2210/pdb2WE1/pdb. |
| 2WE2 | X-ray 1.50 Å | dUMP | G78D/D131S double mutant. Freeman et al. 2009. PDB DOI 10.2210/pdb2WE2/pdb. |
| 2WE3 | X-ray 2.00 Å | dUTP (CCD DUT) and Mg2+ | ΔV inactive construct, UniProt 1–256. Freeman et al. 2009. PDB DOI 10.2210/pdb2WE3/pdb. |

RCSB UniProt search for P03195 returned those six entries. RCSB searches for Q2HR78 and P10234 returned HTTP 204. Williams, Cox & Ariza 2017 list HSV-1/2 UL50 crystal structure as ND.

## Whole-protein EBV function

Sommer et al. 1996: recombinant BLLF3 converts dUTP to dUMP and does not use other dNTPs or NTPs; Km about 0.8 µM; the infected-cell protein is a phosphoprotein of about 31 kDa, induced in the lytic cycle. Tarbouriech et al. 2005: Km 0.7 ± 0.2 µM and kcat 3.3 ± 0.6 s−1 at 1 mM Mg2+. Glaser et al. 2006: purified EBV dUTPase inhibits PBMC proliferation and upregulates TNF-α, IL-1β, IL-6, IL-8, and IL-10; CD14 depletion removes that cytokine profile. Ariza et al. 2009: the same protein activates NF-κB through TLR2 and MyD88. Padgett et al. 2004: inoculated mice show immune modulation and sickness behavior. These immune readouts are EBV papers. Madrid & Ganem 2012 found that EBV BLLF3 did not downregulate NKp44L.

## Honest gaps

- UniProt P03195 FUNCTION is HAMAP, not a paper evidence code. Experimental activity is from Sommer 1996 and Tarbouriech 2005.
- Tarbouriech et al. 2005 name the motif 5 arginine Arg270; Freeman et al. 2009 mutate Arg268. Both sentences are kept.
- Motif 1, 2, and 4 residue spans were highlighted in Tarbouriech Figure 1C; this pass did not extract those figure boxes, so only named residues and the 114–133 linker are used as cuts.
- No paper read here maps a BLLF3 TLR2-binding peptide.
- Sommer 1996 phosphorylation was not mapped to residues.
- Pipeline core 3–223 and HSV fit n = 0 are annotation/pipeline gaps, not literature cuts.
- Davison NCBI Bookshelf core-gene tables were not re-read; pairing uses ICTV Table 2, Zmasek 2019, ViralZone, and McGeoch 1990.
- Glaser et al. 2005 Brain, Behavior, and Immunity full text was not retrieved; the 2006 Virology paper and the 2004 Journal of Medical Virology abstract were used.

## Citations (DOI or PubMed verified)

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

1. Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PubMed 6087149.
2. de Jesus et al. 2003. Updated Epstein-Barr virus (EBV) DNA sequence and analysis of a promoter for the BART (CST, BARF0) RNAs of EBV. J Gen Virol 84:1443–1450. DOI 10.1099/vir.0.19054-0. UniProt sequence citation.
3. Sommer et al. 1996. Cloning and expression of the Epstein-Barr virus-encoded dUTPase. J Gen Virol 77:2795–2805. DOI 10.1099/0022-1317-77-11-2795.
4. Tarbouriech, Buisson, Seigneurin, Cusack & Burmeister 2005. The monomeric dUTPase from Epstein-Barr virus mimics trimeric dUTPases. Structure 13:1299–1310. DOI 10.1016/j.str.2005.06.009. PubMed 16154087. PDB 2BSY, 2BT1.
5. Freeman, Buisson, Tarbouriech, Van der Heyden, Labbé & Burmeister 2009. The flexible motif V of Epstein-Barr virus dUTPase is essential for catalysis. J Biol Chem 284:25280–25289. DOI 10.1074/jbc.M109.019315. PubMed 19586911. PDB 2WE0, 2WE1, 2WE2, 2WE3.
6. Padgett et al. 2004. Epstein-Barr virus-encoded dUTPase modulates immune function and induces sickness behavior in mice. J Med Virol 74:442–448. DOI 10.1002/jmv.20196. PubMed 15368518. Abstract read.
7. Glaser et al. 2006. EBV-encoded dUTPase induces immune dysregulation. Virology 346:205–218. DOI 10.1016/j.virol.2005.10.034. PubMed 16321417.
8. Ariza, Glaser, Kaumaya, Jones & Williams 2009. The EBV-encoded dUTPase activates NF-κB through the TLR2 and MyD88-dependent signaling pathway. J Immunol 182:851–859. DOI 10.4049/jimmunol.182.2.851. PubMed 19124728.
9. Williams, Cox & Ariza 2017. Herpesviruses dUTPases: a new family of PAMP proteins. Pathogens 6:2. DOI 10.3390/pathogens6010002. PubMed 28036046.
10. McGeoch 1990. Protein sequence comparisons show that the pseudoproteases encoded by poxviruses and certain retroviruses belong to the deoxyuridine triphosphatase family. Nucleic Acids Res 18:4105–4110. DOI 10.1093/nar/18.14.4105.
11. Zmasek, Knipe, Pellett & Scheuermann 2019. Classification of human Herpesviridae proteins using DAIO. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005.
12. Gatherer et al. 2021. ICTV Virus Taxonomy Profile: Herpesviridae 2021. J Gen Virol 102:001673. DOI 10.1099/jgv.0.001673.
13. Madrid & Ganem 2012. KSHV ORF54/dUTPase downregulates a ligand for the NK activating receptor NKp44. J Virol 86:8693–8704. DOI 10.1128/JVI.00252-12. PubMed 22674989. Homolog comparison only on this page.

PDB DOIs: 10.2210/pdb2BSY/pdb; 10.2210/pdb2BT1/pdb; 10.2210/pdb2WE0/pdb; 10.2210/pdb2WE1/pdb; 10.2210/pdb2WE2/pdb; 10.2210/pdb2WE3/pdb.

Homolog-only papers used in homologNote lines are cited in ORF54.md and UL50.md.
