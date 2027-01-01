# EBV BALF3 literature annotation

Priority chain: EBV B95-8 BALF3 / TRM1, UniProt P25939, 685 aa (sequence version 2).
Homologs: KSHV GK18 ORF7, UniProt Q2HRD2, 695 aa; HSV-1 strain 17 UL28, UniProt P10212, 785 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

## Homolog call

Terminase DNA-binding / subunit 1 orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BALF3 | P25939 | B95-8 | 685 |
| KSHV | ORF7 | Q2HRD2 | GK18 | 695 |
| HSV-1 | UL28 | P10212 | 17 | 785 |

Sources:

- Zmasek et al. 2019 DAIO Table 2: Terminase DNA binding subunit_ABG is UL28 / BALF3 / ORF7. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Chiu et al. 2014: BALF3 is a homologue of HSV-1 UL28. DOI 10.1128/jvi.00063-14. PMID 24554665.
- Pavlova et al. 2013: BALF3 named as the EBV homologue of pUL28. DOI 10.1128/jvi.02533-12. PMID 23236073.
- UniProt P25939, Q2HRD2, and P10212 recommended name Tripartite terminase subunit 1.
- Baer et al. 1984, DOI 10.1038/310207a0.

Pairwise identity / similarity on `pipeline/work/BALF3/msa.afa`:

- EBV–KSHV: 41.9% id / 57.6% sim, n=675
- EBV–HSV-1: 28.7% id / 42.3% sim, n=673
- KSHV–HSV-1: 28.1% id / 44.4% sim, n=680

Catalog homolog edge: “UniProt recommended name identity: tripartite terminase subunit 1.”

## Domain / core cut

No published EBV BALF3 domain table was read. No experimental PDB maps to P25939.

The overlay core is EBV BALF3 **2–679**, the MSA map of HSV-1 UL28 modeled Cα from PDB 6M5R chain B. That is a labeled homolog structure map, not an EBV crystal cut. The Kabsch set is the mapped residue set; contiguous 2–679 was not used as the Kabsch set. HSV-1 residue numbers and Yang et al. 2020 UL28 domain bounds were not copied onto BALF3. The previous 543–636 window was a pLDDT island.

Chiu et al. 2014 experimental results:

- His-BALF3 from recombinant baculovirus nicks a plasmid carrying a 538-bp EBV terminal-repeat fragment
- Activity stimulated by Mg2+, Mn2+, and ATP; ATP plus Mg2+ synergistic
- pBlueScript without the terminal repeat was a poorer substrate
- BALF3 mRNA detectable from 6 h after lytic induction, maximum at 36 h
- Protein moves from cytoplasm to nucleus after lytic induction
- siBALF3 reduced virion release by up to about 82%, 66%, and 57% for three siRNAs
- B-capsids accumulated; DNA packaging and DNA synthesis decreased

UniProt P25939: chain 1–685; zinc finger 173–201 C3H1-type (HAMAP); binding site 619–626 (HAMAP); disordered 231–254 and 394–423 (MobiDB-lite). FUNCTION cites Chiu 2014 plus HAMAP, including an endonuclease claim.

Pipeline overlay core is EBV BALF3 **2–679**, the MSA map of HSV-1 UL28 modeled Cα from PDB 6M5R chain B (689 Cα; envelope 2–775). Mapped pairs: 610. KSHV n = 495, RMSD 1.37 Å; HSV n = 430, RMSD 1.79 Å. HSV-1 Yang et al. 2020 UL28 domain bounds were not copied onto BALF3.

Recommended overlay core: keep the labeled 6M5R homolog map. Do not treat 2–679 as an EBV paper cut. HSV-1 Yang et al. 2020 UL28 domains must not be copied onto BALF3 as EBV paper cuts.

## Ligands

No experimental BALF3 complex. RCSB UniProt search for P25939 returned no entries. Do not seat HSV-1 terminase ADP/Zn from 6M5U onto BALF3.

## Sections (EBV numbering)

No EBV paper domain table. Sections use UniProt HAMAP / disorder features and are labeled as such.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–172 | N-terminal before HAMAP zinc finger | predicted |
| zf | 173–201 | Zinc-finger motif C173/C176/C199/H201 | literature |
| mid | 202–618 | Mid-chain | predicted |
| bind | 619–626 | ATP-motif window YNKTWGRS, G624 | literature |
| cterm | 627–685 | C-terminus | predicted |

### nterm 1–172 — N-terminal before HAMAP zinc finger

function: No published EBV cut. UniProt chain starts at 1.

homologNote: Yang et al. 2020 HSV-1 UL28 spool is residues 1–119. That is an HSV-1 structure paper.

### zf 173–201 — C3H1 zinc finger

function: Chiu et al. 2014 named the BALF3 zinc-finger motif C173-X2-C176-X22-C199-H201 and replaced C173, C176, C199, and H201 with alanine. The quadruple mutant His-BALF3 had significantly less endonuclease activity than wild type. Catalog P25939 residues 173, 176, 199, and 201 are C, C, C, and H. Yang et al. 2020 HSV-1 intermolecular Zn finger uses UL28 C121 and H124 with UL33 C101 and H103. Those numbers are HSV-1.

homologNote: MSA pairs EBV 173–201 with KSHV 182–210 and HSV 197–225. UniProt Q2HRD2 zinc finger is 182–210; P10212 zinc finger is 197–225. Both are HAMAP.

### mid 202–618 — Mid-chain

function: UniProt disordered 231–254 and 394–423. No EBV mutant was read. Pipeline core 2–679 covers most of this window as a homolog map, not an EBV paper cut.

homologNote: Yang et al. 2020 UL28 residues 433–477 disordered in the HSV-1 terminase structure.

### bind 619–626 — HAMAP binding site

function: Chiu et al. 2014 named BALF3 residues 619–626 as YNKTWGRS and substituted G624 with alanine. The G624A His-BALF3 mutant had significantly less endonuclease activity than wild type in the presence of ATP. Catalog P25939 619–626 is YNKTWGRS.

homologNote: MSA pairs EBV 619–626 with KSHV 621–628 and HSV 696–704. UniProt Q2HRD2 binding site 621–628; P10212 binding site 696–703.

### cterm 627–685 — C-terminus

function: UniProt chain ends at 685. No EBV cut.

homologNote: KSHV ORF7 ends at 695; HSV-1 UL28 ends at 785.

## Whole-protein EBV function

Chiu et al. 2014: BALF3 has endonuclease activity on an EBV terminal-repeat substrate and is required for mature virion production. UniProt FUNCTION adds HAMAP terminase-complex text.

## Gaps

- No EBV BALF3 domain paper or PDB.
- Zinc-finger and G624 cuts are Chiu et al. 2014 mutagenesis results, not a crystal domain table.
- The putative leucine zipper 599–620 was named by sequence comparison and was not mutated in that paper.
- Pipeline core 2–679 is the MSA map of HSV-1 UL28 6M5R modeled Cα, not an EBV crystal. HSV overlay n = 430, RMSD 1.79 Å.
- HSV-1 terminase structures 6M5R–6M5V are UL28 / P10212, not BALF3.
- No ligand.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Chiu, Wu, Wu, Chen, Lin, Hsu, Yang, Tsai, Takada, Chen & Chen 2014. J Virol 88:4962–4975. DOI 10.1128/jvi.00063-14. PMID 24554665.
- Pavlova et al. 2013. J Virol 87:2011–2022. DOI 10.1128/jvi.02533-12. PMID 23236073.
- 2020. Architecture of the herpesvirus genome-packaging complex and implications for DNA translocation. Cell Res. DOI 10.1007/s13238-020-00710-0. PMID 32328903. Author list was not fully re-read.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
