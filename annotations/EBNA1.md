# EBV EBNA1 literature annotation

Priority chain: EBV B95-8 EBNA1 / BKRF1, UniProt P03211, 641 aa.
Homolog call: **none**. KSHV LANA / ORF73 is a genome-maintenance analog only. EBNA1 and LANA are not sequence orthologs and are not overlaid in this browser. Do not superimpose the two ribbons.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. LANA biology is cited only as an analog note and is labeled as not superimposed.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | EBNA1 | P03211 | B95-8 | 641 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: KSHV genome-maintenance analog LANA / ORF73 (UniProt Q9QR71, GK18, 1129 aa), **not superimposed**.

Why the call is none:

- Spec §7.2: LANA / EBNA1 are not orthologs in sequence or fold; do not overlay them.
- Catalog `homologs` for EBNA1 lists only `ebv: EBNA1`. `homologSource` is null. Pipeline note: EBNA1 / LANA not overlaid.
- Bochkarev et al. 1995: the EBNA1 core DNA-binding domain is structurally similar to papillomavirus E2, despite a complete lack of sequence conservation. That E2 comparison is not a herpesvirus homolog call.
- Domsic et al. 2013 and Hellert et al. 2013/2015 describe a shared DNA-binding fold between LANA and EBNA1. Those papers also record very little amino-acid sequence homology and virus-specific surfaces (LANA lysine patch absent from EBNA1; LANA DNA recognition asymmetric). Fold similarity reported in those papers is not treated here as a reciprocal ortholog edge, and the models are not overlaid.

Current trio JSON `EBNA1.json`: `fit` is null; one EBV chain; UniProt-seeded sections with empty function text. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on B95-8 EBNA1 (P03211 numbering):

- Ambinder, Mullen, Chang, Hayward & Hayward 1991: wild-type DNA binding retained by polypeptides 459–641 and 431–607; core binding domain within 493–584. DOI 10.1128/jvi.65.3.1466-1478.1991
- Bochkarev et al. 1995: apo crystal of residues 470–607 (PDB 1VHI). Core DNA-binding / dimerization domain plus a flanking helix. DOI 10.1016/0092-8674(95)90232-5
- Bochkarev et al. 1996: DNA-binding domain comprises 459–607; flanking domain 461–504 makes the sequence-determining DNA contacts; core domain makes no direct base contacts. Residues 459–460 were not visible in that co-crystal. DOI 10.1016/S0092-8674(00)81056-9
- Ceccarelli & Frappier 2000: Gly-Ala repeat 101–325; Gly-Arg-rich regions 40–55 and 325–376; NLS 379–386; acidic tail discussed as 619–641. Deletion of 325–376 abolishes transactivation and long-term segregation and leaves transient replication intact. Truncation 1–607 retains replication, segregation, and transactivation in that assay. DOI 10.1128/jvi.74.11.4939-4948.2000
- Hung, Kang & Kieff 2001: basic chromosome-binding domains within 1–89 and 323–386; Gly-Ala 90–327; C-terminus 379–641 does not associate with mitotic chromosomes. DOI 10.1073/pnas.98.4.1865
- Sears et al. 2004: domain A 33–89 and domain B 328–378 are AT hooks; NLS 379–386. DOI 10.1128/jvi.78.21.11487-11505.2004
- Singh et al. 2009: UR1 65–89; ATH1 40–54; ATH2 327–377. DOI 10.1128/jvi.02578-08
- Aras et al. 2009: UR1 65–89 coordinates zinc through the dicysteine motif; UniProt records C79/C81 and mutagenesis 79–82. DOI 10.1371/journal.ppat.1000469
- Holowaty et al. 2003: USP7-binding region 395–450. DOI 10.1074/jbc.M303977200
- Saridakis et al. 2005: USP7 peptide 441–450; crystal peptide DPGEGPSTGP (PDB 1YY6). DOI 10.1016/j.molcel.2005.02.029
- UniProt P03211 checklist (rewrite from papers above): GR1 40–67; UR1 65–89; GAr 90–325; GR2 328–378; NLS 379–386; CSNK2B 387–395; USP7 436–450; DBD/DD 452–607; disordered 1–128, 224–478, 612–641.

Recommended overlay core for a later rebuild: none. The only well-ordered island is the C-terminal DBD, approximately 459–607. That island has no herpesvirus homolog to fit. AlphaFold pLDDT in this repo is < 50 across most of 1–473 and rises through the DBD; pLDDT is not used to name a motif.

## Ligands

Experimental complexes only. Do not seat a docked pose.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1VHI | X-ray 2.50 Å | none | Apo DBD 470–607. Bochkarev 1995. Strain GD1 on the PDB record; UniProt maps P03211 466–607. |
| 1B3T | X-ray 2.20 Å | 18-bp DNA | Permanganate-sensitive site. Bochkarev 1998. UniProt P03211 chains A/B = 461–607. |
| 5T7X | X-ray 2.35 Å | 18-bp DNA | NPC patient-derived DBD; RCSB Mutation(s): Yes. Dheekollu 2017. UniProt 459–607. |
| 6PW2 | X-ray 3.01 Å | DS half-site DNA | Two dimers; R491 / D581 interface. Malecka 2019. |
| 8DLF | cryo-EM 3.23 Å | 2×FR DNA | Mei 2022. UniProt 458–617. |
| 7U1T | cryo-EM 3.30 Å | half-DS DNA | Mei, Lieberman deposition. RCSB primary citation: “To be published.” Mei 2022 describes the half-DS cryo-EM model and cites EMD-26305. |
| 5WMF | X-ray 1.90 Å | none | Hexameric ring, DBD. Deakyne 2017. UniProt 470–619. |
| 6NPP / 6NPI / 6NPM | X-ray | fragment KWG on 6NPP | Messick 2019. 6NPP ligand: 3-(phenylethynyl)-2-(1H-pyrrol-1-yl)benzoic acid. |
| 6VH6 | X-ray 1.30 Å | fragment QX4 | Messick 2020. Ligand: 4-hydroxy-6-methyl-2H-1-benzopyran-2-one. |
| 1YY6 | X-ray 1.70 Å | EBNA1 peptide 441–450 on USP7 | Saridakis 2005. Host USP7 is the protein partner, not a viral ligand toggle. |
| 5WUM / 5WUN | X-ray | EBNA1 NLS peptide 378–386 on importin | Nakada, Hirano & Matsuura 2017. |
| 2FYY and related CK2 structures | X-ray | EBNA1 peptide 407–417 | Cao 2014 UniProt cross-refs. Peptide complexes, not a full-chain ligand. |

DNA is the physiological ligand of the DBD. Fragment inhibitors are experimental crystal ligands of the DBD, not oriP DNA.

Gap: Bochkarev et al. 1996 report the consensus-site co-crystal of EBNA1 459–607. UniProt P03211 and PDBe best-structures mapping list 1B3T and 1VHI, not a separate 1996 consensus PDB. This pass did not confirm a current RCSB ID for that 1996 consensus complex. PDB 1B3U is human PP2A PR65/A, not EBNA1.

## Sections (EBV EBNA1 numbering)

Ranges are inclusive on P03211. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–32 | N-terminus before domain A | literature |
| ath1 | 33–64 | Domain A / ATH1 approach, including GR1 | literature |
| gr1 | 40–67 | Chromosome-tethering GR1 (nested in ath1/ur1) | uniprot |
| ur1 | 65–89 | UR1 zinc hook | literature |
| cxxc | 79–82 | UR1 dicysteine (nested in ur1) | literature |
| gar | 90–325 | Gly-Ala repeat | literature |
| gr2 | 326–378 | Domain B / GR2 / looping domain | literature |
| nls | 379–386 | Nuclear localization signal | literature |
| ck2 | 387–395 | CK2 / CSNK2B interaction stretch | literature |
| linker | 396–435 | Linker after CK2, before USP7 peptide | predicted |
| usp7 | 436–450 | USP7-binding peptide | literature |
| narm | 451–468 | DBD N-terminal arm | literature |
| kk | 460–461 | K460/K461 (nested in narm) | literature |
| flank | 469–504 | Flanking DNA-binding domain | literature |
| core | 505–607 | Core DNA-binding and dimerization domain | literature |
| r491 | 491 | Dimer-dimer residue R491 (nested in core) | literature |
| y518 | 518 | Tyr518 DNA cross-link (nested in core) | literature |
| d581 | 581 | Dimer-dimer residue D581 (nested in core) | literature |
| t585 | 585 | Hexamer-interface residue T585 (nested in core) | literature |
| ctail | 608–641 | C-terminal tail after the crystal DBD | literature |

### nterm 1–32 — N-terminus before domain A

function: Hung, Kang & Kieff 2001 place the first basic chromosome-binding domain inside aa 1–89 and note a basic stretch at 33–83. Sears et al. 2004 start domain A at aa 33. UniProt P03211 marks 1–15 Gly-rich and 1–128 disordered. AlphaFold pLDDT is < 50 across this window. No published point mutant names a residue in 1–32 in the papers read here.

homologNote: No KSHV or HSV-1 homolog. LANA / ORF73 is not superimposed. Do not map EBNA1 1–32 onto LANA 1–32; LANA chromosome docking is a separate N-terminal peptide (Barbera et al. 2006), recorded on the ORF73 page.

### ath1 33–64 — Domain A / ATH1 approach, including GR1

function: Sears et al. 2004: domain A is aa 33–89 and functions as an AT hook that binds AT-rich DNA. Singh et al. 2009: ATH1 is the Gly-Arg repeat at aa 40–54; deletion of ATH1 decreases transactivation. Hung et al. 2001: both N-terminal basic domains are required for wild-type mitotic chromosome association. UniProt GR1 is 40–67.

homologNote: No homolog window. LANA does not carry this EBNA1 AT-hook cassette.

### gr1 40–67 — Chromosome-tethering GR1 (nested)

function: UniProt P03211 region “Chromosome-tethering GR1” 40–67, citing Hung 2001, Sears 2004, and Hodin 2013. Overlaps ATH1 40–54 (Singh 2009) and the start of UR1 at 65. Confidence remains `uniprot` for the exact 40–67 bounds; the AT-hook and chromosome-binding functions of the surrounding domain A are literature.

homologNote: No homolog window.

### ur1 65–89 — UR1 zinc hook

function: Singh et al. 2009: UR1 is aa 65–89, necessary for transactivation, and contains a conserved dicysteine motif. Aras et al. 2009: UR1 coordinates zinc; zinc chelation reduces transactivation; UR1 dimerizes upon zinc coordination. Mei et al. 2022: EBNA1 NTD aa 1–90 binds the AT-rich spacer of 2×FR DNA in a Zn-dependent complex with the DBD; C79A/C81A loses that complex. UniProt UR1 65–89.

homologNote: No homolog window. Do not transfer UR1 zinc chemistry onto LANA.

### cxxc 79–82 — UR1 dicysteine (nested)

function: UniProt P03211 mutagenesis 79–82: complete loss of FR binding and almost complete loss of transactivation. Sequence at 79–82 is CIGC. Aras et al. 2009 and Mei et al. 2022 identify C79 and C81 as the zinc-coordinating cysteines. Nested inside UR1.

homologNote: No homolog window.

### gar 90–325 — Gly-Ala repeat

function: UniProt GAr 90–325. Ceccarelli & Frappier 2000: Gly-Ala repeat 101–325 is not required for replication, transactivation, or segregation and enables CTL evasion. Levitskaya et al. 1995: the internal Gly-Ala repeat inhibits MHC class I antigen processing in cis. Yin et al. 2003: GAr inhibits EBNA1 synthesis and antigen presentation. Apcher et al. 2009: GAr suppresses mRNA translation in cis. Yates, Warren & Sugden 1985: the repetitive third of the EBNA1 gene is not essential for oriP plasmid replication. Repeat length varies by strain; B95-8 coordinates above are the ones used here.

homologNote: No homolog window. LANA internal repeats are Gln/Glu/Asp-rich, not Gly-Ala.

### gr2 326–378 — Domain B / GR2 / looping domain

function: Ceccarelli & Frappier 2000: residues 325–376 are the DNA looping domain, required for transactivation and long-term segregation, dispensable for transient replication. Sears et al. 2004: domain B is aa 328–378, an AT hook, and the EBP2-binding region; domain B is not essential for metaphase chromosome association in their human-cell assays. Shire et al. 1999: EBP2 interacts with EBNA1 sequences important for plasmid maintenance. Hung et al. 2001: second basic domain within 323–386. Debate: EBP2-mediated tethering (Shire 1999) versus AT-hook tethering independent of EBP2 (Sears 2004). Both papers are EBV measurements; keep both.

homologNote: No homolog window. LANA C-terminal chromosome association via BRD proteins is LANA biology, not an EBNA1 GR2 result.

### nls 379–386 — Nuclear localization signal

function: Ceccarelli & Frappier 2000 cite the basic NLS as residues 379–386. Sequence KRPRSPSS. UniProt NLS 379–386; phosphorylation at Ser-385 increases nuclear import efficiency. Nakada, Hirano & Matsuura 2017: crystal structures of the EBNA1 NLS peptide with importin (PDB 5WUM, 5WUN). Fischer et al. 1997 and Ito et al. 2000: EBNA1 binds karyopherin alpha2 and alpha1.

homologNote: No homolog window. LANA NLS is a separate N-terminal motif (Piolot et al. 2001), not this EBNA1 peptide.

### ck2 387–395 — CK2 / CSNK2B interaction stretch

function: UniProt region 387–395 “Interaction with host CSNK2B”; phosphorylation at Ser-393 required for that interaction. Sivachandran, Cao & Frappier 2010: EBNA1 hijacks CK2 to disrupt PML nuclear bodies; Ser-393 is required. Cao et al. 2014: CK2 regulatory-subunit interaction motif; UniProt mutagenesis 387–394 and S393. Sequence 387–395 is QSSSSGSPP.

homologNote: No homolog window.

### linker 396–435 — Linker after CK2, before USP7 peptide

function: No published point mutant names a residue in 396–435 in the papers read here. Holds the CK2 stretch relative to the USP7 peptide. Holowaty et al. 2003 mapped USP7 binding to 395–450, so this slice sits inside that broader window without its own crystal.

homologNote: No homolog window. Confidence `predicted` for the cut; function is scaffold copy only.

### usp7 436–450 — USP7-binding peptide

function: Holowaty et al. 2003: USP7 interaction maps to 395–450; Δ395–450 loses USP7 binding and increases EBNA1 replication activity about 4-fold. Saridakis et al. 2005: USP7 binding localizes to 436–450; peptide 441–450 (DPGEGPSTGP) co-crystallized with the USP7 N-terminal domain (PDB 1YY6); S447A abolishes binding; E444A decreases it. UniProt region 436–450; mutagenesis E444 and S447. Saridakis et al. 2005: USP7 binding is not required for EBNA1 replication, segregation, or transactivation in the Holowaty assays they cite, but EBNA1 can compete with p53 for USP7.

homologNote: No homolog window. Do not transfer USP7 binding onto LANA.

### narm 451–468 — DBD N-terminal arm

function: Sears et al. 2004 place the DBD at 451–640. UniProt DBD/DD starts at 452. Mei et al. 2022: N-terminal arm of the DBD aa 444–468 wraps the DNA minor groove; high-resolution cryo-EM was limited to about 459–615. Ambinder et al. 1991: 459 is the N-terminal boundary for wild-type DNA binding.

homologNote: No homolog window. LANA also has an N-terminal arm on its DBD (Domsic 2013; Hellert 2015); that arm is LANA numbering and is not superimposed.

### kk 460–461 — K460/K461 (nested)

function: UniProt DNA-binding residues 460 and 461. Mei et al. 2022: K460 and K461 contact DNA in the cryo-EM maps; K460A/K461A and K460R/K461R have only minor DNA-binding defects but abrogate oriP-dependent replication. Bochkarev et al. 1996: residues 459–469 are important for binding lower-affinity sites; Lys461 contacts DNA in the consensus co-crystal.

homologNote: No homolog window.

### flank 469–504 — Flanking DNA-binding domain

function: Bochkarev et al. 1996: flanking domain residues 461–504; helix 477–489 projects toward DNA; Lys477 and Asn480 are among the sequence-determining contacts on the consensus half-site. Bochkarev et al. 1995: flanking helix N-terminus contacts the outer recognition element. This section starts at 469 so that 451–468 remains the arm and 461–468 is covered by narm plus kk.

homologNote: No homolog window.

### core 505–607 — Core DNA-binding and dimerization domain

function: Bochkarev et al. 1995/1996: core domain dimerizes and is structurally similar to papillomavirus E2 DBD without sequence conservation; core makes no direct base contacts in the 1996 co-crystal. Ambinder et al. 1991: C-terminal boundary for wild-type binding is 607; core within 493–584. Ceccarelli & Frappier 2000: EBNA1 1–607 retains replication, segregation, and transactivation. Recognition helix includes Lys514–Arg522 (Bochkarev 1996). PDB 1VHI ends at 607.

homologNote: No homolog window. Do not fit this core onto LANA DBD.

### r491 491 — Dimer-dimer residue R491 (nested)

function: UniProt site 491: interaction dimer-dimer; mutagenesis impairs cooperative DNA binding and, in one allele, DNA replication. Malecka et al. 2019: DS half-site crystal (PDB 6PW2); dimer-dimer interface requires a hydrogen-bond network involving R491 and D581; disruption loses stable dimer-dimer complex on DNA, compromises oriP replication, and impairs MCM3 recruitment.

homologNote: No homolog window.

### y518 518 — Tyr518 DNA cross-link (nested)

function: Dheekollu et al. 2021: Y518 is essential for cell-cycle-dependent EBNA1-DNA cross-linking at oriP, replication-fork termination, episome maintenance, and LCL outgrowth. Y518F still binds oriP by ChIP but does not form the covalent adduct. UniProt active site 518 for site-specific DNA endonuclease activity; covalent DNA binding; mutagenesis: loss of cross-linking and episome maintenance. Bochkarev et al. 1996 place the recognition helix at Lys514–Arg522.

homologNote: No homolog window.

### d581 581 — Dimer-dimer residue D581 (nested)

function: UniProt mutagenesis 581: loss of DNA replication and cooperative DNA binding; one allele forms a single dimer on DNA. Malecka et al. 2019: D581 partners R491 at the DS dimer-dimer interface (PDB 6PW2).

homologNote: No homolog window.

### t585 585 — Hexamer-interface residue T585 (nested)

function: Deakyne et al. 2017: hexameric ring crystal (PDB 5WMF); interface pivots around T585. T585P, a natural polymorphism, increases cooperative DNA binding in vitro, mildly affects replication, and strongly impairs episome maintenance, ORC2 / H3K4me3 assembly at oriP, and subnuclear foci. UniProt mutagenesis 585: decreased DNA binding, functional chromatin formation, and ORC recruitment at oriP.

homologNote: No homolog window. LANA also forms higher-order DBD oligomers (Domsic 2013; Hellert 2013); that interface is LANA residues, not T585.

### ctail 608–641 — C-terminal tail after the crystal DBD

function: Ceccarelli & Frappier 2000: acidic C-terminus; 13 of 21 residues in 620–641 are Asp or Glu. Their 1–607 truncation retained replication, segregation, and transactivation, contrary to earlier reports that used a 619 cut. They note the 607–619 sequence as a possible source of the discrepancy. UniProt disordered 612–641; acidic compositional bias 620–641. Sears et al. 2004 DBD ends at 640. No published point mutant of a named residue in 608–641 was read here.

homologNote: No homolog window.

## Whole-protein EBV function

EBNA1 is the EBV latent origin-binding protein required for oriP-dependent replication and episome maintenance (Yates, Warren & Sugden 1985; Rawlins et al. 1985). It binds the FR and DS elements of oriP as a dimer (Ambinder et al. 1991; Summers et al. 1996; Yates, Camiolo & Bashaw 2000). DS is the minimal replicator; FR supports retention and partitioning (Yates et al. 2000). Chromosome tethering uses the N-terminal AT-hook / GR domains (Hung et al. 2001; Sears et al. 2004). The Gly-Ala repeat limits MHC I presentation (Levitskaya et al. 1995; Yin et al. 2003). EBNA1 binds USP7 and can compete with p53 (Holowaty et al. 2003; Saridakis et al. 2005) and hijacks CK2 to disrupt PML bodies (Sivachandran et al. 2010). Y518-dependent DNA cross-linking contributes to replication termination at oriP (Dheekollu et al. 2021).

## Gaps

- Homolog call is none. Fold-similarity language in Domsic 2013 and Hellert 2013/2015 is recorded and not used as an overlay edge.
- Bochkarev 1996 consensus-site co-crystal: paper verified; current RCSB ID not confirmed on UniProt P03211 or PDBe mapping. 1B3T is the verified DNA complex from the 1998 paper.
- 7U1T RCSB primary citation is “To be published”; Mei 2022 is the paper that describes the half-DS cryo-EM model.
- 5T7X is an NPC patient-derived DBD with Mutation(s): Yes; not the B95-8 wild-type sequence.
- GR1 40–67 exact bounds are UniProt; papers use 33–89, 40–54, or 40–55.
- GAr bounds differ: UniProt 90–325; Ceccarelli 101–325; Hung 90–327.
- GR2 / domain B / looping-domain bounds differ: 325–376, 328–378, 327–377, 323–386.
- EBP2 versus AT-hook tethering debate (Shire 1999 versus Sears 2004) is unresolved in this pass.
- Acidic-tail function debate (Ceccarelli 2000 versus earlier 619-cut reports) is recorded, not settled.
- Current trio JSON sections are UniProt seeds with empty function text. This file does not rewrite `public/data/trios/EBNA1.json`.
- Several older J Virol papers were read as publisher HTML; residue cuts were taken from those pages and UniProt.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year, except where noted.

- Ambinder, Mullen, Chang, Hayward & Hayward 1991. Functional domains of Epstein-Barr virus nuclear antigen EBNA-1. J Virol 65:1466–1478. DOI 10.1128/jvi.65.3.1466-1478.1991. PMID 1847464.
- Ambinder, Shah, Rawlins, Hayward & Hayward 1990. Definition of the sequence requirements for binding of the EBNA-1 protein to its palindromic target sites in Epstein-Barr virus DNA. J Virol 64:2369–2379. DOI 10.1128/jvi.64.5.2369-2379.1990.
- Apcher et al. 2009. mRNA translation regulation by the Gly-Ala repeat of Epstein-Barr virus nuclear antigen 1. J Virol 83:1289–1298. DOI 10.1128/jvi.01369-08.
- Aras, Singh, Johnston, Foster & Aiyar 2009. Zinc coordination is required for and regulates transcription activation by Epstein-Barr nuclear antigen 1. PLoS Pathog 5:e1000469. DOI 10.1371/journal.ppat.1000469. PMID 19521517.
- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Bochkarev, Barwell, Pfuetzner, Furey, Edwards & Frappier 1995. Crystal structure of the DNA-binding domain of the Epstein-Barr virus origin-binding protein EBNA1. Cell 83:39–46. DOI 10.1016/0092-8674(95)90232-5. PMID 7553871. PDB 1VHI.
- Bochkarev, Barwell, Pfuetzner, Bochkareva, Frappier & Edwards 1996. Crystal structure of the DNA-binding domain of the Epstein-Barr virus origin-binding protein, EBNA1, bound to DNA. Cell 84:791–800. DOI 10.1016/S0092-8674(00)81056-9.
- Bochkarev, Bochkareva, Frappier & Edwards 1998. The 2.2 Å structure of a permanganate-sensitive DNA site bound by the Epstein-Barr virus origin binding protein, EBNA1. J Mol Biol 284:1273–1278. DOI 10.1006/jmbi.1998.2247. PMID 9878348. PDB 1B3T.
- Cao, Shire, Landry, Gish, Pawson & Frappier 2014. Identification of a novel protein interaction motif in the regulatory subunit of casein kinase 2. Mol Cell Biol 34:246–258. DOI 10.1128/mcb.00968-13. PMID 24216761.
- Ceccarelli & Frappier 2000. Functional analyses of the EBNA1 origin DNA binding protein of Epstein-Barr virus. J Virol 74:4939–4948. DOI 10.1128/jvi.74.11.4939-4948.2000.
- Deakyne, Malecka, Messick & Lieberman 2017. Structural and functional basis for an EBNA1 hexameric ring in Epstein-Barr virus episome maintenance. J Virol 91:e01046-17. DOI 10.1128/JVI.01046-17. PMID 28701406. PDB 5WMF.
- Dheekollu et al. 2017. Carcinoma-risk variant of EBNA1 deregulates Epstein-Barr virus episomal latency. Oncotarget 8:7248–7264. DOI 10.18632/oncotarget.14540. PMID 28077791. PDB 5T7X.
- Dheekollu, Wiedmer, Ayyanathan, Deakyne, Messick & Lieberman 2021. Cell-cycle-dependent EBNA1-DNA crosslinking promotes replication termination at oriP and viral episome maintenance. Cell 184:643–654. DOI 10.1016/j.cell.2020.12.022. PMID 33482082.
- Domsic, Chen, Lu, Marmorstein & Lieberman 2013. Molecular basis for oligomeric-DNA binding and episome maintenance by KSHV LANA. PLoS Pathog 9:e1003672. DOI 10.1371/journal.ppat.1003672. Analog comparison only; not an overlay source.
- Fischer, Kremmer, Lautscham, Mueller-Lantzsch & Grässer 1997. Epstein-Barr virus nuclear antigen 1 forms a complex with the nuclear transporter karyopherin alpha2. J Biol Chem 272:3999–4005. DOI 10.1074/jbc.272.7.3999. PMID 9020106.
- Hellert et al. 2013. A structural basis for BRD2/4-mediated host chromatin interaction and oligomer assembly of Kaposi sarcoma-associated herpesvirus and murine gammaherpesvirus LANA proteins. PLoS Pathog 9:e1003640. DOI 10.1371/journal.ppat.1003640. Analog comparison only.
- Hellert et al. 2015. The 3D structure of Kaposi sarcoma herpesvirus LANA C-terminal domain bound to DNA. Proc Natl Acad Sci USA 112:6694–6699. DOI 10.1073/pnas.1421804112. Analog comparison only.
- Hodin, Najrana & Yates 2013. Efficient replication of Epstein-Barr virus-derived plasmids requires tethering by EBNA1 to host chromosomes. J Virol 87:13020–13028. DOI 10.1128/jvi.01606-13. PMID 24067969.
- Holowaty, Sheng, Nguyen, Arrowsmith & Frappier 2003. Protein interaction domains of the ubiquitin-specific protease, USP7/HAUSP. J Biol Chem 278:47753–47761. DOI 10.1074/jbc.M307200200. PMID 14506283.
- Holowaty et al. 2003. Protein profiling with Epstein-Barr nuclear antigen-1 reveals an interaction with the herpesvirus-associated ubiquitin-specific protease HAUSP/USP7. J Biol Chem 278:29987–29994. DOI 10.1074/jbc.M303977200. PMID 12783858.
- Hung, Kang & Kieff 2001. Maintenance of Epstein-Barr virus (EBV) oriP-based episomes requires EBV-encoded nuclear antigen-1 chromosome-binding domains, which can be replaced by high-mobility group-I or histone H1. Proc Natl Acad Sci USA 98:1865–1870. DOI 10.1073/pnas.98.4.1865. PMID 11172042.
- Ito et al. 2000. Epstein-Barr virus nuclear antigen-1 binds to nuclear transporter karyopherin alpha1/NPI-1 in addition to karyopherin alpha2/Rch1. Virology 266:110–119. DOI 10.1006/viro.1999.0054. PMID 10612665.
- Levitskaya et al. 1995. Inhibition of antigen processing by the internal repeat region of the Epstein-Barr virus nuclear antigen-1. Nature 375:685–688. DOI 10.1038/375685a0. PMID 7540727.
- Malecka et al. 2019. Structural basis for cooperative binding of EBNA1 to the Epstein-Barr virus dyad symmetry minimal origin of replication. J Virol 93:e00487-19. DOI 10.1128/jvi.00487-19. PMID 31142669. PDB 6PW2.
- Mei et al. 2022. Cryo-EM structure and functional studies of EBNA1 binding to the family of repeats and dyad symmetry elements of Epstein-Barr virus oriP. J Virol 96:e00949-22. DOI 10.1128/jvi.00949-22. PMID 36037477. PDB 8DLF.
- Messick et al. 2019. Structure-based design of small-molecule inhibitors of EBNA1 DNA binding blocks Epstein-Barr virus latent infection and tumor growth. Sci Transl Med 11:eaau5612. DOI 10.1126/scitranslmed.aau5612. PMID 30842315. PDB 6NPP.
- Messick et al. 2020. Biophysical screens identify fragments that bind to the viral DNA-binding proteins EBNA1 and LANA. Molecules 25:1760. DOI 10.3390/molecules25071760. PMID 32290261. PDB 6VH6.
- Nakada, Hirano & Matsuura 2017. Structural basis for the regulation of nuclear import of Epstein-Barr virus nuclear antigen 1 (EBNA1) by phosphorylation of the nuclear localization signal. Biochem Biophys Res Commun 484:113–117. DOI 10.1016/j.bbrc.2017.01.063. PMID 28104399.
- Rawlins, Milman, Hayward & Hayward 1985. Sequence-specific DNA binding of the Epstein-Barr virus nuclear antigen (EBNA-1) to clustered sites in the plasmid maintenance region. Cell 42:859–868. DOI 10.1016/0092-8674(85)90282-x. PMID 2996781.
- Saridakis et al. 2005. Structure of the p53 binding domain of HAUSP/USP7 bound to Epstein-Barr nuclear antigen 1. Mol Cell 18:25–36. DOI 10.1016/j.molcel.2005.02.029. PMID 15808506. PDB 1YY6.
- Sears, Ujihara, Wong, Ott, Middeldorp & Aiyar 2004. The amino terminus of Epstein-Barr virus (EBV) nuclear antigen 1 contains AT hooks that facilitate the replication and partitioning of latent EBV genomes by tethering them to cellular chromosomes. J Virol 78:11487–11505. DOI 10.1128/jvi.78.21.11487-11505.2004. PMID 15479791.
- Shah, Ambinder, Hayward & Hayward 1992. Binding of EBNA-1 to DNA creates a protease-resistant domain that encompasses the DNA recognition and dimerization functions. J Virol 66:3355–3362. DOI 10.1128/jvi.66.6.3355-3362.1992.
- Shire, Ceccarelli, Avolio-Hunter & Frappier 1999. EBP2, a human protein that interacts with sequences of the Epstein-Barr virus nuclear antigen 1 important for plasmid maintenance. J Virol 73:2587–2595. DOI 10.1128/jvi.73.4.2587-2595.1999. PMID 10074103.
- Singh, Shen, Cole & Aiyar 2009. Optimal transactivation by Epstein-Barr nuclear antigen 1 requires the UR1 and ATH1 domains. J Virol 83:4227–4235. DOI 10.1128/jvi.02578-08.
- Sivachandran, Sarkari & Frappier 2008. Epstein-Barr nuclear antigen 1 contributes to nasopharyngeal carcinoma through disruption of PML nuclear bodies. PLoS Pathog 4:e1000170. DOI 10.1371/journal.ppat.1000170. PMID 18833293.
- Sivachandran, Cao & Frappier 2010. Epstein-Barr virus nuclear antigen 1 hijacks the host kinase CK2 to disrupt PML nuclear bodies. J Virol 84:11113–11123. DOI 10.1128/jvi.01183-10. PMID 20719947.
- Summers, Barwell, Pfuetzner, Edwards & Frappier 1996. Cooperative assembly of EBNA1 on the Epstein-Barr virus latent origin of replication. J Virol 70:1228–1231. DOI 10.1128/jvi.70.2.1228-1231.1996. PMID 8551585.
- Yates, Warren & Sugden 1985. Stable replication of plasmids derived from Epstein-Barr virus in various mammalian cells. Nature 313:812–815. DOI 10.1038/313812a0. PMID 2983224.
- Yates, Camiolo & Bashaw 2000. The minimal replicator of Epstein-Barr virus oriP. J Virol 74:4512–4522. DOI 10.1128/JVI.74.10.4512-4522.2000.
- Yin, Manoury & Fåhraeus 2003. Self-inhibition of synthesis and antigen presentation by Epstein-Barr virus-encoded EBNA1. Science 301:1371–1374. DOI 10.1126/science.1088902. PMID 12958359.

PDB DOIs: 10.2210/pdb1VHI/pdb; 10.2210/pdb1B3T/pdb; 10.2210/pdb5T7X/pdb; 10.2210/pdb6PW2/pdb; 10.2210/pdb8DLF/pdb; 10.2210/pdb7U1T/pdb; 10.2210/pdb5WMF/pdb; 10.2210/pdb6NPP/pdb; 10.2210/pdb6VH6/pdb; 10.2210/pdb1YY6/pdb.
