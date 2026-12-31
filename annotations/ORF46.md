# KSHV ORF46 — uracil-DNA glycosylase

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Function sentences below are drafts tied to those sources. KSHV biology is not copied onto EBV BKRF3 or HSV-1 UL2 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF46 |
| UniProt | F5HFA1 (UNG_HHV8P), 255 aa, reviewed, sequence version 1 |
| Protein | Uracil-DNA glycosylase; UNG |
| Sequence source | UniProt F5HFA1; GK18 proteome UP000000942 |

UniProt FUNCTION is HAMAP-only. UniProt ACT_SITE 88 proton acceptor, HAMAP. UniProt PDB: 5NN7 chain A = 21–255; 5NNH chain A = 19–255; 5NNU chains A/B/D/E = 19–255; 6LYV chains A/C/E/G/I/K/M/O = 1–255. Experimental KSHV papers used below are Earl et al. 2018, Liao et al. 2020, and Morgens et al. 2022. Earl et al. 2018 cloned UNG from KSHV BC3 DNA, construct residues 19–257 in their numbering. GK18 F5HFA1 is 255 aa. Residue numbers below are GK18 unless a paper’s own numbering is quoted.

## Homolog call

Same UNG core-gene set as BKRF3.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF46 | F5HFA1 | GK18 | 255 |
| EBV | BKRF3 | P12888 | B95-8 | 255 |
| HSV-1 | UL2 | P10186 | 17 | 334 |

Sources: ICTV Table 2 names ORF46; Zmasek et al. 2019 DAIO lists UL2 / BKRF3 / ORF46, DOI 10.1016/j.virol.2019.01.005; Earl et al. 2018 align KSHV UNG with EBV, HSV-1, HCMV, and human UNG; Morgens et al. 2022 cite the EBV BKRF3 replication result.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 55.2% id / 68.8% sim, n=250
- KSHV–HSV-1: 40.4% id / 55.2% sim, n=230

Earl et al. 2018: 57% identity to EBV UNG, 41% to HSV-1 UNG, on the conserved catalytic domain.

## Published domain / core cut

Earl et al. 2018 crystal cuts, BC3 construct:

- Apo 5NN7, 2.50 Å, UniProt map starts at 21
- Apo 5NNH, 2.20 Å, UniProt map starts at 19
- Product complex with dsDNA, 5NNU, 2.97 Å; DNA is an 11-mer with an abasic site after uracil cleavage
- Structural alignment used kUNG residues 28–251
- C2 apo form: no density for L217–S225 in their numbering
- P2₁ apo form: R223–S225 disordered in their numbering
- DNA complex: leucine loop ordered; L217 flips the substrate uracil; L220 flips the orphan adenine; R223 contacts the DNA backbone

Liao et al. 2020: full-length KSHV UNG with SAUGI, PDB 6LYV, UniProt 1–255.

Morgens et al. 2022 BAC16 mutants: catalytic Q87L/D88N still replicated viral DNA; DNA-binding H210L blocked viral DNA replication and virus production. ORF46 knockout alleles were depleted from replicating viral DNA.

UniProt F5HFA1 has no disordered-region call. AlphaFold of F5HFA1: pLDDT < 50 at 3–17; longest pLDDT ≥ 70 island 19–215. That island stops before the C-terminal end of the Earl alignment window 28–251.

Recommended overlay core if KSHV is priority: ORF46 **19–255**, the Earl crystal construct start through the GK18 C-terminus. Label 19 as the 5NNH / 5NNU construct start. Current pipeline core is EBV 27–255.

Numbering note: Earl et al. 2018 call the conserved leucine-loop stretch H213–L217, the doorstop L217, the orphan-flip leucine L220, and the extension G222–R229. GK18 F5HFA1 has HPSPL at 210–214, and GK18 residue 220 is Arg, so Earl L220 is not GK18 residue 220. Morgens et al. 2022 mutated H210L. This file keeps Earl’s published numbers in the Earl sentences and uses GK18 numbers for the catalog sequence. The offset is recorded and is not resolved here.

## Ligands (experimental PDB only)

Verified on RCSB. Do not seat sulfate from 5NNH.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 5NN7 | X-ray 2.50 Å | none | Apo. Earl et al. 2018. PDB DOI 10.2210/pdb5NN7/pdb. |
| 5NNH | X-ray 2.20 Å | none biological | Apo. Sulfate present. Earl et al. 2018. PDB DOI 10.2210/pdb5NNH/pdb. |
| 5NNU | X-ray 2.97 Å | dsDNA product, abasic site | Duplex nucleotide flipping. Earl et al. 2018. PDB DOI 10.2210/pdb5NNU/pdb. |
| 6LYV | X-ray 2.70 Å | SAUGI, UniProt Q936H5 | Full-length KSHV UNG. Liao et al. 2020. PDB DOI 10.2210/pdb6LYV/pdb. |

RCSB UniProt search for F5HFA1 returned those four entries.

## Sections (KSHV / GK18 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–18 | N-terminus before the Earl construct | literature |
| core | 19–86 | Crystal construct body before the catalytic pair | literature |
| cat | 87–88 | Catalytic Gln87–Asp88 | literature |
| mid | 89–209 | Body between catalysis and the leucine loop | predicted |
| leu | 210–229 | Leucine loop on the GK18 sequence | literature |
| h210 | 210 | GK18 leucine-loop histidine; Morgens H210L | literature |
| ctail | 230–255 | C-terminus after the leucine loop | predicted |

### nterm (1–18) and core (19–86)

function: Earl et al. 2018 expressed residues 19–257 of their BC3 clone; density was poor for G19–V20. 6LYV includes the full GK18 chain. No published KSHV point mutant in 1–18 was read. Morgens et al. 2022: ORF46 was not required for early gene expression in their HaloTag-ORF68 assay.

homologNote: MSA pairs KSHV 1–18 with EBV 1–21. EBV Géoui crystals start at BKRF3 residue 25. HSV-1 Savva crystals start at UL2 residue 91. Those starts stay on the homolog pages.

### cat (87–88)

function: Morgens et al. 2022: Q87L/D88N did not block viral DNA replication or virion production, and early genes were still expressed. UniProt ACT_SITE 88 is HAMAP. GK18 sequence is Gln87–Asp88. Earl et al. 2018 measured wild-type kUNG activity on U:G and U:A duplexes; the catalytic double mutant in that paper is the EBV citation, not a new KSHV catalytic allele.

homologNote: MSA pairs KSHV 87–88 with EBV 90–91 and HSV 177–178. Su et al. 2014 Q90L/D91N and Kato et al. 2025 Q177L/D178N are homolog mutants.

### mid (89–209)

function: No published KSHV point mutant in 89–209 was read. Earl et al. 2018 alignment window 28–251 includes this stretch. 5NNU has a loop G157–L165 that was resolved to varying degrees; those numbers are Earl’s construct numbering.

homologNote: Su et al. 2014 mapped EBV BMRF1 binding to BKRF3 81–166. That deletion window is EBV numbering.

### leu (210–229) and h210 (210)

function: Morgens et al. 2022: H210L blocked viral DNA replication and virus production. GK18 sequence 210–214 is HPSPL. Earl et al. 2018 DNA complex, in their numbering: L217 and L220 flip the U:A pair; R223 stabilizes the orphan-base backbone; Q212 organizes the disc; deletion of the insertion G222–P228 abolished detectable dsDNA activity and lowered stability; Q212E, R223Q, R223S, and R229A were also measured. GK18 residue 220 is Arg, so those Earl residue numbers are not copied onto the catalog sequence in this pass.

homologNote: EBV H213L is Su et al. 2014. HSV-1 HPSPL starts at UL2 H300; Kato et al. 2025 mutated S302, a different residue. Do not paste KSHV duplex flipping onto HSV-1 UL2; Earl et al. 2018 present that flip as a gammaherpesvirus result, with HSV-1 cited as a UNG homolog at 41% identity.

### ctail (230–255)

function: Earl alignment window ends at 251. GK18 chain ends at 255. 6LYV includes 1–255. No published KSHV point mutant of 230–255 alone was read.

homologNote: MSA pairs KSHV 230–255 with EBV 233–255. EBV K229 is an Earl 2018 observation on 2J8X, not a KSHV mutant.

## Whole-protein KSHV function

Earl et al. 2018: kUNG is an active UNG; the DNA complex shows duplex nucleotide flipping that is not required for the catalytic repair reaction in their mutant panel. Morgens et al. 2022: ORF46 is required for KSHV DNA replication and late gene expression; the DNA-binding histidine mutant, not the catalytic mutant, carries that replication defect. Liao et al. 2020 compared SAUGI binding to KSHV and EBV UNG.

## Honest gaps

- Earl 2018 construct numbering and GK18 UniProt numbering differ by about three residues around the leucine-loop histidine. Both are recorded.
- Earl cloned from BC3; the catalog sequence is GK18.
- No KSHV paper read here maps an NLS.
- Morgens et al. 2022 note that the ORF46 DNA-binding region overlaps the ORF45 promoter; some CRISPR signal may be noncoding.
- Pipeline overlay remains EBV-priority.

## Citations (DOI or PubMed verified)

1. Glenn et al. 1999. J Virol 73:6953–6963. DOI 10.1128/jvi.73.8.6953-6963.1999. UniProt sequence citation.
2. Rezaee et al. 2006. J Gen Virol 87:1781–1804. DOI 10.1099/vir.0.81919-0. UniProt sequence citation.
3. Earl, Bagnéris, Zeman, Cole, Barrett & Savva 2018. Nucleic Acids Res 46:4286–4300. DOI 10.1093/nar/gky217. PubMed 29596604. PDB 5NN7, 5NNH, 5NNU.
4. Liao et al. 2020. Int J Biol Macromol 160:903–914. DOI 10.1016/j.ijbiomac.2020.05.267. PubMed 32502608. PDB 6LYV.
5. Morgens, Nandakumar, Didychuk, Yang & Glaunsinger 2022. A two-tiered functional screen identifies herpesviral transcriptional modifiers and their essential domains. PLoS Pathog 18:e1010236. DOI 10.1371/journal.ppat.1010236. PubMed 35041709.
6. Zmasek, Knipe, Pellett & Scheuermann 2019. DOI 10.1016/j.virol.2019.01.005.
7. Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
8. Su et al. 2014. J Virol 88:8883–8899. DOI 10.1128/JVI.00950-14. EBV comparison cited by Earl 2018 and Morgens 2022.

PDB DOIs: 10.2210/pdb5NN7/pdb; 10.2210/pdb5NNH/pdb; 10.2210/pdb5NNU/pdb; 10.2210/pdb6LYV/pdb.
