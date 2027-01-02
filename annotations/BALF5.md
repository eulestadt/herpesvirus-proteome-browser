# EBV BALF5 — DNA polymerase catalytic subunit

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. EBV sentences stay on EBV papers. HSV-1 UL30 structure and mutagenesis are cited only as labeled homology, never as measured BALF5 contacts.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BALF5 |
| UniProt | P03198 (DPOL_EBVB9), 1015 aa, reviewed |
| Protein | DNA polymerase catalytic subunit; EC 2.7.7.7 |
| Sequence source | UniProt P03198; proteome UP000153037 |

UniProt FUNCTION: replicates viral genomic DNA in the late phase of lytic infection, producing long concatemeric DNA. The replication complex is the DNA polymerase, processivity factor, primase, primase-associated factor, helicase, and ssDNA-binding protein. UniProt does **not** assign RNase H to BALF5. Do not import the HSV-1 UL30 RNase H comment.

UniProt SUBUNIT cites Zeng 1997, Fujii 2000, and PubMed 12244309. PubMed 12244309 is Lang et al. 2002, an HLA/TCR paper, not a BALF5 interaction paper. Treat that UniProt evidence tag as a catalog error.

## Homolog call

- EBV papers treat BALF5 as the viral DNA polymerase catalytic subunit and compare it with HSV-1 UL30 (Narita et al. 2015; Rosemarie, Kirschstein & Sugden 2023).
- ICTV Orthoherpesviridae Table 2 lists the core polymerase as HSV-1 UL30, HCMV UL54, KSHV ORF9. The EBV gene name BALF5 is the B95-8 ORF for that core gene (Baer et al. 1984; UniProt P03198 gene name BALF5; ViralZone Lymphocryptovirus lists DPOL_EBVB9).
- KSHV ORF9 is the KSHV core-gene polymerase (ICTV; Lin, Dai & Ricciardi 1998).

MAFFT of this trio (`pipeline/work/BALF5/msa.afa`):

| Pair | Identity | Similarity (BLOSUM62 > 0) | n |
| --- | --- | --- | --- |
| BALF5 vs ORF9 | 56.0% | 70.3% | 991 |
| BALF5 vs UL30 | 40.7% | 57.8% | 998 |

| Gene | UniProt | Strain | Length |
| --- | --- | --- | --- |
| KSHV ORF9 | Q2HRD0 | GK18 | 1012 |
| HSV-1 UL30 | P04293 | 17 | 1235 |

## Published domain / core cut

There is **no** experimental structure of the BALF5 polypeptide as a polymerase. RCSB UniProt group P03198 returns only 1H15, an HLA-DR complex with a 14-residue BALF5 peptide (UniProt cross-ref chains C/F = 628–641; sequence GGVYHFVKKHVHES). 1H15 is not a polymerase fold and is not a ligand source.

Published EBV cuts that exist:

- Narita et al. 2015: pre-NH2-terminal motif FYNPFL at BALF5 residues **6–11**; Asn8 is the critical residue. The paper cites Liu et al. 2006 for the HSV pre-NH2 / NH2 domain split and applies that domain language to EBV; it does not publish an EBV crystal.
- Rosemarie, Kirschstein & Sugden 2023: region I YGDTDS; BALF5 **Tyr753, Asp755, Asp757, Ser758**. Mutants D755N/D757N, Y753F, and S758T were null for polymerase activity. The paper states that no full-length BALF5 crystal was available and shows HSV-1 2GV9 as the homolog structure.
- Tsurumi et al. 1993: purified BALF5 has DNA polymerase and 3′–5′ exonuclease activities. No residue map.

Homology mapping of the Liu et al. 2006 HSV domain cut onto BALF5, using this trio’s MAFFT (not an EBV crystal):

| Liu 2006 HSV cut | BALF5 map | Note |
| --- | --- | --- |
| pre-NH2 1–140 | 1–87 | HSV 1–42 has no EBV equivalent |
| FYNPYL 44–49 | FYNPFL 6–11 | EBV motif from Narita 2015, not from the map alone |
| NH2 141–362 | 88–290 | homology |
| exonuclease 363–593 | 291–509 | homology; DIE at 296–298 matches the HSV Exo I register |
| NH2 third motif 594–639 | 510–553 | homology; HSV 638–639 have no EBV partner |
| linker 641–700 | 554–567 | EBV lacks the long HSV acidic insert |
| palm 701–766 | 568–635 | homology |
| fingers 767–825 | 636–695 | homology |
| palm 826–956 | 696–825 | homology |
| thumb 957–1197 | 826–1013 | homology; EBV 1013 is the last residue whose MAFFT partner is HSV ≤1197 |
| UL42 peptide 1198–1235 | 1014–1015 only as sparse MAFFT partners of HSV 1199 and 1211 | BALF5 ends at 1015; no HSV-style C-terminal hook |

HSV 638–652 has no EBV partner in this MSA. The mapped NH2-return therefore ends at EBV 553 (HSV 637), and the short linker starts at EBV 554 (HSV 653).

**Live overlay core:** BALF5 **88–1013** (mapped NH2 domain through the last residue paired with HSV thumb 1197). The previous 179–417 window was a pLDDT island.

Bennett & Götte 2013 Table 1 lists BALF5 as 1016 aa and gives motif windows that are one residue off UniProt P03198 (1015 aa). Residue calls below follow UniProt P03198 and the EBV papers, not that table.

## Sections (EBV BALF5 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| pren | 1–87 | Pre-NH2-terminal stretch | literature |
| fynpfl | 6–11 | FYNPFL motif | literature |
| ntd | 88–290 | NH2-terminal half, including the Pin1 site | literature |
| t178 | 178–179 | Pin1 site Thr178-Pro179 | literature |
| exo | 291–509 | 3′–5′ exonuclease region | literature |
| exoi | 295–299 | Exo I register, FDIEC; Asp296 Glu298 | predicted |
| exoii | 384 | Candidate Exo II aspartate | predicted |
| exoiii | 497 | Candidate Exo III aspartate | predicted |
| ntd3 | 510–553 | NH2-terminal return (HSV map) | predicted |
| linker | 554–567 | Short linker into palm (HSV map) | predicted |
| palm1 | 568–635 | Palm, N-terminal fragment (HSV map) | predicted |
| motifa | 584–593 | Motif A register, DFASLYPSII | predicted |
| fingers | 636–695 | Fingers domain (HSV map) | predicted |
| motifb | 681–692 | Motif B window (HSV map) | predicted |
| palm2 | 696–825 | Palm, C-terminal fragment (HSV map) | predicted |
| ygdtds | 753–758 | Region I, YGDTDS | literature |
| kkry | 807–810 | KKRY motif present in the sequence | predicted |
| thumb | 826–1013 | Thumb (HSV map) | predicted |
| ctail | 1014–1015 | C-terminal Pro-Phe | predicted |
| hla | 628–641 | HLA-presented peptide in PDB 1H15 | literature |
| del34 | 34–93 | Pin1 deletion window 34–93 | literature |
| t35 | 35–36 | Thr35-Pro, named Pin1 motif | literature |
| s90 | 90–91 | Ser90-Pro, named Pin1 motif | literature |
| pinwin | 167–185 | Pin1 deletion window 167–185 | literature |
| s578 | 578–579 | Ser578-Pro, named Pin1 motif | literature |
| t605 | 605–606 | Thr605-Pro, named Pin1 motif | literature |
| del578 | 578–607 | Pin1 deletion window 578–607 | literature |
| s726 | 726–727 | Ser726-Pro, named Pin1 motif | literature |
| s736 | 736–737 | Ser736-Pro, named Pin1 motif | literature |
| del704 | 704–748 | Pin1 deletion window 704–748 | literature |

`exoii` and `exoiii` are predicted because Asp384 and Asp497 are the MAFFT partners of HSV Asp471 and Asp581, and the aspartates are present, but no EBV paper read here mutated them.

## Function and homologNote drafts

### pren (1–87) and fynpfl (6–11)

Function: Narita et al. 2015: BALF5 residues 6–11 are FYNPFL. Truncation or alanine substitution of the motif nearly abolished viral DNA amplification in a BALF5-knockout complementation assay (1.23% and 1.25% of the wild-type BALF5 level). Single alanine substitutions reduced replication to 20.2–35.2% of the wild-type complementation level; N8A left 2.05%. The same mutants retained in vitro polymerase activity with BMRF1. Recombinant viruses carrying the 6A or N8A change failed to amplify genomes efficiently (1.59% and 2.97%) and failed to form BMRF1 cores. The 6A protein still associated with BMRF1, and co-precipitated BBLF2/3 and BBLF4; BSLF1 was not detected in those FLAG precipitates. Narita et al. 2013 mapped the Pin1 interaction to pThr178-Pro179; that cut is the nested t178 segment.

HomologNote: Terrell & Coen 2012 tested HSV-1 FYNPYL at UL30 44–49. That is HSV numbering and an HSV assay. KSHV ORF9 N-terminus is MDFFNPFI; no KSHV FYNP mutant paper was found.

### ntd (88–290), ntd3 (510–553), linker (554–567)

Function: Narita et al. 2013: BALF5 binds Pin1 through phosphorylated Thr178-Pro179. T178A disrupted Pin1 binding and reduced viral DNA replication in a BALF5-knockout complementation assay (14.6-fold for wild-type BALF5 versus 4.54-fold for T178A). Deletion of 167–185 weakened the Pin1 pulldown. The 88–290 edges remain the MAFFT map of HSV-1 UL30 141–362, not an EBV crystal cut. ntd3 and linker stay predicted: no EBV paper read here assigns those windows a catalytic function.

HomologNote: HSV UL30 141–362 / 594–639 is the NH2-domain split quoted from Liu et al. 2006 by Weller & Coen 2012. Gustavsson et al. 2024 extend the NH2 assignment through 700. Neither is an EBV measurement.

### exo (291–509), exoi (295–299), exoii (384), exoiii (497)

Function: Tsurumi et al. 1993 (J Virol 67:4651–4658; PubMed 8392605): purified BALF5 catalytic polypeptide has both DNA polymerase and 3′–5′ exonuclease activities, neutralized by anti-BALF5 antibody. Tsurumi, Daikoku & Nishiyama 1994: the exonuclease releases dNMPs 3′ to 5′ from ssDNA and dsDNA; BMRF1 stimulates the dsDNA exonuclease at high salt (fourfold at 75 mM ammonium sulfate). Tsurumi 1991 reported the same 3′–5′ exonuclease on polymerase purified from induced B95-8 cells; that 1991 paper was read only as an abstract in this pass.

Sequence on P03198: FDIEC at 295–299 (Asp296, Glu298). Asp384 and Asp497 are present and align with HSV Asp471 and Asp581. No EBV Exo-site mutant paper was read.

HomologNote: Gustavsson et al. 2024 visualized HSV Asp368, Glu370, and Asp471 in the editing-site metal lists. Those are HSV structures. Do not write that BALF5 Asp296 was seen in a crystal.

### palm1, motifa, fingers, motifb, palm2, ygdtds, kkry

Function: Rosemarie, Kirschstein & Sugden 2023: BALF5 region I is YGDTDS at 753–758. D755N/D757N, Y753F, and S758T were catalytically null in trans-complementation and failed to support host-chromatin reorganization. The paper places region I in the palm by homology to HSV 2GV9.

Sequence on P03198: DFASLYPS at 584–591 (motif A register); YGDTDS at 753–758; KKRY at 807–810. No EBV paper read here mutated motif A, motif B, or KKRY.

HomologNote: Hayes et al. 2021 and Gustavsson et al. 2024 assigned HSV Asp717 and Asp888. Shankar et al. 2024 assigned HSV Arg785, Lys811, and Asn815. Those residue numbers are HSV. Bennett & Götte 2013 tabulated herpesvirus motif windows; their BALF5 coordinates are not used here.

### thumb (826–1013) and ctail (1014–1015)

Function: No EBV paper read here maps thumb DNA contacts. BALF5 ends at Pro1014-Phe1015 (UniProt). There is no published BALF5 equivalent of the HSV UL42-binding peptide 1200–1235. In this trio’s MAFFT, EBV 1014 pairs with HSV 1199 and EBV 1015 pairs with HSV 1211; those are alignment partners, not a mapped EBV UL42-style hook.

HomologNote: Digard et al. 1993 and Zuccola et al. 2000 showed that HSV UL42 binds the UL30 C-terminus. That mechanism is HSV. Murayama et al. 2009 suggested BMRF1 contacts BALF5 near the BMRF1 dimer interface (BMRF1 Arg87, His141); they did not name BALF5 residues. Kawashima et al. 2013: BALF5 alone is cytoplasmic; BMRF1 co-expression carries BALF5 into the nucleus; BMRF1ΔC still binds BALF5 but does not support nuclear transport.

### hla (628–641)

Function: Lang et al. 2002 / PDB 1H15: a BALF5 peptide presented by HLA-DRB5*0101 was recognized by a TCR that also recognized an MBP peptide. This is antigen presentation, not polymerase catalysis. UniProt lists the 1H15 peptide as chains C/F = 628–641 (GGVYHFVKKHVHES) and helix 634–636 from that structure. A later review numbered the same peptide 627–641; residue calls here follow UniProt and the PDB fragment.

HomologNote: No KSHV or HSV polymerase HLA structure was used here.

### Pin1 deletion windows and Ser/Thr-Pro motifs (Narita et al. 2013)

Function: Narita et al. 2013 named seven BALF5 Ser/Thr-Pro motifs: Thr35-Pro, Ser90-Pro, Thr178-Pro, Ser578-Pro, Thr605-Pro, Ser726-Pro, and Ser736-Pro. BALF5Δ1 deleted 34–93, BALF5Δ2 deleted 167–185, BALF5Δ3 deleted 578–607, and BALF5Δ4 deleted 704–748. Only Δ2 attenuated GST-Pin1 association. Δ1, Δ3, and Δ4 retained pulldown comparable to wild type. The paper treated the strong Δ1 pulldown as an artifact of high input. No T35A, S90A, S578A, T605A, S726A, or S736A mutant was reported. These windows are EBV Pin1 cuts. Palm, fingers, and thumb edges elsewhere on this table remain HSV maps.

HomologNote: No KSHV ORF9 or HSV-1 UL30 paper read here deleted the mapped homolog windows or mutated the mapped Ser/Thr-Pro residues. This MSA has no compact KSHV partner for BALF5 Ser90.

### Whole-protein EBV facts that are not a single section

- Tsurumi, Daikoku, Kurachi & Nishiyama 1993: BMRF1 raises BALF5 processivity from about 50 nt to >7200 nt on primed M13 and stimulates salt-sensitive polymerase activity.
- Fujii et al. 2000: BALF5, not BMRF1, contacts the BBLF4–BSLF1–BBLF2/3 complex.
- Zeng et al. 1997: BALF2 forms a complex with DNase, EA-D, and DNA polymerase.
- Daikoku et al. 2005: BALF5 localizes to replication-compartment dots with BALF2 and BBLF2/3.
- Kawashima et al. 2013: nuclear transport of BALF5 requires BMRF1 and Hsp90.

## Ligands

None. No experimental BALF5 polymerase–ligand complex is on RCSB. PDB 1H15 contains NAG on the HLA chains, not a polymerase ligand. Do not seat HSV dTTP, dATP, acyclovir-TP, or PNU-183792 on BALF5 as crystal ligands.

## Honest gaps

- No BALF5 polymerase crystal or cryo-EM structure.
- No published BALF5 residue map for BMRF1 binding.
- Exo II / Exo III aspartates are alignment calls, not EBV mutants.
- Domain ranges other than FYNPFL 6–11, YGDTDS 753–758, and the Narita et al. 2013 Pin1 windows are HSV-structure maps, labeled as such. Those mapped windows are marked `predicted`.
- UniProt cites PubMed 12244309 under SUBUNIT; that paper is not a BALF5 interaction study.
- Tsurumi 1991 Virology exonuclease paper was read only as an abstract (DOI 10.1016/0042-6822(91)90685-5).
- Narita et al. 2013 Pin1 paper was re-read for this deepen: T178A, the four deletion windows, and the seven named Ser/Thr-Pro motifs are the EBV cuts used for the nested literature segments.
- Liu et al. 2006 full text was not re-opened in this verification (JBC PDF returned 403). HSV domain bounds used for the map are those quoted from Liu by Weller & Coen 2012 and those stated by Gustavsson et al. 2024, plus 2GV9 TLS ranges 141–362 and 594–639.
- Pipeline core 88–1013 is the homolog-map of HSV-1 UL30 NH2 through thumb. HSV overlay is 710 Cα / 1.54 Å in current `BALF5.json`.
- InterPro residue ranges were not retrieved.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PubMed 6087149.
2. Tsurumi et al. 1993. Functional expression and characterization of the Epstein-Barr virus DNA polymerase catalytic subunit. J Virol 67:4651–4658. DOI 10.1128/jvi.67.8.4651-4658.1993.
3. Tsurumi, Daikoku, Kurachi & Nishiyama 1993. Functional interaction between Epstein-Barr virus DNA polymerase catalytic subunit and its accessory subunit in vitro. J Virol 67:7648–7653. DOI 10.1128/jvi.67.12.7648-7653.1993.
4. Tsurumi, Daikoku & Nishiyama 1994. Further characterization of the interaction between the Epstein-Barr virus DNA polymerase catalytic subunit and its accessory subunit with regard to the 3′-to-5′ exonucleolytic activity and stability of initiation complex at primer terminus. J Virol 68:3354–3363. DOI 10.1128/jvi.68.5.3354-3363.1994.
5. Zeng et al. 1997. A major DNA binding protein encoded by BALF2 open reading frame of Epstein-Barr virus (EBV) forms a complex with other EBV DNA-binding proteins: DNAase, EA-D, and DNA polymerase. Virology 239:285–295. DOI 10.1006/viro.1997.8891. PubMed 9434720.
6. Fujii et al. 2000. The Epstein-Barr virus pol catalytic subunit physically interacts with the BBLF4-BSLF1-BBLF2/3 complex. J Virol 74:2550–2557. DOI 10.1128/jvi.74.6.2550-2557.2000. PubMed 10684269.
7. Lang et al. 2002. A functional and structural basis for TCR cross-reactivity in multiple sclerosis. Nat Immunol 3:940–943. DOI 10.1038/ni835. PubMed 12244309. PDB 1H15.
8. Daikoku et al. 2005. Architecture of replication compartments formed during Epstein-Barr virus lytic replication. J Virol 79:3409–3418. DOI 10.1128/jvi.79.6.3409-3418.2005. PubMed 15731235.
9. Liu et al. 2006. Crystal structure of the herpes simplex virus 1 DNA polymerase. J Biol Chem 281:18193–18200. DOI 10.1074/jbc.M602414200. Used only as the labeled homolog structure.
10. Murayama et al. 2009. Crystal structure of Epstein-Barr virus DNA polymerase processivity factor BMRF1. J Biol Chem 284:35896–35905. DOI 10.1074/jbc.M109.051581. PubMed 19801550. PDB 2Z0L (BMRF1, not BALF5).
11. Kawashima et al. 2013. Nuclear transport of Epstein-Barr virus DNA polymerase is dependent on the BMRF1 polymerase processivity factor and molecular chaperone Hsp90. J Virol 87:6482–6491. DOI 10.1128/JVI.03428-12.
12. Narita et al. 2013. Pin1 interacts with the Epstein-Barr virus DNA polymerase catalytic subunit and regulates viral DNA replication. J Virol 87:2120–2127. DOI 10.1128/JVI.02634-12.
13. Narita et al. 2015. A herpesvirus specific motif of Epstein-Barr virus DNA polymerase is required for the efficient lytic genome synthesis. Sci Rep 5:11767. DOI 10.1038/srep11767.
14. Rosemarie, Kirschstein & Sugden 2023. How Epstein-Barr virus induces the reorganization of cellular chromatin. mBio 14:e02686-22. DOI 10.1128/mbio.02686-22.
15. Terrell & Coen 2012. J Virol 86:11057–11065. DOI 10.1128/JVI.01034-12. HSV comparator only.
16. Digard et al. 1993. J Virol 67:398–406. DOI 10.1128/jvi.67.1.398-406.1993. HSV comparator only.
17. Lin, Dai & Ricciardi 1998. J Virol 72:6228–6232. DOI 10.1128/jvi.72.7.6228-6232.1998. KSHV comparator only.
18. Tsurumi 1991. Characterization of 3′-to-5′ exonuclease activity associated with Epstein-Barr virus DNA polymerase. Virology 182:376–381. DOI 10.1016/0042-6822(91)90685-5. PubMed 1850910. Abstract only.
19. Weller & Coen 2012. Herpes simplex viruses: mechanisms of DNA replication. Cold Spring Harb Perspect Biol 4:a013011. DOI 10.1101/cshperspect.a013011. Review quoting Liu 2006 domain bounds; HSV only.

PDB DOI: 10.2210/pdb1H15/pdb (peptide complex); 10.2210/pdb2Z0L/pdb (BMRF1).
