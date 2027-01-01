# KSHV ORF54 — dUTPase

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Function sentences below are drafts tied to those sources. KSHV biology is not copied onto EBV BLLF3 or HSV-1 UL50 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF54 |
| UniProt | Q2HR78 (DUT_HHV8P), 295 aa, reviewed, sequence version 1 |
| Protein | Deoxyuridine 5′-triphosphate nucleotidohydrolase; dUTPase |
| Sequence source | UniProt Q2HR78; GK18 proteome UP000000942 |

UniProt FUNCTION, CATALYTIC ACTIVITY, and COFACTOR are HAMAP-only. Protein existence on this entry is not given a paper evidence code. UniProt REGION 260–295 disordered (MobiDB-lite). UniProt BINDING 178–180 substrate, HAMAP. Experimental KSHV papers used below are Kremmer et al. 1999 and Madrid & Ganem 2012. Leang et al. 2011 is primarily an MHV-68 paper that also tested KSHV ORF54 in one ectopic assay.

## Homolog call

Same dUTPase core-gene set as BLLF3.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF54 | Q2HR78 | GK18 | 295 |
| EBV | BLLF3 | P03195 | B95-8 | 278 |
| HSV-1 | UL50 | P10234 | 17 | 371 |

Sources: ICTV Orthoherpesviridae Table 2 (UL50 / UL72 / ORF54); Zmasek et al. 2019 DAIO (UL50 / BLLF3 / ORF54), DOI 10.1016/j.virol.2019.01.005; Kremmer et al. 1999 cloned ORF54 as a dUTPase by homology and then measured activity; Madrid & Ganem 2012 compared ORF54 with EBV BLLF3 and HSV-1 UL50.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 32.5% id / 48.7% sim, n=277
- KSHV–HSV-1: 26.1% id / 40.1% sim, n=272

Williams, Cox & Ariza 2017 list HHV-8 ORF54 as 317 aa. GK18 Q2HR78 is 295 aa. This file uses 295.

## Published domain / core cut

No experimental structure of KSHV ORF54. RCSB UniProt search for Q2HR78 returned HTTP 204. UniProt Q2HR78 has no PDB cross-reference. Williams, Cox & Ariza 2017 list the HHV-8 crystal structure as ND.

Published experimental cuts on ORF54:

- Kremmer et al. 1999: full ORF54 expressed in E. coli hydrolyzes dUTP to dUMP; monoclonal antibodies detect a 35 kDa protein in BCBL-1 cells, early in the lytic cycle. No residue map. DOI 10.1099/0022-1317-80-5-1305
- Madrid & Ganem 2012: D104N lacks detectable dUTPase activity and still downregulates NKp44L. The paper does not give a domain truncation series. DOI 10.1128/JVI.00252-12

Database / computational:

- UniProt Q2HR78 disordered 260–295; HAMAP substrate binding 178–180.
- AlphaFold of Q2HR78: pLDDT < 50 at 1–3, 263–282, and 293–295; longest pLDDT ≥ 70 island 6–260.

Recommended overlay core if KSHV is priority: ORF54 6–260, labeled AlphaFold island plus UniProt disordered tail, not a published KSHV domain cut. MSA pairing of EBV crystal span 4–256 onto KSHV is 8–267.

## Ligands

None. No ORF54 PDB. Do not seat EBV dUMP, imino-dUTP, or dUTP from 2BSY / 2BT1 / 2WE3 on ORF54.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–5 | N-terminal tip | predicted |
| body | 6–75 | N-terminal body before the MSA motif 3 window | predicted |
| motif3 | 76–89 | MSA window of EBV motif 3 | predicted |
| mid | 90–177 | Body between motif 3 and the HAMAP window | predicted |
| hamap | 178–180 | HAMAP substrate-binding window | uniprot |
| clobe | 181–259 | C-terminal body before the disordered tail | predicted |
| ctail | 260–295 | Disordered C-terminus | uniprot |

Madrid D104N is discussed under motif3 and in Gaps. It is not given its own section, because GK18 residue 104 is arginine.

### nterm (1–5) and body (6–75)

function: UniProt Q2HR78 has no disordered call at the N-terminus. AlphaFold pLDDT < 50 at 1–3. Kremmer et al. 1999 measured activity of the full protein and did not truncate the N-terminus. No published KSHV point mutant in 1–75 was read in this pass.

homologNote: MSA pairs KSHV 1–75 with EBV 1–70 and HSV 1–89. EBV Cys4–Cys246 is an EBV crystal result (Tarbouriech et al. 2005; Freeman et al. 2009), not a KSHV measurement. ORF54 residue 4 is Asp.

### motif3 (76–89)

function: MSA pairs this window with EBV motif 3 residues 71–84, which Tarbouriech et al. 2005 and Freeman et al. 2009 mapped on the EBV crystal. That pairing is alignment. Madrid & Ganem 2012 mutated ORF54 D104N and lost detectable dUTPase activity. GK18 Q2HR78 residue 104 is Arg. Asp81 sits inside this MSA window. This pass does not reassign the Madrid mutant to Asp81.

homologNote: EBV Asp76 is the published catalytic aspartate. HSV-1 UL50 has no published motif 3 mutant in the papers read here. Do not paste EBV Asp76 onto ORF54.

### mid (90–177) and hamap (178–180)

function: UniProt Q2HR78 BINDING 178–180 is HAMAP substrate binding, sequence GRS. No published KSHV mutant in 90–180 was confirmed on the GK18 sequence in this pass. Kremmer et al. 1999 activity is a full-length measurement.

homologNote: MSA pairs KSHV 178–180 with EBV 171–173, the EBV HAMAP window. EBV Arg171/Ser172 conformational notes are Tarbouriech 2005, not KSHV data.

### clobe (181–259) and ctail (260–295)

function: UniProt marks 260–295 disordered and 260–272 basic/acidic. AlphaFold pLDDT < 50 across 263–282 and 293–295. No published KSHV motif 5 mutant was read. Madrid & Ganem 2012 immune assays used full-length ORF54.

homologNote: MSA pairs KSHV 268–295 with EBV motif 5 residues 257–278. EBV Arg268 and Phe273 are Freeman 2009 mutants, not KSHV alleles. HSV-1 UniProt P10234 disordered 350–371 is a database feature on UL50.

## Whole-protein KSHV function

Kremmer et al. 1999: ORF54 encodes a functional dUTPase; the protein is expressed early in the lytic cycle in BCBL-1 cells and sporadically in Kaposi sarcoma tissue. Madrid & Ganem 2012: ORF54 downregulates NKp44L and the cytokine receptors IFNAR1, gp130, IL-23R, and IFNGR1 by altering membrane trafficking; EBV BLLF3 and HSV-1 UL50 did not downregulate NKp44L in that assay; ORF54 dUTPase activity was weaker than the EBV and HSV-1 enzymes in their PCR readout, and they note that this differs from Kremmer 1999. Leang et al. 2011: ectopic KSHV ORF54 reduced ISRE activation to 23% of control; the IFNAR1 degradation mechanism in that paper is MHV-68 ORF54. Ariza et al. 2014: purified HHV-8 dUTPase activates NF-κB through TLR2/TLR1 and induces cytokines from dendritic cells and PBMCs. DOI 10.3389/fmicb.2014.00504.

## Honest gaps

- No experimental structure and no experimental ligand.
- Madrid & Ganem 2012 D104N does not match GK18 residue 104 (Arg). The construct sequence was not re-derived here.
- Kremmer 1999 and Madrid 2012 disagree on how strong ORF54 dUTPase activity is. Both papers are kept.
- UniProt Q2HR78 cites only genome papers. Function sentences above are from KSHV or labeled homolog papers, not from the HAMAP comment.
- No residue map for NKp44L or TLR2 binding.
- Farhat 2019 UCLA dissertation on ORF54–IFNAR1–UBAP1 was not used; it is not a paper.
- Pipeline overlay of this trio is EBV-priority BLLF3 4–256; HSV fit n = 119, RMSD 1.54 Å.

## Citations (DOI or PubMed verified)

1. Glenn et al. 1999. Identification of a spliced gene from Kaposi’s sarcoma-associated herpesvirus encoding a protein with similarities to latent membrane proteins 1 and 2A of Epstein-Barr virus. J Virol 73:6953–6963. DOI 10.1128/jvi.73.8.6953-6963.1999. UniProt sequence citation.
2. Rezaee, Cunningham, Davison & Blackbourn 2006. Kaposi’s sarcoma-associated herpesvirus immune modulation: an overview. J Gen Virol 87:1781–1804. DOI 10.1099/vir.0.81919-0. UniProt sequence citation.
3. Kremmer et al. 1999. Kaposi’s sarcoma-associated herpesvirus (human herpesvirus-8) ORF54 encodes a functional dUTPase expressed in the lytic replication cycle. J Gen Virol 80:1305–1310. DOI 10.1099/0022-1317-80-5-1305. PubMed 10355777.
4. Madrid & Ganem 2012. Kaposi’s sarcoma-associated herpesvirus ORF54/dUTPase downregulates a ligand for the NK activating receptor NKp44. J Virol 86:8693–8704. DOI 10.1128/JVI.00252-12. PubMed 22674989.
5. Leang et al. 2011. The anti-interferon activity of conserved viral dUTPase ORF54 is essential for an effective MHV-68 infection. PLoS Pathog 7:e1002292. DOI 10.1371/journal.ppat.1002292. PubMed 21998588. MHV-68 paper; KSHV ORF54 ISRE result only on this page.
6. Ariza et al. 2014. Human herpesviruses-encoded dUTPases: a family of proteins that modulate dendritic cell function and innate immunity. Front Microbiol 5:504. DOI 10.3389/fmicb.2014.00504.
7. Williams, Cox & Ariza 2017. Herpesviruses dUTPases. Pathogens 6:2. DOI 10.3390/pathogens6010002.
8. Zmasek, Knipe, Pellett & Scheuermann 2019. DAIO classification. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005.
9. Gatherer et al. 2021. ICTV Virus Taxonomy Profile: Herpesviridae 2021. J Gen Virol 102:001673. DOI 10.1099/jgv.0.001673.

EBV crystal and motif papers are cited in BLLF3.md.
