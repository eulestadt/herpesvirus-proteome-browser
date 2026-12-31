# EBV BKRF3 — uracil-DNA glycosylase

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Function sentences below are drafts tied to those sources. EBV biology is not copied onto KSHV ORF46 or HSV-1 UL2 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BKRF3 |
| UniProt | P12888 (UNG_EBVB9), 255 aa, reviewed, sequence version 1 |
| Protein | Uracil-DNA glycosylase; UNG |
| Sequence source | UniProt P12888; B95-8 proteome UP000153037 |

UniProt FUNCTION is HAMAP-only: excises uracil from DNA. UniProt ACT_SITE 91 proton acceptor, HAMAP. Experimental EBV papers used below are Lu et al. 2007, Géoui et al. 2007, Su et al. 2014, and Liao et al. 2020. UniProt PDB cross-references: 2J8X chains A/C = 25–255; 6LYJ chains A/B = 1–255. RCSB 2J8X DBREF maps Q777D9, a secondary accession of P12888.

## Homolog call

Core-gene orthologs of the herpesvirus uracil-DNA glycosylase.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BKRF3 | P12888 | B95-8 | 255 |
| KSHV | ORF46 | F5HFA1 | GK18 | 255 |
| HSV-1 | UL2 | P10186 | 17 | 334 |

Sources for the pairing:

- ICTV Orthoherpesviridae report, Table 2: UL2 (HSV-1), UL114 (HCMV), ORF46 (KSHV), protein name “Uracil-DNA glycosylase.” https://ictv.global/report/chapter/orthoherpesviridae/orthoherpesviridae. The table names KSHV ORF46 rather than EBV BKRF3.
- Zmasek et al. 2019 DAIO: uracil-DNA glycosylase_ABG lists UL2, BKRF3, and ORF46; the gene tree follows the species tree. DOI 10.1016/j.virol.2019.01.005.
- ViralZone lists UNG_EBVB9 with PDB 2J8X and 6LYJ, and UNG_HHV11 with the HSV-1 UNG structures. https://viralzone.expasy.org/176
- Earl et al. 2018: KSHV UNG and EBV UNG share 57% identity on the conserved catalytic domain; HSV-1 identity is 41%. DOI 10.1093/nar/gky217.
- Lu et al. 2007 cite Mullaney et al. 1989 for HSV-1 UL2 as the related viral UNG.

Catalog currently records the homolog edge as “UniProt recommended name identity: uracil-dna glycosylase.”

This trio, MAFFT L-INS-i already on disk (`pipeline/work/BKRF3/msa.afa`), ungapped columns; similarity = BLOSUM62 > 0:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| BKRF3 vs ORF46 | 55.2% | 68.8% | 250 |
| BKRF3 vs UL2 | 42.6% | 56.2% | 235 |
| ORF46 vs UL2 | 40.4% | 55.2% | 230 |

Earl 2018 reported 57% identity between KSHV and EBV UNG on the catalytic domain. The full-chain MSA number above is in the same range.

Do not overlay HCMV UL114 on this trio.

## Published domain / core cut

Géoui et al. 2007 is the first EBV UNG crystal. Construct: residues 25–255, in complex with PBS-2 Ugi. PDB 2J8X. The paper reports a seven-residue insertion in the leucine loop and Ki 8 nM for Ugi. It does not publish a DNA-bound EBV structure; the DNA complex in that paper is a model.

Liao et al. 2020 crystallized full-length EBV UNG with SAUGI, PDB 6LYJ, UniProt 1–255.

Su et al. 2014 deletion and point mutants:

- Residues 164–255 required for Rta and BALF5 pulldown
- Residues 81–166 required for BMRF1 pulldown
- Catalytic mutant Q90L/D91N restored viral DNA replication in BKRF3-knockout cells
- Leucine-loop mutant H213L only partly rescued replication and weakened BALF5/Rta association
- Sequence 81–255 contains the catalytic and DNA-binding regions used in those pulldowns

Lu et al. 2007: His-BKRF3 excises uracil from ssDNA more efficiently than from dsDNA and is inhibited by Ugi; BKRF3 is an early protein whose expression is driven mainly by Rta.

UniProt P12888 has no disordered-region call. AlphaFold of P12888: pLDDT < 50 at 15–25; longest pLDDT ≥ 70 island 27–255.

**Recommended overlay core for this trio:** EBV BKRF3 **25–255**, the Géoui crystal construct. The current pipeline core **27–255** is a pLDDT island (`coreSource: plddt_island` in `pipeline/work/BKRF3/fit.json`), two residues shorter than the crystal start. Current HSV fit has n = 0 and an empty HSV PDB path in `BKRF3.json`. UniProt P10186 has no AlphaFoldDB cross-reference.

## Sections (EBV numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–24 | N-terminus absent from the 2J8X construct | literature |
| ncore | 25–80 | Start of the crystal construct | literature |
| bmr1 | 81–166 | BMRF1-interaction window | literature |
| cat | 90–91 | Catalytic Gln90–Asp91 | literature |
| d91 | 91 | Proton acceptor Asp91 | uniprot |
| mid | 167–207 | Between the BMRF1 window and the leucine loop | predicted |
| rtabalf | 164–255 | Rta and BALF5 interaction window | literature |
| leu | 208–229 | Leucine loop, His213 and doorstop Leu217 | literature |
| h213 | 213 | Leucine-loop histidine H213 | literature |
| ctail | 230–255 | C-terminus after the leucine loop | literature |

Su 81–166, Su 164–255, and the leucine loop overlap. Isolate of a parent window should keep the nested catalytic and H213 sections visible.

### nterm (1–24) and ncore (25–80)

function: Géoui et al. 2007 crystallized 25–255. Residues 1–24 are absent from 2J8X. 6LYJ includes the full chain. Su et al. 2014: d(1–30) still pulled down BALF5, Rta, and BMRF1. AlphaFold pLDDT < 50 at 15–25. No published EBV point mutant in 1–24 was read.

homologNote: MSA pairs EBV 1–24 with KSHV 1–21 and HSV 1–115. HSV-1 UL2 UniProt marks 1–63 disordered; Savva crystals start at UL2 residue 91. Those are HSV-1 facts, not an EBV N-terminal map. Earl et al. 2018 crystallized KSHV UNG from residue 19.

### bmr1 (81–166), cat (90–91), and d91 (91)

function: Su et al. 2014: d(81–166) lost BMRF1 pulldown; Q90L/D91N lost glycosylase activity and still restored viral DNA replication in BKRF3STOP cells. Lu et al. 2007 measured UNG activity of wild-type His-BKRF3 and used a mutant that failed to complement an E. coli ung strain; this pass did not re-read the mutant residue numbers from Lu 2007. UniProt ACT_SITE 91 is HAMAP proton acceptor; B95-8 sequence is Gln90–Asp91. Earl et al. 2018 cited the Su catalytic mutant as “Q91L, D91N.” Su et al. 2014 methods and results use Q90L/D91N. Both wordings are recorded; the EBV mutant that was made is the Su allele.

homologNote: MSA pairs EBV Q90/D91 with KSHV Q87/D88 and HSV Q177/D178. Morgens et al. 2022 mutated KSHV Q87L/D88N. Kato et al. 2025 mutated HSV-1 Q177L/D178N. Those are homolog papers.

### mid (167–207) and rtabalf (164–255)

function: Su et al. 2014: d(164–255) lost BALF5 and Rta pulldown. Residues 167–207 have no separate published point mutant in the papers read here. Su et al. 2014 also state that aa 81–255 were crucial for association with viral replication proteins.

homologNote: MSA pairs EBV 164–255 with KSHV 161–252 and HSV 252–334. Morgens et al. 2022 found the KSHV DNA-binding region, not the catalytic residues, required for viral DNA replication. That is a KSHV result that cites Su 2014.

### leu (208–229) and h213 (213)

function: Su et al. 2014: H213L partly rescued replication and reduced BALF5/Rta interaction; BMRF1 binding and nuclear localization remained. B95-8 sequence 213–217 is HPSPL, and 217 is Leu. Géoui et al. 2007: the leucine loop carries a seven-residue insertion; catalytic constants stay similar to other UNGs; the longer loop is modeled on DNA. Earl et al. 2018: in 2J8X the EBV leucine loop is held away from the DNA-binding cleft by Ugi; EBV K229 contacts S221 and T222 in that complex. Earl’s EBV residue numbers match B95-8 at H213, L217, S221, T222, and K229.

homologNote: MSA pairs EBV H213 with KSHV H210 and HSV H300. Morgens et al. 2022 mutated KSHV H210L. Earl et al. 2018 numbered the KSHV conserved leucine-loop histidine as H213 on their construct; GK18 F5HFA1 has HPSPL at 210–214. Both KSHV numbers are kept on the ORF46 page. HSV-1 Kato 2025 phosphorylation is S302, which is not the doorstop leucine.

### ctail (230–255)

function: Géoui 2J8X and Liao 6LYJ both include the C-terminus through 255. Su 164–255 includes this tail in the BALF5/Rta window. No published EBV point mutant of 230–255 alone was read, other than the Earl discussion of K229 in the Ugi complex.

homologNote: MSA pairs EBV 230–255 with KSHV 227–252 and HSV 309–334. KSHV 253–255 have no EBV pair. HSV-1 UL2 ends at 334.

## Ligands (experimental PDB only)

Verified on RCSB. Do not seat urea from 2J8X. There is no EBV UNG–DNA crystal in the RCSB hits.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 2J8X | X-ray 2.30 Å | PBS-2 Ugi, UniProt P14739 | EBV UNG 25–255. Géoui et al. 2007. PDB DOI 10.2210/pdb2J8X/pdb. |
| 6LYJ | X-ray 2.10 Å | SAUGI, UniProt Q936H5 | Full-length EBV UNG. Liao et al. 2020. PDB DOI 10.2210/pdb6LYJ/pdb. |

RCSB UniProt search for P12888 returned only 2J8X and 6LYJ.

## Whole-protein EBV function

Lu et al. 2007: BKRF3 is an active UNG, prefers ssDNA, is Ugi-sensitive, and is expressed after lytic induction. Géoui et al. 2007: family 1 UNG fold; Ugi inhibition. Su et al. 2014: BKRF3 is required for EBV genome replication; catalytic activity is dispensable for that rescue, whereas H213L is not; BMRF1 coexpression helps nuclear targeting; Flag-BKRF3 alone is mostly cytoplasmic, and lytic BKRF3 colocalizes with BALF5. Earl et al. 2018 summarize the Su result and then measure KSHV duplex flipping, which is KSHV biology.

## Honest gaps

- Géoui et al. 2007 full text was not retrieved; the seven-residue insertion is from the abstract. Residue numbers for that insertion are taken from Earl et al. 2018, which discusses 2J8X, and from the B95-8 sequence at H213–K229.
- Lu et al. 2007 catalytic-mutant residue numbers were not re-read from the full methods.
- Earl et al. 2018 wrote the EBV catalytic mutant as Q91L/D91N; Su et al. 2014 used Q90L/D91N.
- No EBV UNG–DNA crystal.
- Pipeline core 27–255 and HSV fit n = 0 are annotation/pipeline gaps.
- 2J8X UniProt alignment on RCSB uses Q777D9 rather than P12888; the sequences are the same UniProt entry.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PubMed 6087149.
2. Lu et al. 2007. Characterization of the uracil-DNA glycosylase activity of Epstein-Barr virus BKRF3 and its role in lytic viral DNA replication. J Virol 81:1195–1208. DOI 10.1128/JVI.01518-06.
3. Géoui, Buisson, Tarbouriech & Burmeister 2007. New insights on the role of the gamma-herpesvirus uracil-DNA glycosylase leucine loop. J Mol Biol 366:117–131. DOI 10.1016/j.jmb.2006.11.007. PubMed 17157317. PDB 2J8X.
4. Su et al. 2014. Uracil DNA glycosylase BKRF3 contributes to Epstein-Barr virus DNA replication through physical interactions with proteins in viral DNA replication complex. J Virol 88:8883–8899. DOI 10.1128/JVI.00950-14.
5. Earl et al. 2018. A structurally conserved motif in gamma-herpesvirus uracil-DNA glycosylases elicits duplex nucleotide-flipping. Nucleic Acids Res 46:4286–4300. DOI 10.1093/nar/gky217. PubMed 29596604. EBV 2J8X comparison only on this page.
6. Liao et al. 2020. Structural insight into the differential interactions between the DNA mimic protein SAUGI and two gamma herpesvirus uracil-DNA glycosylases. Int J Biol Macromol 160:903–914. DOI 10.1016/j.ijbiomac.2020.05.267. PubMed 32502608. PDB 6LYJ.
7. Zmasek, Knipe, Pellett & Scheuermann 2019. DAIO classification. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005.
8. Gatherer et al. 2021. ICTV Virus Taxonomy Profile: Herpesviridae 2021. J Gen Virol 102:001673. DOI 10.1099/jgv.0.001673.
9. Mullaney, Moss & McGeoch 1989. Gene UL2 of herpes simplex virus type 1 encodes a uracil-DNA glycosylase. J Gen Virol 70:449–454. DOI 10.1099/0022-1317-70-2-449. Cited by Lu 2007; homolog statement only on this page.

PDB DOIs: 10.2210/pdb2J8X/pdb; 10.2210/pdb6LYJ/pdb.

Homolog-only papers used in homologNote lines are cited in ORF46.md and UL2.md.
