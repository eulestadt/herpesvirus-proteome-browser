# KSHV ORF9 — DNA polymerase catalytic subunit (Pol-8)

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. KSHV sentences stay on KSHV papers. HSV-1 and EBV polymerase results are cited only as labeled comparators.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 / type P |
| Gene | ORF9 |
| UniProt | Q2HRD0 (DPOL_HHV8P), 1012 aa, reviewed |
| Protein | DNA polymerase catalytic subunit; EC 2.7.7.7 and EC 3.1.26.4 |
| Sequence source | UniProt Q2HRD0; proteome UP000000942 |
| Protein existence | UniProt: inferred from homology |

UniProt FUNCTION is marked “By similarity”: replication of viral genomic DNA; six-protein replication complex; intrinsic RNase H activity. No KSHV paper read in this pass measured ORF9 RNase H. Do not treat that UniProt sentence as a KSHV experiment.

UniProt features on reviewed Q2HRD0: chain 1–1012; disordered 1–31 (MobiDB-lite); low-complexity 21–31. No PDB cross-reference. RCSB UniProt search for Q2HRD0 returned no entry. Unreviewed TrEMBL O40915 lists automatic Pfam domains 226–460 and 524–987; those bounds are not on Q2HRD0 and were not used as KSHV cuts. InterPro residue lookup for Q2HRD0 now returns computational matches, including Pfam exonuclease 226–460, Pfam family-B polymerase 524–987, and the family-B conserved site 750–758. Those InterPro bounds are automatic signatures, not KSHV mutants, and were not used to upgrade segment badges.

## Homolog call

- ICTV Orthoherpesviridae Table 2: DNA polymerase catalytic subunit is HSV-1 UL30, HCMV UL54, KSHV ORF9.
- Lin, Dai & Ricciardi 1998: ORF9 encodes Pol-8, 1012 aa, ~114 kDa; ORF59 encodes PF-8.
- Wu et al. 2001: ORF9 is the KSHV POL core replication protein.

MAFFT of this trio:

| Pair | Identity | Similarity (BLOSUM62 > 0) | n |
| --- | --- | --- | --- |
| ORF9 vs BALF5 | 56.0% | 70.3% | 991 |
| ORF9 vs UL30 | 40.4% | 57.8% | 996 |

| Gene | UniProt | Strain | Length |
| --- | --- | --- | --- |
| EBV BALF5 | P03198 | B95-8 | 1015 |
| HSV-1 UL30 | P04293 | 17 | 1235 |

## Published domain / core cut

There is **no** experimental structure of ORF9 / Pol-8 on RCSB. Related structures are PF-8 / ORF59 (PDB 3HSL, 3I2M), not the polymerase.

Published KSHV cuts that exist:

- Lin, Dai & Ricciardi 1998: full-length Pol-8 (1012 aa) was cloned and shown to bind PF-8 and to require PF-8 for processive M13 synthesis. No domain deletion series.
- Baltz et al. 2009: peptides of Pol-8 residues **985–1012** (28-mer) and **998–1012** (15-mer). The 28-mer inhibited PF-8-stimulated DNA synthesis with IC50 ~50 µM; the 15-mer and a scrambled 28-mer had IC50 >250 µM. The authors treat this as evidence that some C-terminal Pol-8 residues participate in PF-8 binding. They also built a homology model from HSV Pol and RB69; that model is not a KSHV crystal.
- Chen, Ciustea & Ricciardi 2005 and Wu et al. 2001: Pol-8 alone is cytoplasmic; PF-8 is required for nuclear translocation. Those papers map PF-8, not Pol-8 domains.

Homology mapping of the Liu et al. 2006 HSV domain cut onto ORF9 (MAFFT; not a KSHV crystal):

| Liu 2006 HSV cut | ORF9 map | Note |
| --- | --- | --- |
| pre-NH2 1–140 | 1–94 | ORF9 N-terminus is MDFFNPFI, not FYNPYL |
| NH2 141–362 | 95–290 | homology |
| exonuclease 363–593 | 291–510 | homology; DIE at 296–298 |
| NH2 third motif 594–639 | 511–554 | homology; HSV 638–639 have no KSHV partner |
| linker 641–700 | 555–568 | short; no HSV acidic insert |
| palm 701–766 | 569–635 | homology |
| fingers 767–825 | 636–695 | homology |
| palm 826–956 | 696–822 | homology |
| thumb 957–1197 | 823–1010 | homology; ORF9 1010 is the last residue whose MAFFT partner is HSV 1197 |
| UL42 peptide 1198–1235 | 1011–1012 | sparse MAFFT partners of HSV 1198–1199; not an HSV-style hook by itself |

HSV 638–652 has no KSHV partner in this MSA. The mapped NH2-return therefore ends at ORF9 554 (HSV 637), and the short linker starts at ORF9 555 (HSV 653).

**Recommended overlay core:** ORF9 **95–1010** (mapped NH2 domain through thumb), with the Baltz C-terminal peptide 985–1012 nested at the end. Do not use EBV BALF5 88–1013 as a KSHV literature core.

Bennett & Götte 2013 Table 1 lists KSHV ORF9 as 1013 aa and places a “FYNPYL” window at residues 3–9. UniProt Q2HRD0 is 1012 aa and starts MDFFNPFI. That table is not used for KSHV residue calls.

## Sections (KSHV ORF9 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| ndis | 1–31 | N-terminal disordered stretch (UniProt MobiDB) | uniprot |
| nmot | 3–8 | N-terminal FFNPFI; not a published KSHV FYNP mutant | predicted |
| pren | 1–94 | Pre-NH2-terminal stretch (HSV map) | predicted |
| nab69 | 69–82 | Nabiee peptide 69–82 | literature |
| nab70 | 70–82 | Nabiee peptide 70–82 | literature |
| ntd | 95–290 | NH2-terminal domain (HSV map) | predicted |
| nab154 | 154–164 | Nabiee peptide 154–164 | literature |
| exo | 291–510 | 3′–5′ exonuclease domain (HSV map) | predicted |
| nab323 | 323–336 | Nabiee peptide 323–336 | literature |
| nab396 | 396–404 | Nabiee peptide 396–404 | literature |
| nab470 | 470–482 | Nabiee peptide 470–482 | literature |
| exoi | 295–299 | Exo I register, FDIEC; Asp296 Glu298 | predicted |
| exoii | 383 | Candidate Exo II aspartate | predicted |
| exoiii | 498 | Candidate Exo III aspartate | predicted |
| ntd3 | 511–554 | NH2-terminal return (HSV map) | predicted |
| linker | 555–568 | Short linker into palm (HSV map) | predicted |
| palm1 | 569–635 | Palm, N-terminal fragment (HSV map) | predicted |
| motifa | 585–594 | Motif A register, DFASLYPS | predicted |
| fingers | 636–695 | Fingers domain (HSV map) | predicted |
| nab671 | 671–677 | Nabiee peptide 671–677 | literature |
| motifb | 681–692 | Motif B window (HSV map) | predicted |
| palm2 | 696–822 | Palm, C-terminal fragment (HSV map) | predicted |
| ygdtds | 750–755 | YGDTDS motif present in the sequence | predicted |
| kkry | 804–807 | KKRY motif present in the sequence | predicted |
| thumb | 823–1010 | Thumb (HSV map) | predicted |
| nab933 | 933–940 | Nabiee peptide 933–940 | literature |
| nab938 | 938–950 | Nabiee peptide 938–950 | literature |
| nab989 | 989–999 | Nabiee peptide 989–999 | literature |
| pf8 | 985–1012 | C-terminal 28-mer tested against PF-8 | literature |
| c15 | 998–1012 | C-terminal 15-mer; weak PF-8 inhibition | literature |

YGDTDS, KKRY, motif A, and the Exo I DIE triplet are present on the UniProt sequence. Confidence stays `predicted` until a KSHV paper mutates them. Baltz et al. 2009 named C-terminal peptides 985–1012 and 998–1012. Nabiee et al. 2020 printed catalog-matching ORF9 peptides nested on this table. Those windows are virion-detection prints, not functional domain mutants.

## Function and homologNote drafts

### Whole protein

Function: Lin, Dai & Ricciardi 1998: Pol-8 bound PF-8 in vitro, including after ethidium bromide wash. Pol-8 alone incorporated only a few nucleotides on primed M13; with PF-8 it synthesized full-length 7249-nt products. HSV-1 UL30 and HHV-6 polymerase / processivity factor did not replace the KSHV pair. Chan & Chandran 2000: PF-8 co-immunoprecipitated Pol-8; PF-8 stimulated Pol-8 processivity on poly(dA)-oligo(dT). AuCoin et al. 2004: ORF9 is one of the six core proteins required for KSHV oriLyt replication. Dorjsuren et al. 2003 abstract: purified His6-tagged POL synthesized DNA in vitro, and foscarnet and cidofovir diphosphate blocked that synthesis. Chen et al. 2023: F-ORF9 is cytoplasmic alone; GFP-ORF59 conveys F-ORF9 to the nucleus. Baltz et al. 2009 named C-terminal peptides 985–1012 and 998–1012. Nabiee et al. 2020 printed catalog-matching ORF9 peptides nested on this table. Those windows are virion-detection prints, not functional domain mutants.

HomologNote: Tsurumi, Daikoku, Kurachi & Nishiyama 1993 measured the same class of processivity jump for EBV BALF5 plus BMRF1. That is EBV biochemistry. HSV UL42–UL30 is a third pair (Digard et al. 1993). Lin 1998 showed the three pairs are not interchangeable.

### ndis (1–31), nmot (3–8), pren (1–94)

Function: UniProt Q2HRD0 marks 1–31 disordered and 21–31 low-complexity. Sequence 3–8 is FFNPFI. Narita et al. 2015 printed the KSHV N-terminus as MDFFNPFI in an alignment and mutated EBV BALF5, not ORF9. No KSHV paper mutated this stretch. Do not import Narita et al. 2015 Asn8 or Terrell & Coen 2012 FYNPYL results as KSHV data.

HomologNote: EBV FYNPFL 6–11 and HSV FYNPYL 44–49 are published motifs in those viruses. ORF9 does not contain FYNPYL or FYNPFL.

### ntd through thumb (mapped windows)

Function: No KSHV paper read here assigns palm, fingers, thumb, or exonuclease residues of ORF9. Scaffold copy: these windows are MAFFT partners of the Liu 2006 HSV domains. Motifs YGDTDS (750–755), KKRY (804–807), DFASLYPS (585–592), and FDIEC (295–299) are present on Q2HRD0. Zhu, Burnette, Dorjsuren, Roberts, Huleihel, Shoemaker, Marquez, Agbaria & Sei 2005 wrote that KSHV Pol exonuclease activity is highly plausible and did not measure it. Coen, Duraffour, Topalis, Snoeck & Andrei 2014 selected HVS polymerase S529Y and L631I and stated that those positions are conserved in KSHV; they did not print KSHV residue numbers or reintroduce the changes into KSHV. Baltz et al. 2009 named Pol-8 822–823, V864, Y865, V996, A997, Y1000, and 1005–1012 only in a homology model built on HSV-1 UL30 2GV9.

HomologNote: Rosemarie, Kirschstein & Sugden 2023 mutated EBV BALF5 YGDTDS. Hayes et al. 2021 and Gustavsson et al. 2024 assigned HSV catalytic and exonuclease residues. Neither result is a KSHV mutant or a KSHV structure.

### pf8 (985–1012) and c15 (998–1012)

Function: Baltz et al. 2009 synthesized Pol-8 peptides 985–1012 and 998–1012. The sequences printed in that paper are QCLFQNNTSATVAMLYNFLDIPVTFPTP and MLYNFLDIPVTFPTP. UniProt Q2HRD0 (GK18) has Ile998, so the same windows on the catalog sequence are QCLFQNNTSATVAILYNFLDIPVTFPTP and ILYNFLDIPVTFPTP. The paper does not name the strain of the peptide sequence. The 28-mer inhibited PF-8-stimulated synthesis (IC50 ~50 µM). The 15-mer and a scrambled 28-mer did not (IC50 >250 µM). The PF-8 crystal in that paper is residues 1–304 of ORF59, not ORF9.

HomologNote: HSV UL42 binds a C-terminal UL30 peptide (Digard et al. 1993; Zuccola et al. 2000). Baltz et al. 2009 invoked that analogy, then tested KSHV peptides. The KSHV result is the peptide IC50, not an HSV crystal pose on ORF9. EBV BMRF1–BALF5 binding residues on BALF5 remain unmapped in the papers read here.

### Nested Nabiee et al. 2020 peptides

Nabiee et al. 2020 printed these windows on BAC16 / iSLK KSHV virions. Printed windows were kept as printed. Catalog Q2HRD0 residue 998 is I. Peptide 989–999 overlaps live Baltz windows and is a distinct printed window. These windows are virion-detection prints, not functional domain mutants. Do not copy them onto BALF5 or UL30. DOI 10.3390/v12121382.

- nab69 69–82 `RGEVFAGETGSIWK` Table S3 `69-82: K.RGEVFAGETGSIWK.T`
- nab70 70–82 `GEVFAGETGSIWK` Table S3 `70-82: R.GEVFAGETGSIWK.T`
- nab154 154–164 `FYTLAPQGVNL` Table S6 `154-164: Y.FYTLAPQGVNL.T`
- nab323 323–336 `HTVGNDKPYTRMLL` Table S6 `323-336: L.HTVGNDKPYTRMLL.G`
- nab396 396–404 `DFKLQDFTK` Table S3 `396-404: Y.DFKLQDFTK.I`
- nab470 470–482 `DDISYKDIPPLFK` Table S3 `470-482: K.DDISYKDIPPLFK.S`
- nab671 671–677 `TILDKQQ` Table S3 `671-677: K.TILDKQQ.L`
- nab933 933–940 `QIHDRIPY` Table S6 `933-940: P.QIHDRIPY.V`
- nab938 938–950 `IPYVFVDAPGSLR` Table S3 `938-950: R.IPYVFVDAPGSLR.S`
- nab989 989–999 `QNNTSATVAIL` Table S6 `989-999: F.QNNTSATVAIL.Y`. Catalog residue 998 is I. Residues 998–999 of this peptide are IL.

### Nuclear import (whole protein, not a residue cut)

Function: Wu et al. 2001: Flag-ORF9 is cytoplasmic when expressed alone and nuclear when cotransfected with ORF59/PF-8. Chen, Ciustea & Ricciardi 2005: PF-8 carries an NLS and binding regions that transport Pol-8 into the nucleus; a PF-8 fragment with the N-terminal 21 residues fused to 366–396 supported Pol-8 nuclear translocation. Chen et al. 2023: F-ORF9 is cytoplasmic alone; GFP-ORF59 conveys F-ORF9 to the nucleus. The ORF59 NLS mutant in that paper is ORF59 numbering.

HomologNote: Kawashima et al. 2013 showed the same cytoplasmic-alone / nuclear-with-processivity-factor pattern for EBV BALF5 and BMRF1. That is EBV. Do not paste BMRF1 NLS residues onto PF-8 or ORF9.

## Ligands

None. No experimental ORF9 structure and no ORF9–ligand complex on RCSB. PDB 3HSL / 3I2M are PF-8, not Pol-8. Do not seat HSV nucleotides or PNU-183792 on ORF9 as crystal ligands.

## Honest gaps

- UniProt protein existence is “inferred from homology.”
- No ORF9 crystal or cryo-EM structure.
- No KSHV mutagenesis of YGDTDS, Exo aspartates, or the N-terminal FFNPFI stretch was found.
- RNase H on UniProt is by similarity only.
- Domain ranges other than 985–1012 / 998–1012 are HSV-structure maps.
- Baltz et al. 2009 printed Met at the position that is Ile998 on UniProt Q2HRD0. The peptide experiment used the paper sequence; catalog numbering uses GK18.
- Liu et al. 2006 full text was not re-opened in this verification (JBC PDF returned 403). HSV domain bounds used for the map are those quoted from Liu by Weller & Coen 2012 and those stated by Gustavsson et al. 2024.
- Bennett & Götte 2013 KSHV coordinates disagree with UniProt Q2HRD0 and were not used.
- Dorjsuren et al. 2003 full text remains closed. The abstract reports His6-tagged POL purification and dose-dependent inhibition of in vitro DNA synthesis by foscarnet and cidofovir diphosphate. No residue map is in the abstract.
- Zhu, Burnette, Dorjsuren, Roberts, Huleihel, Shoemaker, Marquez, Agbaria & Sei 2005 measured N-MCT-TP inhibition of KSHV rPol/rPPF synthesis and only hypothesized exonuclease activity.
- Coen, Duraffour, Topalis, Snoeck & Andrei 2014 reported no KSHV polymerase resistance mutant.
- Chen et al. 2023 mapped ORF9–ORF59 colocalization and Hsp90 dependence of the replisome; no ORF9 residue cut.
- RCSB entries returned for KSHV plus “DNA polymerase” were PF-8 (3HSL, 3I2M), LANA, vIRF-1, ORF45, and vFLIP structures, not ORF9.
- Pipeline overlay currently uses EBV numbering; KSHV priority ranges above are ORF9 numbering.
- InterPro residue lookup for Q2HRD0 returns computational family-B matches, including exonuclease 226–460, polymerase domain 524–987, and conserved site 750–758. Those bounds were not used as KSHV literature cuts.

## Citations (DOI or PubMed verified)

1. Lin, Dai & Ricciardi 1998. Cloning and functional analysis of Kaposi’s sarcoma-associated herpesvirus DNA polymerase and its processivity factor. J Virol 72:6228–6232. DOI 10.1128/jvi.72.7.6228-6232.1998. PubMed 9621095.
2. Chan & Chandran 2000. Characterization of human herpesvirus 8 ORF59 protein (PF-8) and mapping of the processivity and viral DNA polymerase-interacting domains. J Virol 74:10920–10929. DOI 10.1128/jvi.74.23.10920-10929.2000.
3. Wu et al. 2001. Origin-independent assembly of Kaposi’s sarcoma-associated herpesvirus DNA replication compartments in transient cotransfection assays and association with the ORF-K8 protein and cellular PML. J Virol 75:1487–1506. DOI 10.1128/jvi.75.3.1487-1506.2001.
4. Chen, Ciustea & Ricciardi 2005. Processivity factor of KSHV contains a nuclear localization signal and binding domains for transporting viral DNA polymerase into the nucleus. Virology 340:183–191. DOI 10.1016/j.virol.2005.06.017.
5. Baltz et al. 2009. The crystal structure of PF-8, the DNA polymerase accessory subunit from Kaposi’s sarcoma-associated herpesvirus. J Virol 83:12215–12228. DOI 10.1128/JVI.01158-09. PubMed 19759157. PDB 3HSL, 3I2M.
6. Liu et al. 2006. J Biol Chem 281:18193–18200. DOI 10.1074/jbc.M602414200. HSV structure used only as a labeled map.
7. Narita et al. 2015. Sci Rep 5:11767. DOI 10.1038/srep11767. EBV comparator only.
8. Terrell & Coen 2012. J Virol 86:11057–11065. DOI 10.1128/JVI.01034-12. HSV comparator only.
9. Rosemarie, Kirschstein & Sugden 2023. mBio 14:e02686-22. DOI 10.1128/mbio.02686-22. EBV comparator only.
10. Tsurumi, Daikoku, Kurachi & Nishiyama 1993. J Virol 67:7648–7653. DOI 10.1128/jvi.67.12.7648-7653.1993. EBV comparator only.
11. Digard et al. 1993. J Virol 67:398–406. DOI 10.1128/jvi.67.1.398-406.1993. HSV comparator only.
12. Zuccola et al. 2000. Mol Cell 5:267–278. DOI 10.1016/S1097-2765(00)80422-0. HSV comparator only.
13. Kawashima et al. 2013. J Virol 87:6482–6491. DOI 10.1128/JVI.03428-12. EBV comparator only.
14. Russo et al. 1996. Nucleotide sequence of the Kaposi sarcoma-associated herpesvirus (HHV8). Proc Natl Acad Sci USA 93:14862–14867. DOI 10.1073/pnas.93.25.14862. Cited by Lin 1998; full text not re-read.
15. ICTV Orthoherpesviridae chapter, Table 2: UL30 / UL54 / ORF9.
16. Weller & Coen 2012. Cold Spring Harb Perspect Biol 4:a013011. DOI 10.1101/cshperspect.a013011. Review quoting Liu 2006 domain bounds; HSV only.
17. AuCoin et al. 2004. Virology 318:542–555. DOI 10.1016/j.virol.2003.10.016. PubMed 14972523. ORF9 required for oriLyt replication; no residue map.
18. Dorjsuren et al. 2003. Protein Expr Purif 29:42–50. DOI 10.1016/s1046-5928(03)00017-2. PubMed 12729724. Abstract only.
19. Chen et al. 2023. Microbiol Spectr 11:e02254-23. DOI 10.1128/spectrum.02254-23. PubMed 37874136.
20. Zhu, Burnette, Dorjsuren, Roberts, Huleihel, Shoemaker, Marquez, Agbaria & Sei 2005. Antimicrob Agents Chemother 49:4965–4973. DOI 10.1128/AAC.49.12.4965-4973.2005. PubMed 16304159.
21. Coen, Duraffour, Topalis, Snoeck & Andrei 2014. Antimicrob Agents Chemother 58:7312–7323. DOI 10.1128/AAC.03957-14. PubMed 25267682. HVS mutants; KSHV conservation stated without KSHV residue numbers.
22. Nabiee et al. 2020. An update of the virion proteome of Kaposi sarcoma-associated herpesvirus. Viruses 12:1382. DOI 10.3390/v12121382.

PDB DOI: 10.2210/pdb3HSL/pdb (PF-8, not ORF9).
