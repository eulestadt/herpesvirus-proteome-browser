# EBV BALF2 literature annotation

Priority chain: EBV B95-8 BALF2 / major DNA-binding protein, UniProt P03227, 1128 aa.
Homologs: KSHV GK18 ORF6, UniProt Q2HRD3, 1132 aa; HSV-1 strain 17 UL29 / ICP8, UniProt P04296, 1196 aa.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.

## Homolog call

Reciprocal major DNA-binding protein / ssDNA-binding protein orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BALF2 | P03227 | B95-8 | 1128 |
| KSHV | ORF6 | Q2HRD3 | GK18 | 1132 |
| HSV-1 | UL29 (ICP8) | P04296 | 17 | 1196 |

Sources for the pairing:

- Catalog `homologs` for BALF2 lists `ebv: BALF2`, `kshv: ORF6`, `hsv: UL29`. `homologSource`: UniProt recommended name identity: major dna-binding protein.
- UniProt P03227, Q2HRD3, and P04296 all carry recommended name “Major DNA-binding protein” and the comment “Belongs to the herpesviridae major DNA-binding protein family.”
- Ozgur, Damania & Griffith 2011: KSHV ORF6 has 41% sequence identity with EBV BALF2 and 23% with HSV-1 ICP8. DOI 10.1016/j.jsb.2010.10.015
- Tsurumi et al. 1996 treat BALF2 as the EBV ssDNA-binding protein and compare it with HSV-1 ICP8. DOI 10.1006/viro.1996.0432

Pairwise identity / similarity on the pipeline MAFFT already in `pipeline/work/BALF2/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 42.8% id / 63.2% sim, n=1116
- EBV–HSV-1: 26.7% id / 44.2% sim, n=1062
- KSHV–HSV-1: 25.8% id / 43.9% sim, n=1074

## Published domain / core cut

Published experimental cuts on B95-8 BALF2 (P03227 numbering):

- Tolun, Nicholls & Brewster 2025 preprint: monomeric structure NTD residues 9–981 (head, neck OB-fold, shoulder) and CTD 988–1090; unresolved loops 511–524 and 950–960. Cryo-EM 9BYP / 9BYQ at 2.2 Å; filament composite 9BYR at 7.75 Å. DOI 10.21203/rs.3.rs-6794668/v1. RCSB primary citation for these three entries has no journal DOI and no PubMed ID.
- Mumtsidu et al. 2008: BALF2ΔC missing the C-terminal 60 residues binds ssDNA as monomers and binds zinc 1:1. DOI 10.1016/j.jsb.2007.10.014
- Chao et al. 2023: deletion of 1100–1128 or alanine substitution of the basic pentapeptide they number 1113RRKRR1117 retains BALF2 in the cytoplasm. DOI 10.1128/spectrum.04369-22
- UniProt P03227 region 1104–1128 “Required for nuclear localization.”

Numbering note: Chao et al. 2023 print the C-terminal 29-mer as AGLLLGGGGQGSGG**RRKRR**LATVLPGLEV and call the pentapeptide 1113RRKRR1117. On UniProt P03227 the same 29-mer is residues 1100–1128, and RRKRR is residues 1114–1118 (1113 is Gly). Residue calls below follow P03227 sequence; the paper’s 1113–1117 numbers are quoted as published.

Pipeline `fit.json` currently uses core 9–981, the Tolun, Nicholls & Brewster 2025 N-terminal domain. The previous 9–351 window was a pLDDT island. HSV overlay n = 612, RMSD 1.74 Å in current `BALF2.json`. This pass does not rewrite that JSON or any PDB.

Live overlay core is BALF2 9–981, the Nicholls NTD that carries the OB-fold and zinc loop, with CTD 988–1090 and tail 1091–1128 omitted from the Kabsch fit. The previous 9–351 window was a pLDDT island.

## Ligands

Experimental complexes only. Do not seat a docked pose.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 9BYP | cryo-EM 2.20 Å | ssDNA 12-mer; ZN | P03227 chains A/B = 1–1128. Modeled Cα on chain A: 9–510, 525–949, 961–981. Nicholls deposition. |
| 9BYQ | cryo-EM 2.20 Å | two ssDNA strands; ZN | Asymmetric unit. Same deposition. |
| 9BYR | cryo-EM 7.75 Å | ssDNA; ZN | Filament composite. Same deposition. |
| 9RU0 | cryo-EM 3.22 Å | ssDNA; ZN | RCSB primary citation “To Be Published”; listed DOI 10.1038/s41467-026-80802-3 did not resolve on Crossref in this pass. Apte, Figiel & Nowotny 2025 bioRxiv describes a BALF2–ssDNA cryo-EM complex and names Tyr920 / Arg725; this pass did not confirm that the preprint names PDB 9RU0. DOI 10.1101/2025.06.25.661518 |

Zinc and ssDNA are experimental ligands of BALF2. No nucleotide, no inhibitor crystal.

Homolog structures, not EBV ligands: HSV-1 ICP8 1URJ (apo, Mapelli 2005; UniProt P04296 chains A/B = 1–1136, a C-terminal truncation relative to the 1196-aa strain 17 chain); 9PI4 / 9PI5 (ssDNA; C254S C455S); 9ZGF (UL9–ICP8–forked DNA; AGS and MG on that complex). KSHV ORF6 has no RCSB hit for Q2HRD3.

## Sections (EBV BALF2 numbering)

Ranges are inclusive on P03227. Homolog windows are MSA-paired spans from `pipeline/work/BALF2/msa.afa`.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–8 | N-terminus before the ordered NTD | literature |
| ntd | 9–981 | N-terminal domain, head–neck–shoulder | literature |
| zinc | 453–464 | Zinc-binding loop | literature |
| loop1 | 511–524 | Unresolved loop 1 | literature |
| dimer | 648–670 | Dimerization helix | literature |
| dna | 718–725 | DNA-contact beta strand, R718 / K721 / K723 / R725 | literature |
| dsl | 920–937 | DNA-stabilisation loop | literature |
| loop2 | 950–960 | Unresolved loop 2 | literature |
| linker | 982–987 | Linker between NTD and CTD | predicted |
| ctd | 988–1090 | C-terminal domain | literature |
| ctail | 1091–1128 | C-terminal tail after the CTD | literature |
| nls | 1114–1118 | Basic pentapeptide RRKRR (nested in ctail) | literature |

### nterm 1–8 — N-terminus before the ordered NTD

function: Tolun, Nicholls & Brewster 2025 start the ordered NTD at residue 9. Modeled Cα in 9BYP chain A begins at 9. No published point mutant names a residue in 1–8 in the papers read here.

homologNote: MSA pairs EBV 1–8 with KSHV 1–10 and HSV 1–9. Mapelli et al. 2005 modeled HSV ICP8 from residue 9 of a 1–1136 construct. That is HSV numbering.

### ntd 9–981 — N-terminal domain, head–neck–shoulder

function: Tolun, Nicholls & Brewster 2025: non-contiguous NTD 9–981; neck is an OB-fold that binds ssDNA. Tsurumi et al. 1996: purified BALF2 binds ssDNA preferentially over dsDNA or ssRNA and reduces polymerase pausing on M13 ssDNA. Mumtsidu et al. 2008: BALF2ΔC binds ssDNA weakly cooperatively and does not form the long DNA-free filaments reported for ICP8 under their conditions.

homologNote: MSA pairs EBV 9–981 with KSHV 11–986 and HSV 10–1036. Ozgur & Griffith 2014 measured KSHV ORF6 ssDNA filaments; that is KSHV numbering. Do not copy HSV ICP8 filament conditions onto BALF2.

### zinc 453–464 — Zinc-binding loop

function: Tolun, Nicholls & Brewster 2025: zinc loop coordinates Zn through C453, C456, and C464; 9BYP / 9BYQ / 9BYR contain ZN. Mumtsidu et al. 2008: BALF2 binds zinc 1:1; only the cysteines were known to be conserved before the cryo-EM model. Sequence on P03227: CSLC at 453–456 and C464.

homologNote: MSA pairs EBV 453–464 with KSHV 456–467 and HSV 499–510. UniProt P04296 zinc finger 499–512. Mapelli et al. 2005: ICP8 coordinates zinc through a CCCH motif. The HSV histidine is ICP8 chemistry; BALF2 zinc coordination in the 2025 model is three cysteines.

### loop1 511–524 — Unresolved loop 1

function: Tolun, Nicholls & Brewster 2025: loop 1 residues 511–524 unresolved; placed on the head at the interface between asymmetric units. No published point mutant.

homologNote: MSA pairs EBV 511–524 with KSHV 514–527 and HSV 559–572. No homolog paper read here assigns this loop.

### dimer 648–670 — Dimerization helix

function: Tolun, Nicholls & Brewster 2025: dimerization helix / loop 648–670; D669 and K670 hydrogen-bond the opposite monomer’s DNA-stabilisation loop; Q657 and T658 contact the opposite helix; N585–N585 is a second dimer contact in the head. Mumtsidu et al. 2008 reported concentration-dependent dimerization of BALF2ΔC.

homologNote: MSA pairs EBV 648–670 with KSHV 652–674 and HSV 703–721. Do not transfer the EBV D669/K670 contacts onto the homologs without a homolog structure.

### dna 718–725 — DNA-contact beta strand

function: Tolun, Nicholls & Brewster 2025: R718, K721, and K723 on beta-4 contact the DNA phosphate backbone at the annealing interface. Apte, Figiel & Nowotny 2025 bioRxiv: R725 contacts the base at position −3; R725G eliminated DNA binding; K721A raised Kd from 231.5 nM to 710.3 nM on a 16-mer. The bioRxiv is a preprint.

homologNote: MSA pairs EBV 718–725 with KSHV 722–729 and HSV 769–776. Apte et al. 2025 compare BALF2 and ICP8 DNA contacts; ICP8 residue numbers in that preprint are HSV numbering.

### dsl 920–937 — DNA-stabilisation loop

function: Tolun, Nicholls & Brewster 2025: DNA-stabilisation loop 920–930; Y920 stacks with DNA; N924 and Q926 coordinate paired bases; F930 engages DNA; Q928 contacts K670 on the opposite monomer. Apte et al. 2025: Y920 stacks with the base at position −1; Y920A Kd 1200 nM; Y920F Kd 158.7 nM; Y937A had a minimal effect (Kd 292.6 nM).

homologNote: MSA pairs EBV 920–937 with KSHV 926–943 and HSV 988–1005. Apte et al. 2025: Y920/Y988 and F930/F998 are the BALF2/ICP8 aromatic pair. The ICP8 numbers are HSV.

### loop2 950–960 — Unresolved loop 2

function: Tolun, Nicholls & Brewster 2025: loop 2 residues 950–960 unresolved, near the 5′ end of the ssDNA. No published point mutant.

homologNote: MSA pairs EBV 950–960 with KSHV 955–965 and HSV 1009–1013.

### linker 982–987 — Linker between NTD and CTD

function: Tolun, Nicholls & Brewster 2025 place the NTD end at 981 and the CTD start at 988. No published point mutant in 982–987. Confidence `predicted` for the cut.

homologNote: No separate homolog paper names this six-residue linker.

### ctd 988–1090 — C-terminal domain

function: Tolun, Nicholls & Brewster 2025: CTD 988–1090 docks into the NTD of the neighbouring subunit; helical bundle 988–1076; tail 1083–1090 with F1085, I1086, V1088. Mumtsidu et al. 2008: removal of the C-terminal 60 residues (BALF2 ending near 1068) still binds ssDNA but changes oligomerization relative to ICP8ΔC.

homologNote: MSA pairs EBV 988–1090 with KSHV 994–1093 and HSV 1044–1129. Mapelli et al. 2005 CTD is HSV ICP8. Ozgur et al. 2014 tested a 60-aa C-terminal deletion of ORF6; that is KSHV.

### ctail 1091–1128 — C-terminal tail after the CTD

function: UniProt P03227 region 1104–1128 required for nuclear localization. Chao et al. 2023: deletion of 1100–1128 relocates BALF2 to the cytoplasm; the C-terminal 29-mer fused to YFP-LacZ promotes nuclear targeting; import is importin-β dependent. 9BYP modeled Cα ends at 981, so this tail is outside the high-resolution annealing model.

homologNote: MSA pairs EBV 1100–1128 with KSHV 1103–1132 and HSV 1139–1196. UniProt Q2HRD3 region 1103–1132 and P04296 region 1170–1196 are the homolog nuclear-localization windows. Those bounds are database features, not Chao 2023 mutants.

### nls 1114–1118 — Basic pentapeptide RRKRR (nested)

function: Chao et al. 2023: NLS5A mutation of the five basic residues they number 1113–1117 retains BALF2 in the cytoplasm, including during lytic induction. On P03227 the pentapeptide RRKRR is 1114–1118. UniProt 1104–1128 is the broader nuclear-localization region.

homologNote: MSA pairs EBV 1114–1118 with KSHV 1118–1122. HSV pairing is 1169–1187 because of alignment gaps. Do not copy the EBV RRKRR call onto HSV ICP8; UniProt P04296 places the HSV nuclear-localization region at 1170–1196.

## Whole-protein EBV function

BALF2 is the EBV lytic ssDNA-binding protein. Tsurumi et al. 1996 purified it from B95-8 nuclear extracts and showed preferential ssDNA binding and reduced polymerase pausing. Zeng et al. 1997: BALF2 co-immunoprecipitates with EBV DNase, EA-D, and DNA polymerase; the complex inhibits DNase exonuclease activity and leaves polymerase activity intact. Fixman, Hayward & Hayward 1992 listed BALF2 among the EBV genes required for oriLyt replication in transfection assays. Daikoku et al. 2005 place BALF2 in nuclear replication compartments. Chao et al. 2023: a minority pool of BALF2 appears at the cytoplasmic assembly compartment with BBLF1 and BGLF4; BALF2 also interacts with BVRF1. Tolun, Nicholls & Brewster 2025 describe BALF2 as an ATP-independent annealase in a single-strand annealing intermediate.

## Gaps

- Nicholls / Tolun / Brewster structures are published as a Research Square preprint; RCSB primary citations for 9BYP / 9BYQ / 9BYR have no journal DOI.
- 9RU0 RCSB citation is “To Be Published”; Crossref did not resolve the listed Nature Communications DOI. Apte 2025 bioRxiv describes BALF2–ssDNA cryo-EM and mutagenesis; PDB ID match to 9RU0 was not confirmed.
- Chao et al. 2023 residue numbers 1113–1117 do not match P03227 for the RRKRR pentapeptide (P03227 1114–1118). The printed 29-mer sequence matches P03227 1100–1128.
- Pipeline core 9–981 is the Tolun, Nicholls & Brewster 2025 N-terminal domain. HSV overlay n = 612, RMSD 1.74 Å.
- UniProt FUNCTION text on P03227 is HAMAP family copy shared with ORF6 and UL29. Virus-specific sentences above come from EBV papers.
- No experimental KSHV ORF6 structure on RCSB for Q2HRD3.
- Current trio JSON sections are UniProt / pLDDT seeds. This file does not rewrite `public/data/trios/BALF2.json`.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year, except where noted.

- Apte, Figiel & Nowotny 2025. Structural insights into DNA annealing and recombination by herpesviral DNA-binding proteins ICP8 and BALF2. bioRxiv. DOI 10.1101/2025.06.25.661518. Preprint.
- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0.
- Chao et al. 2023. Subcellular Distribution of BALF2 and the Role of Rab1 in the Formation of Epstein-Barr Virus Cytoplasmic Assembly Compartment and Virion Release. Microbiol Spectr 11:e04369-22. DOI 10.1128/spectrum.04369-22. PMID 36602343.
- Daikoku et al. 2005. Architecture of replication compartments formed during Epstein-Barr virus lytic replication. J Virol 79:3409–3418. DOI 10.1128/jvi.79.6.3409-3418.2005.
- Erlandsen et al. 2026. The crystal structure of the herpes virus ICP8 protein in complex with single-stranded DNA reveals the molecular determinants of nucleotide recognition. J Biol Chem. DOI 10.1016/j.jbc.2026.111366. HSV comparator only. PDB 9PI4 / 9PI5.
- Fixman, Hayward & Hayward 1992. trans-acting requirements for replication of Epstein-Barr virus ori-Lyt. J Virol 66:5030–5039. DOI 10.1128/jvi.66.8.5030-5039.1992.
- Mapelli, Panjikar & Tucker 2005. The crystal structure of the herpes simplex virus 1 ssDNA-binding protein suggests the structural basis for flexible, cooperative single-stranded DNA binding. J Biol Chem. DOI 10.1074/jbc.M406780200. PMID 15507432. PDB 1URJ. HSV comparator only.
- Mumtsidu et al. 2008. Structural features of the single-stranded DNA-binding protein of Epstein–Barr virus. J Struct Biol 161:172–187. DOI 10.1016/j.jsb.2007.10.014. PMID 18068378.
- Ozgur, Damania & Griffith 2011. The Kaposi’s sarcoma-associated herpesvirus ORF6 DNA binding protein forms long DNA-free helical protein filaments. J Struct Biol 174:37–43. DOI 10.1016/j.jsb.2010.10.015. PMID 21047556. KSHV comparator only.
- Ozgur & Griffith 2014. Interaction of Kaposi’s Sarcoma-Associated Herpesvirus ORF6 Protein with Single-Stranded DNA. J Virol 88:8687–8696. DOI 10.1128/jvi.03652-13. KSHV comparator only.
- Tolun, Nicholls & Brewster 2025. EBV BALF2 DNA annealing intermediate structure reveals the mechanism of annealing during recombination. Research Square preprint. DOI 10.21203/rs.3.rs-6794668/v1. PDB 9BYP / 9BYQ / 9BYR.
- Tsurumi et al. 1996. Epstein–Barr Virus Single-Stranded DNA-Binding Protein: Purification, Characterization, and Action on DNA Synthesis by the Viral DNA Polymerase. Virology 222:352–364. DOI 10.1006/viro.1996.0432.
- Zeng et al. 1997. A Major DNA Binding Protein Encoded by BALF2 Open Reading Frame of Epstein–Barr Virus (EBV) Forms a Complex with Other EBV DNA-Binding Proteins: DNAase, EA-D, and DNA Polymerase. Virology 239:285–295. DOI 10.1006/viro.1997.8891. PMID 9434720.
- Baranovskiy et al. 2026. Structural insights into HSV-1 origin unwinding by the viral proteins UL9 and ICP8. Nucleic Acids Res. DOI 10.1093/nar/gkag580. HSV comparator only. PDB 9ZGF.

PDB DOIs: 10.2210/pdb9BYP/pdb; 10.2210/pdb9BYQ/pdb; 10.2210/pdb9BYR/pdb; 10.2210/pdb9RU0/pdb; 10.2210/pdb1URJ/pdb.
