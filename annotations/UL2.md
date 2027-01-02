# HSV-1 UL2 — uracil-DNA glycosylase

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Function sentences below are drafts tied to those sources. HSV-1 biology is not copied onto EBV BKRF3 or KSHV ORF46 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is HSV-1-priority. Overlay PDBs were not edited. Papers that used HSV-1 strain F are labeled strain F. Catalog numbering is strain 17, UniProt P10186.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1 (HHV-1), strain 17 |
| Gene | UL2 |
| UniProt | P10186 (UNG_HHV11), 334 aa, reviewed, sequence version 1 |
| Protein | Uracil-DNA glycosylase; UNG |
| Sequence source | UniProt P10186; strain 17 proteome UP000009294 |

UniProt FUNCTION cites Focher et al. 1993, Savva & Pearl 1995, Krusong et al. 2006, Cai et al. 2020, Kato et al. 2025, and Li et al. 2026, plus HAMAP. UniProt ACT_SITE 178 proton acceptor, HAMAP. UniProt MOD_RES 302 phosphoserine, Kato 2025. UniProt MUTAGEN 177–178 QD→LN and 302 S→A, Kato 2025. UniProt REGION 1–63 and 79–104 disordered. UniProt PDB maps start at residue 91, except 4L5N which starts at 96. UniProt P10186 has no AlphaFoldDB cross-reference.

## Homolog call

Same UNG core-gene set as BKRF3.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| HSV-1 | UL2 | P10186 | 17 | 334 |
| EBV | BKRF3 | P12888 | B95-8 | 255 |
| KSHV | ORF46 | F5HFA1 | GK18 | 255 |

Sources: ICTV Table 2 names UL2; Zmasek et al. 2019 DAIO lists UL2 / BKRF3 / ORF46, DOI 10.1016/j.virol.2019.01.005; ViralZone Simplexvirus lists UNG_HHV11 with PDB 1LAU, 1UDG, 1UDH, 1UDI, 2C53, 2C56, 4L5N, and 5AYS, https://viralzone.expasy.org/178; Mullaney et al. 1989 showed UL2 sequence similarity to E. coli UNG; Earl et al. 2018 reported 41% identity between KSHV UNG and HSV-1 UNG.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- HSV-1–EBV: 42.6% id / 56.2% sim, n=235
- HSV-1–KSHV: 40.4% id / 55.2% sim, n=230

## Published domain / core cut

Savva et al. 1995 crystals use the catalytic fragment starting at residue 91. RCSB maps 1UDG, 1UDH, 1LAU, and 1UDI to UniProt P10186 residues 91–334. 1LAU also contains a DNA trinucleotide. 1UDH contains uracil. 1UDI contains PBS-2 Ugi.

Later crystals:

- Krusong et al. 2006: inactive D88N/H210N in their fragment numbering; PubMed abstract says the structure of HSV-1 D88N/H210N UNG in complex with uracil. RCSB 2C53 starts at UniProt 91 and the deposited sequence has Asn at the positions that are Asp178 and His300 in P10186. Fragment D88 is UniProt 178; fragment H210 is UniProt 300.
- Cole et al. 2013: complex with Bacillus phage PZA protein p56, PDB 4L5N, UniProt 96–334.
- Wang, Ho et al. 2016: SAUGI complex, PDB 5AYS, UniProt 91–334.

Kato et al. 2025, strain F: S302 phosphorylation is required for activity; Q177L/D178N loses UNG activity. Strain 17 P10186 has Gln177, Asp178, His300, and Ser302.

UniProt disordered 1–63 and 79–104. UniProt P10186 still has no AlphaFoldDB cross-reference. This repo’s BKRF3 trio JSON now carries the strain-17 UL2 ColabFold overlay, fitted on EBV literature core 26–255 at 199 Cα / 1.16 Å.

Recommended overlay core if HSV-1 is priority: UL2 **91–334**, the Savva crystal fragment. Omit the disordered N-terminal extension from the Kabsch fit. Current pipeline core is EBV 26–255.

## Ligands (experimental PDB only)

Verified on RCSB. Do not seat sulfate, glycerol, or acetate. PDB 1UDH and 1UDI are UL2 structures. They are not HSV-1 dUTPase structures.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1UDG | X-ray 1.75 Å | none biological | Free enzyme; sulfate present. Savva et al. 1995. PDB DOI 10.2210/pdb1UDG/pdb. |
| 1UDH | X-ray 1.75 Å | uracil (CCD URA) | Savva et al. 1995. PDB DOI 10.2210/pdb1UDH/pdb. |
| 1LAU | X-ray 1.80 Å | DNA trinucleotide 5′-TTT-3′ | Savva et al. 1995 abstract: complex with a trideoxynucleotide. PDB DOI 10.2210/pdb1LAU/pdb. |
| 1UDI | X-ray 2.70 Å | PBS-2 Ugi | Savva & Pearl 1995. PDB DOI 10.2210/pdb1UDI/pdb. |
| 2C53 | X-ray 1.80 Å | 2′-deoxyuridine (CCD DUR) | D178N/H300N on strain 17 numbering. Glycerol also present. Krusong et al. 2006. PDB DOI 10.2210/pdb2C53/pdb. |
| 2C56 | X-ray 2.10 Å | none | Same mutant series, no ligand in the RCSB nonpolymer list. Krusong et al. 2006. PDB DOI 10.2210/pdb2C56/pdb. |
| 4L5N | X-ray 2.16 Å | phage PZA p56 | Acetate present. Cole et al. 2013. PDB DOI 10.2210/pdb4L5N/pdb. |
| 5AYS | X-ray 2.09 Å | SAUGI | Wang, Ho et al. 2016. PDB DOI 10.2210/pdb5AYS/pdb. |

RCSB UniProt search for P10186 returned those eight entries. No HSV-1 UL2–dsDNA duplex crystal was in that hit list. 1LAU is a trinucleotide, not a duplex.

## Sections (HSV-1 strain 17 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–90 | N-terminal extension absent from Savva crystals | literature |
| ndis | 1–63 | UniProt disordered N-terminus | uniprot |
| core | 91–176 | Crystal fragment before the catalytic pair | literature |
| cat | 177–178 | Catalytic Gln177–Asp178 | literature |
| body | 179–299 | Body between catalysis and the leucine loop | predicted |
| leu | 300–310 | Leucine-loop HPSPL and Ser302 | literature |
| s302 | 302 | Phosphoserine Ser302 | literature |
| ctail | 311–334 | C-terminus after the leucine loop | predicted |

### nterm (1–90) and ndis (1–63)

function: Savva crystals begin at residue 91. UniProt marks 1–63 and 79–104 disordered. Bogani et al. 2010: UL2 co-purifies with HSV-1 DNA polymerase and binds UL30; UL42 was not co-precipitated unless UL30 was present. That paper does not assign the UL30 contact to an N-terminal peptide. No published strain-17 point mutant in 1–90 was read, except that Kato et al. 2025 also made strain F S53A as a control allele.

homologNote: MSA pairs HSV 1–90 with a short EBV N-terminal piece; EBV 1–24 pairs with HSV 1–115. Gammaherpesvirus UNGs lack this long HSV N-terminal extension. Do not paste UL2 N-terminal disorder onto BKRF3 or ORF46.

### core (91–176) and cat (177–178)

function: Savva et al. 1995: the 1.75 Å structure defines uracil recognition; complexes with uracil and with a trideoxynucleotide are reported in the Nature abstract. Focher et al. 1993 isolated HSV-1 UNG and measured inhibition by uracil derivatives. Krusong et al. 2006 compared HSV-1 and human UNG kinetics and solved the inactive D178N/H300N enzyme with deoxyuridine. Kato et al. 2025: Q177L/D178N loses UNG activity. UniProt ACT_SITE 178 matches Asp178.

homologNote: MSA pairs HSV 177–178 with EBV 90–91 and KSHV 87–88. Those homolog mutants stay on the EBV and KSHV pages.

### body (179–299)

function: No published strain-17 point mutant in 179–299 was read. Bogani et al. 2010 place UL2 with UL30 at nuclear prereplicative sites; they do not give a residue window for that contact.

homologNote: Su et al. 2014 mapped EBV BMRF1 binding to BKRF3 81–166 and BALF5/Rta binding to 164–255. Those are EBV deletions.

### leu (300–310) and s302 (302)

function: Strain 17 sequence 300–304 is HPSPL. Krusong et al. 2006 mutated the leucine-loop histidine, fragment H210, which is strain 17 H300. Kato et al. 2025: Ser302 phosphorylation is required for UNG activity; S302A virus is impaired in mouse CNS replication; CDK5 and UL13 phosphorylate Ser302 in vitro. Ser302 is not the doorstop leucine. Doorstop numbering on strain 17 is Leu304 by sequence; this pass did not find an HSV-1 paper that mutated Leu304.

homologNote: EBV H213 and KSHV H210 / Earl H213 are gammaherpesvirus leucine-loop histidines. Earl et al. 2018 duplex flipping was measured on KSHV UNG. Do not write that flip as an HSV-1 UL2 result. Gammaherpesvirus UNGs carry a leucine-loop insertion that Savva-era HSV-1 structures do not.

### ctail (311–334)

function: Savva crystals include the C-terminus through 334. No published strain-17 point mutant of 311–334 was read.

homologNote: MSA pairs HSV 311–334 with the short EBV and KSHV C-termini only in part. HSV 1–90 has no EBV counterpart of equal length.

## Whole-protein HSV-1 function

Mullaney et al. 1989: UL2 insertion mutant in1601 grows like wild type in tissue culture and lacks viral UNG activity. Pyles & Thompson 1994: strain 17 syn+ Ung− mutants are dispensable in culture, about 10-fold less neurovirulent after intracranial inoculation, at least 100,000-fold less neuroinvasive after peripheral inoculation, and reactivate poorly in vivo. Caradonna & Cheng 1981: HSV-1 infection raises uracil-DNA glycosylase activity about 6-fold. Bogani et al. 2010: UL2 associates with UL30. Cai et al. 2020: UL2 binds RELA and reduces TNF-induced NF-κB / IL-8. Kato et al. 2025, strain F: UL2 counters mouse APOBEC1 editing and supports encephalitis. Li et al. 2026: UL2 binds IRF3 and reduces IFN-β after Sendai virus stimulation. UniProt records nuclear localization from Focher 1993 and Cai 2020, and nuclear plus cytoplasmic localization from Li 2026.

## Honest gaps

- Savva et al. 1995 full residue contact lists were not re-extracted from the Nature paper; crystal bounds and ligands are from the abstract and RCSB.
- Kato et al. 2025 used HSV-1 strain F. Catalytic and Ser302 residues match strain 17 at 177, 178, and 302; other strain-F differences were not surveyed here.
- Krusong fragment numbering is converted to strain 17 by the RCSB UniProt alignment and the deposited sequence.
- No HSV-1 UL2 duplex DNA crystal in the UniProt/RCSB hit list.
- UniProt P10186 still has no AlphaFoldDB cross-reference. The pipeline HSV overlay is the strain-17 ColabFold model.
- Li et al. 2026 and Kato et al. 2025 full texts were read as abstract plus, for Kato, figure legends from the publisher page.

## Citations (DOI or PubMed verified)

1. McGeoch et al. 1988. J Gen Virol 69:1531–1574. DOI 10.1099/0022-1317-69-7-1531. UniProt sequence citation.
2. Caradonna & Cheng 1981. J Biol Chem 256:9834–9837. DOI 10.1016/S0021-9258(19)68704-1. PubMed 6115860.
3. Mullaney, Moss & McGeoch 1989. J Gen Virol 70:449–454. DOI 10.1099/0022-1317-70-2-449.
4. Focher, Verri, Spadari, Manservigi, Gambino & Wright 1993. Biochem J 292:883–889. DOI 10.1042/bj2920883. PubMed 8391260.
5. Pyles & Thompson 1994. J Virol 68:4963–4972. DOI 10.1128/jvi.68.8.4963-4972.1994. PubMed 8035495.
6. Savva, McAuley-Hecht, Brown & Pearl 1995. Nature 373:487–493. DOI 10.1038/373487a0. PubMed 7845459. PDB 1UDG, 1UDH, 1LAU.
7. Savva & Pearl 1995. Nat Struct Biol 2:752–757. DOI 10.1038/nsb0995-752. PubMed 7552746. PDB 1UDI.
8. Krusong, Carpenter, Bellamy, Savva & Baldwin 2006. J Biol Chem 281:4983–4992. DOI 10.1074/jbc.M509137200. PubMed 16306042. PDB 2C53, 2C56.
9. Bogani et al. 2010. J Biol Chem 285:27664–27672. DOI 10.1074/jbc.M110.131235. PubMed 20601642.
10. Cole, Ofer et al. 2013. Nucleic Acids Res 41:8760–8775. DOI 10.1093/nar/gkt633. PubMed 23892286. PDB 4L5N.
11. Wang, Ho et al. 2016. Nucleic Acids Res 44:4440–4449. DOI 10.1093/nar/gkw185. PubMed 26980279. PDB 5AYS.
12. Cai et al. 2020. Front Immunol 11:549. DOI 10.3389/fimmu.2020.00549. PubMed 32477319.
13. Kato et al. 2025. Nat Microbiol. DOI 10.1038/s41564-025-02026-3. PubMed 40461648. Strain F.
14. Li et al. 2026. Int J Med Microbiol 323:151720. DOI 10.1016/j.ijmm.2026.151720. PubMed 42285021.
15. Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
16. Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
17. Earl et al. 2018. DOI 10.1093/nar/gky217. Homolog identity comparison only on this page.

PDB DOIs: 10.2210/pdb1UDG/pdb; 10.2210/pdb1UDH/pdb; 10.2210/pdb1LAU/pdb; 10.2210/pdb1UDI/pdb; 10.2210/pdb2C53/pdb; 10.2210/pdb2C56/pdb; 10.2210/pdb4L5N/pdb; 10.2210/pdb5AYS/pdb.
