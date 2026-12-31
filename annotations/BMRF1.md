# EBV BMRF1 — DNA polymerase processivity factor

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Function sentences below are drafts tied to those sources. EBV biology is not copied onto KSHV ORF59 or HSV-1 UL42 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BMRF1 |
| UniProt | P03191 (EAD_EBVB9), 404 aa, reviewed, sequence version 1 |
| Protein | DNA polymerase processivity factor BMRF1; also Early Antigen Diffused (EA-D) |
| Sequence source | UniProt P03191; B95-8 proteome UP000153037 |

UniProt FUNCTION (citing Neuhierl & Delecluse 2006, Murayama et al. 2009, Salamun et al. 2019, Zhang et al. 1996, Zhang et al. 1997, Paladino et al. 2014): processivity factor; transcriptional activator for several EBV promoters; inhibits the host DNA-damage response to double-strand breaks; promotes G1/S arrest through p53 induction. UniProt DOMAIN: N-terminus important for dimerization, DNA binding, and processivity (Murayama 2009); C-terminus mediates transcriptional activation (Zhang et al. 1999).

## Homolog call

Core-gene / positional orthologs of the DNA polymerase processivity subunit, not a BLAST dump. Sequence identity across subfamilies is low; the pairing is the conserved replication-fork job plus the shared processivity fold.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BMRF1 | P03191 | B95-8 | 404 |
| KSHV | ORF59 (PF-8) | F5HID2 | GK18 | 396 |
| HSV-1 | UL42 | P10226 | 17 | 488 |

Sources for the pairing:

- ICTV Orthoherpesviridae report, Table 2: DNA polymerase processivity subunit is UL42 (HSV-1), UL44 (HCMV), ORF59 (KSHV). The chapter names KSHV ORF59 rather than EBV BMRF1. https://ictv.global/report/chapter/orthoherpesviridae/orthoherpesviridae. Profile citation: Gatherer et al. 2021, DOI 10.1099/jgv.0.001673.
- Zmasek et al. 2019 DAIO table splits processivity subunits by domain architecture: UL42 is Herpes_UL42–Herpes_UL42 (subunit_A); BMRF1 and ORF59 are Herpes_DNAp_acc (subunit_G). DOI 10.1016/j.virol.2019.01.005. This is a domain-architecture ortholog call, not a claim that UL42 and BMRF1 share high sequence identity.
- ViralZone Lymphocryptovirus lists BMRF1 / EA-D and PDB 2Z0L. https://viralzone.expasy.org/185
- Chan & Chandran 2000 state that KSHV PF-8 is homologous to HSV-1 UL42 and EBV BMRF1.
- Murayama et al. 2009: BMRF1 fold is similar to UL42, HCMV UL44, and PCNA, with sequence identities as low as 8–9% on the structural superposition.
- Baltz et al. 2009: after structural alignment, PF-8 sequence identity to UL42 is 11%.

Catalog currently records the homolog edge as “UniProt processivity factor; ViralZone replication fork.” That is weaker than the core-gene and DAIO sources above.

This trio, MAFFT L-INS-i already on disk (`pipeline/work/BMRF1/msa.afa`), ungapped columns; similarity = BLOSUM62 > 0:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| BMRF1 vs ORF59 | 31.4% | 52.4% | 376 |
| BMRF1 vs UL42 | 14.3% | 28.0% | 321 |
| ORF59 vs UL42 | 26.7% | 41.6% | 329 |

Murayama 2009 reported 27% identity between BMRF1 and PF-8 on aligned residues. The MSA number above is consistent with that limited identity.

Do not overlay HCMV UL44 on this trio. UL44 is the betaherpesvirus processivity subunit.

## Published domain / core cut

Murayama et al. 2009 (PDB 2Z0L) is the crystal domain cut. Construct: BMRF1 lacking the C-terminal 90 residues (1–314). RCSB 2Z0L maps UniProt P03191 chains A/B/C/D/E/F/G/H = 1–314. REMARK 465 of 2Z0L lists residues 300–314 as missing from the model.

Figure / Results:

- N-terminal subdomain: residues 1–148
- C-terminal subdomain: residues 159–299
- 16-residue insertion in the C-terminal subdomain: 213–228, between βD2 and βE2; Phe222 contacts the core
- Head-to-head dimer contact around Cys95; tail-to-tail crystal contact around Cys206
- UniProt P03191 records interchain disulfides at Cys95 and Cys206 from 2Z0L

Kiehl & Dorsky 1995 deletion map, earlier than the crystal:

- Two noncontiguous dsDNA-binding regions: deletions between 44–194 and 238–303 abolished dsDNA-cellulose binding
- Residues 194–236 (abstract also says 194–238) dispensable for dsDNA binding but required for stimulation of BALF5 elongation
- Carboxy-terminal residues 304–404 dispensable for in vitro DNA binding and polymerase accessory activity
- Abstract also states that the region 194–217 may interact with BALF5. The two Kiehl windows (194–217 vs 194–236) are both recorded; they are not silently merged.

Zhang et al. 1999: residues 378–404 are required for transactivation and nuclear localization, and are not required for DNA binding or processivity. Site-directed mutagenesis separated the transactivator and nuclear-localization motifs. This pass read the published abstract, not the full mutational table, so the exact NLS peptide is not named here.

UniProt P03191: region 1–300 homodimerization, DNA binding, and processivity (Murayama 2009); region 301–404 transcriptional activation (Zhang 1999); disordered 302–404 (MobiDB-lite).

**Recommended overlay core for this trio:** EBV BMRF1 **1–299** (Murayama N- and C-terminal subdomains). Leave out the C-terminal tail 300–404. The current pipeline core on EBV BMRF1 **120–298** is a pLDDT island (`coreSource: plddt_island` in `pipeline/work/BMRF1/fit.json`), not this published cut. Current HSV fit has n = 0 and an empty HSV PDB path in `BMRF1.json`.

## Sections (EBV BMRF1 numbering)

Confidence: `literature` when a paper or structure names the cut or the residues; `uniprot` for UniProt-only features; `predicted` for MobiDB-lite disorder.

| id | range | title | confidence |
| --- | --- | --- | --- |
| ntd | 1–148 | N-terminal subdomain | literature |
| dna-n | 44–148 | N-terminal part of the bipartite DNA-binding region | literature |
| k19 | 19 | Lys19, DNA-binding and processivity mutant | literature |
| k29 | 29 | Lys29, DNA-binding and processivity mutant | literature |
| r87 | 87 | Arg87, processivity mutant near the dimer interface | literature |
| dimer | 93–100 | Head-to-head dimer interface around Cys95 | literature |
| k99 | 99 | Lys99, DNA-binding mutant | literature |
| h141 | 141 | His141, processivity mutant at the dimer interface | literature |
| connector | 149–158 | Link between the two subdomains | literature |
| ctd | 159–193 | Start of the C-terminal subdomain | literature |
| stim | 194–236 | Central stretch required for BALF5 stimulation | literature |
| insert | 213–228 | C-subdomain insertion loop, Phe222 | literature |
| dna-c | 237–303 | C-terminal DNA-binding region | literature |
| r256 | 256 | Arg256, DNA-binding mutant | literature |
| fold-end | 300–314 | Crystal construct tail missing from the 2Z0L model | literature |
| ctail | 315–336 | Start of the disordered C-terminal tail | predicted |
| phospho | 337–355 | BGLF4 phosphorylation cluster | literature |
| approach | 356–377 | Tail between phosphorylation and the 378–404 block | predicted |
| nls-ta | 378–404 | Transactivation and nuclear-localization block | literature |
| nurd | 387–393 | RBBP4-binding motif RQKQxxP | literature |

## Function and homologNote drafts

### ntd (1–148) and dna-n (44–148)

Function: Murayama et al. 2009: N-terminal subdomain 1–148; 18 β-strands and 4 α-helices in the monomer. Kiehl & Dorsky 1995: deletions between residues 44 and 194 abolished dsDNA-cellulose binding. Tsurumi 1993: purified BMRF1 binds dsDNA more tightly than ssDNA, without ATP hydrolysis.

HomologNote: Baltz et al. 2009 N-terminal domain of PF-8 is the structural counterpart; ordered residues in 3HSL start at 4. HSV-1 UL42 N-terminal domain in Zuccola et al. 2000 is 29–160. Those are structure papers on the homologs, not EBV residue maps. MSA pairing of EBV 1–148 onto KSHV is 1–149 (26.6% id) and onto HSV-1 is 1–273 (9.5% id). Do not paste EBV Lys19/Lys29 onto UL42.

### k19 (19), k29 (29), r87 (87), k99 (99)

Function: Murayama et al. 2009 mutated K19E, K29E, R87E, and K99E. Apparent Kd for a 3.9-kbp dsDNA rose from ~8 nM (WTΔC) to 80–200 nM. K29E, R87E abolished stimulation of BALF5 processivity; K19E gave only short and medium products; K99E still stimulated processivity like WTΔC. Murayama listed the Lys-rich back face as Lys12, Lys19, Lys29, Arg87, Lys99, Lys170, Lys177, Arg180, Lys228, and Arg256.

HomologNote: No KSHV or HSV-1 paper read here mutated the MSA-paired residues. Baltz 2009 predicted PF-8 DNA contacts from a docking model; that model is KSHV, not EBV.

### dimer (93–100) and h141 (141)

Function: Murayama et al. 2009: C95E migrates as a monomer on blue-native PAGE and loses DNA binding (apparent Kd 500–600 nM) but still stimulates BALF5 processivity. C206E remains a dimer and binds DNA. H141F still dimerizes and binds DNA (apparent Kd 8–9 nM). In the processivity gel, H141F gave medium and short products and few completed products; the Discussion says the mutation abolished polymerase processivity. Hydrophilic residues at the BMRF1 dimer interface: Arg93, Glu100, Tyr132, Ser139. Murayama wrote that the corresponding PF-8 residues are Ser90, Glu97, Tyr132, and Thr139. That is an EBV paper comparing sequences, not a KSHV mutant.

HomologNote: Chen, Lin & Ricciardi 2004: PF-8 is a dimer; residues 1–21 and 277–304 are required for dimerization. That is a KSHV deletion result. HSV-1 UL42 is a monomer (Zuccola 2000; Randell & Coen 2004, cited by Chen 2005). Do not describe UL42 as a BMRF1-style dimer.

### connector (149–158)

Function: Murayama et al. 2009 placed the two subdomains at 1–148 and 159–299. Residues 149–158 are the stretch between those published subdomain bounds. No published point mutant in 149–158 was read in this pass.

HomologNote: Baltz et al. 2009 connector loop of PF-8 is 146–163. Zuccola et al. 2000 connector loop of UL42 is 160–175. Those bounds stay on the homolog pages.

### ctd (159–193), stim (194–236), insert (213–228)

Function: Murayama et al. 2009: C-terminal subdomain 159–299; insertion 213–228 with Phe222. Kiehl & Dorsky 1995: residues 194–236 are dispensable for dsDNA binding and required for BALF5 elongation; the abstract names 194–217 as the candidate BALF5-interaction stretch. Murayama proposed that BALF5 contacts BMRF1 near the dimer interface (R87, H141), which is a different surface from the Kiehl central stretch. Both papers are recorded. This pass did not find a later EBV paper that mapped the BALF5 contact to one of those two windows.

HomologNote: Murayama et al. 2009 wrote that BALF5 lacks the C-terminal UL42/UL44-binding peptide of HSV-1 UL30 and HCMV UL54, and that BMRF1 therefore uses a different polymerase contact. That is an EBV statement about BALF5, not a KSHV result. Baltz et al. 2009 wrote that KSHV Pol-8 appears to lack a long flexible C-terminal tail comparable to other herpesvirus polymerases. That is a KSHV statement. HSV-1 UL42 binds the UL30 C-terminal peptide (Zuccola 2000). Do not draw an EBV “UL30 peptide groove” on BMRF1.

### dna-c (237–303) and r256 (256)

Function: Kiehl & Dorsky 1995: deletions in 238–303 abolished dsDNA binding; ΔC303 retained binding. Murayama et al. 2009: R256E lost DNA binding and processivity. Salamun et al. 2019: R256E (DB mutant) lost DNA binding, retained NuRD binding, and failed to transactivate the BDLF3 and BLLF1 promoters. UniProt records R256E from Salamun 2019.

HomologNote: Chan & Chandran 2000: PF-8 residues 279–301 are required for dsDNA binding. That is KSHV numbering. Do not paste EBV Arg256 onto PF-8 or UL42.

### fold-end (300–314), ctail (315–336), approach (356–377)

Function: Murayama et al. 2009: construct 1–314 retained DNA binding, processivity, and BALF5 interaction. RCSB 2Z0L REMARK 465 lists residues 300–314 as missing from the model. Kiehl & Dorsky 1995: 304–404 dispensable for in vitro accessory activity. UniProt marks 302–404 disordered (MobiDB-lite). No published point mutant in 315–336 or 356–377 was read, except the phosphorylation sites below.

HomologNote: Chan & Chandran 2000: PF-8 C-terminal 95 residues (302–396) dispensable for processivity, dsDNA binding, and Pol-8 binding. Chen et al. 2005: PF-8 NLS is 369–377. Those are KSHV results. HSV-1 UL42 C-terminal NLS is Alvisi et al. 2008, peptide 391–413 on strain 17; UniProt P10226 records the motif as 394–413.

### phospho (337–355)

Function: Yang et al. 2008: BGLF4 phosphorylates BMRF1 at Ser337, Thr344, Ser349, and Thr355. Ser314 and Ser333 substitutions had no effect. A phosphorylation-mimic mutant kept nuclear localization and DNA binding and showed stronger synergistic activation of the BHLF1 promoter with Zta. UniProt records the four sites and the Ser314/Ser333 mutagenesis from this paper. B95-8 sequence at 337, 344, 349, 355 is S, T, S, T.

HomologNote: Chan & Chandran 2000 showed that PF-8 is phosphorylated in vitro and in BCBL-1 cells, without mapping sites. Do not paste EBV Ser337 onto PF-8.

### nls-ta (378–404) and nurd (387–393)

Function: Zhang et al. 1999 abstract: residues 378–404 are required for BHLF1 transactivation and nuclear localization, and are not required for DNA binding or processivity; mutagenesis separated the two motifs. The full mutational table was not re-read, so this pass does not name a BMRF1 NLS peptide. Salamun et al. 2019: CTD 301–404 binds NuRD; motif 387-RQKQxxP-393; R387A/K389A and a proline mutant lose NuRD binding and BDLF3/BLLF1 transactivation. UniProt records mutagenesis of 387–389 RQK and of Pro393. Salamun et al. 2019 text and methods call the proline mutant P394A. B95-8 sequence is 393 P and 394 K. The numbering conflict is recorded; this pass does not resolve it.

HomologNote: Chen et al. 2005 mapped a KSHV PF-8 NLS at 369–377. Alvisi et al. 2008 mapped an HSV-1 UL42 bipartite NLS ending at residue 413 (peptide 391–413). Neither peptide is an EBV result. MSA pairing of EBV 378–404 onto KSHV is 373–396 (50.0% id) and onto HSV-1 is 465–488 (13.0% id). The KSHV NLS sits inside that paired window; that is alignment, not a transferred function.

## Ligands (experimental PDB only)

Verified on RCSB. Do not seat chloride or selenomethionine as BMRF1 ligands.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 2Z0L | X-ray 2.90 Å | none of DNA or BALF5 | Apo BMRF1 1–314. Chloride ions and MSE. Strain B95-8. Murayama et al. 2009. PDB DOI 10.2210/pdb2Z0L/pdb. |

RCSB UniProt search for P03191 returned only 2Z0L. No EBV BALF5–BMRF1 holoenzyme structure was found. No DNA-bound BMRF1 crystal was found.

## Honest gaps

- Zhang et al. 1999 full text was not retrieved (publisher page returned the abstract only). The 378–404 cut is from that abstract. The separated NLS peptide was not named.
- Salamun et al. 2019 calls the proline mutant P394A; UniProt and the B95-8 sequence place proline at 393. Both numbers are recorded.
- Kiehl & Dorsky 1995 abstract and results use slightly different central-region bounds (194–217, 194–236, 194–238). All three phrases appear in the paper extract.
- Chen, Lin & Ricciardi 2004 full text was not re-read; dimerization bounds 1–21 and 277–304 are from the Crossref/PubMed abstract and from Chen, Ciustea & Ricciardi 2005, which cites the 2004 paper.
- Current pipeline core 120–298 and HSV fit n = 0 are annotation/pipeline gaps, not literature cuts.
- InterPro IPR007013 / Pfam PF04929 are on UniProt P03191; residue ranges were not retrieved. Domain cuts above are from papers, not from Pfam.
- Makhov et al. 2004 reported six-subunit rings by negative-stain EM. Murayama 2009 found dimers in solution and a tetrameric ring in the crystal. The physiological oligomer on DNA remains unsettled in the papers read here.
- Paladino et al. 2014 (G1/S arrest) was not re-read beyond the UniProt citation.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PubMed 6087149. UniProt sequence citation.
2. Tsurumi 1993. Purification and characterization of the DNA-binding activity of the Epstein-Barr virus DNA polymerase accessory protein BMRF1 gene products. J Virol 67:1681–1687. DOI 10.1128/jvi.67.3.1681-1687.1993. PubMed 8382315.
3. Tsurumi, Daikoku, Kurachi & Nishiyama 1993. Functional interaction between Epstein-Barr virus DNA polymerase catalytic subunit and its accessory subunit in vitro. J Virol 67:7648–7653. DOI 10.1128/jvi.67.12.7648-7653.1993. PubMed 8230484.
4. Tsurumi, Daikoku & Nishiyama 1994. Further characterization of the interaction between the Epstein-Barr virus DNA polymerase catalytic subunit and its accessory subunit. J Virol 68:3354–3363. DOI 10.1128/JVI.68.5.3354-3363.1994. PubMed 8151794.
5. Kiehl & Dorsky 1995. Bipartite DNA-binding region of the Epstein-Barr virus BMRF1 product essential for DNA polymerase accessory function. J Virol 69:1669–1677. DOI 10.1128/jvi.69.3.1669-1677.1995. PubMed 7853503.
6. Zhang et al. 1996. Functional and physical interactions between the Epstein-Barr virus (EBV) proteins BZLF1 and BMRF1. J Virol 70:5131–5142. DOI 10.1128/jvi.70.8.5131-5142.1996. PubMed 8764021. UniProt citation; full text not re-read.
7. Zhang et al. 1997. The Epstein-Barr virus (EBV) DNA polymerase accessory protein, BMRF1, activates the essential downstream component of the EBV oriLyt. Virology 230:22–34. DOI 10.1006/viro.1997.8470. PubMed 9126259. UniProt citation; full text not re-read.
8. Zeng et al. 1997. A major DNA binding protein encoded by BALF2 open reading frame of Epstein-Barr virus (EBV) forms a complex with other EBV DNA-binding proteins. Virology 239:285–295. DOI 10.1006/viro.1997.8891. PubMed 9434720. UniProt citation; full text not re-read.
9. Zhang, Holley-Guthrie, Dorsky & Kenney 1999. Identification of transactivator and nuclear localization domains in the Epstein-Barr virus DNA polymerase accessory protein, BMRF1. J Gen Virol 80:69–74. DOI 10.1099/0022-1317-80-1-69. PubMed 9934686. Abstract read; full text not retrieved.
10. Makhov et al. 2004. The Epstein-Barr virus polymerase accessory factor BMRF1 adopts a ring-shaped structure as visualized by electron microscopy. J Biol Chem 279:40358–40361. DOI 10.1074/jbc.M408733200. PubMed 15286084.
11. Daikoku et al. 2005. Architecture of replication compartments formed during Epstein-Barr virus lytic replication. J Virol 79:3409–3418. DOI 10.1128/JVI.79.6.3409-3418.2005. PubMed 15731235. UniProt citation.
12. Neuhierl & Delecluse 2006. The Epstein-Barr virus BMRF1 gene is essential for lytic virus replication. J Virol 80:5078–5081. DOI 10.1128/JVI.80.10.5078-5081.2006. PubMed 16641300.
13. Yang et al. 2008. Effect of phosphorylation on the transactivation activity of Epstein-Barr virus BMRF1, a major target of the viral BGLF4 kinase. J Gen Virol 89:884–895. DOI 10.1099/vir.0.83546-0. PubMed 18343828.
14. Murayama et al. 2009. Crystal structure of Epstein-Barr virus DNA polymerase processivity factor BMRF1. J Biol Chem 284:35896–35905. DOI 10.1074/jbc.M109.051581. PubMed 19801550. PDB 2Z0L.
15. Paladino et al. 2014. Identification of herpesvirus proteins that contribute to G1/S arrest. J Virol 88:4480–4492. DOI 10.1128/JVI.00059-14. PubMed 24501404. UniProt citation; full text not re-read.
16. Salamun et al. 2019. The Epstein-Barr Virus BMRF1 Protein Activates Transcription and Inhibits the DNA Damage Response by Binding NuRD. J Virol 93:e01070-19. DOI 10.1128/JVI.01070-19. PubMed 31462557.
17. Zmasek, Knipe, Pellett & Scheuermann 2019. Classification of human Herpesviridae proteins using Domain-architecture Aware Inference of Orthologs (DAIO). Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005.
18. Gatherer et al. 2021. ICTV Virus Taxonomy Profile: Herpesviridae 2021. J Gen Virol 102:001673. DOI 10.1099/jgv.0.001673. Core-gene count; processivity row read from the ICTV Orthoherpesviridae chapter.
19. Chan & Chandran 2000. Characterization of human herpesvirus 8 ORF59 protein (PF-8). J Virol 74:10920–10929. DOI 10.1128/jvi.74.23.10920-10929.2000. Homolog statement only on this page.
20. Baltz et al. 2009. The crystal structure of PF-8. J Virol 83:12215–12228. DOI 10.1128/JVI.01158-09. PubMed 19759157. Homolog structure comparison only on this page.

PDB DOI: 10.2210/pdb2Z0L/pdb.
