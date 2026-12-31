# EBV BGRF1 literature annotation

Priority chain: EBV B95-8 BGRF1/BDRF1 / TRM3, UniProt P03219, 690 aa (sequence version 2).
Homologs: KSHV GK18 ORF29, UniProt F5HGB6, 687 aa; HSV-1 strain 17 UL15, UniProt P04295, 735 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
The overlay core is the labeled 6M5R homolog map described below.

UniProt CAUTION: possible confusion between BDRF1 and BdRF1. BdRF1 is the nested scaffold of BVRF2. BDRF1 is the second exon of this terminase.

## Homolog call

Terminase large subunit / subunit 3 orthologs. Zmasek et al. 2019 DAIO Table 2 lists Terminase_ABG as UL15 / ORF29, but the EBV column reads LMP2 rather than BGRF1. That EBV cell is treated as a table error.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BGRF1/BDRF1 | P03219 | B95-8 | 690 |
| KSHV | ORF29 | F5HGB6 | GK18 | 687 |
| HSV-1 | UL15 | P04295 | 17 | 735 |

Sources:

- UniProt P03219, F5HGB6, and P04295 recommended name Tripartite terminase subunit 3.
- Pavlova et al. 2013: BGRF1/BDRF1 is the EBV homologue of pUL15; the two exons are spliced. DOI 10.1128/jvi.02533-12. PMID 23236073.
- Visalli et al. 2019: BGRF1/BDRF1 named among EBV packaging homologs. DOI 10.1016/j.virol.2019.01.003.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005. EBV terminase cell reads LMP2.
- Baer et al. 1984, DOI 10.1038/310207a0.

Pairwise identity / similarity on `pipeline/work/BGRF1/msa.afa`:

- EBV–KSHV: 53.1% id / 72.0% sim, n=678
- EBV–HSV-1: 36.5% id / 54.7% sim, n=674
- KSHV–HSV-1: 36.4% id / 54.3% sim, n=674

Catalog homolog edge: “UniProt recommended name identity: tripartite terminase subunit 3.”

## Domain / core cut

No published EBV BGRF1 domain table was read. No experimental PDB maps to P03219.

Pavlova et al. 2013: ΔBGRF1/BDRF1 produced no viral particles; capsid numbers in replicating cells were reduced; A- and B-type capsids only. The authors conclude BGRF1/BDRF1 is important for capsid assembly and/or stability as well as nuclear egress, and essential for DNA packaging. BGRF1 and BDRF1 are two exons separated by a 3.28-kb intron.

UniProt P03219 HAMAP features, not EBV mutagenesis:

- Walker A 226–233
- Walker B 321–326
- ATPase active site 326
- Nuclease active sites 481, 555, 667

FUNCTION cites Pavlova 2013 as Probable plus HAMAP, including RNase H-like nuclease text.

Pipeline overlay core is EBV BGRF1 **24–685**, the MSA map of HSV-1 UL15 modeled Cα from PDB 6M5R chain A. That is a labeled homolog structure map, not an EBV crystal cut. The Kabsch set is the mapped residue set; contiguous 24–685 was not used as the Kabsch set. HSV-1 residue numbers, Yang et al. 2020 UL15 domain bounds, and the 4IOX nuclease cut 471–735 were not copied onto BGRF1. The previous 524–628 window was a pLDDT island.

Recommended overlay core: keep the labeled 6M5R homolog map. Do not treat 24–685 as an EBV paper cut.

## Ligands

No experimental BGRF1 complex. RCSB search for P03219 returned no entries. Do not seat HSV-1 6M5U ADP/Zn or 4IOX ligands on BGRF1.

## Sections (EBV numbering)

No EBV paper domain table. Sections use UniProt HAMAP motifs and are labeled uniprot.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–225 | N-terminal before Walker A | predicted |
| walkera | 226–233 | Walker A | uniprot |
| mid | 234–320 | Between Walker motifs | predicted |
| walkerb | 321–326 | Walker B and ATPase site 326 | uniprot |
| nuclease | 327–690 | C-terminal including HAMAP nuclease sites | uniprot |

### nterm 1–225 — N-terminal before Walker A

function: No published EBV cut. Pavlova et al. 2013 spared the first 221 nucleotides of BGRF1 in the deletion construct because they include the BGLF3 promoter; that is a nucleotide coordinate, not a protein domain.

homologNote: Yang et al. 2020 HSV-1 UL15 N-lasso is residues 1–152.

### walkera 226–233 — Walker A

function: UniProt Walker A 226–233, HAMAP. No EBV Walker A mutant was read.

homologNote: MSA pairs EBV 226–233 with KSHV 221–228 and HSV 258–265. UniProt F5HGB6 Walker A 221–228; P04295 Walker A 258–265.

### mid 234–320 — Between Walker motifs

function: No published EBV cut.

homologNote: Yang et al. 2020 UL15 ATPase domain is 253–413.

### walkerb 321–326 — Walker B and ATPase site 326

function: UniProt Walker B 321–326 and ATPase active site 326, HAMAP.

homologNote: MSA pairs EBV 321–326 with KSHV 316–321 and HSV 352–357.

### nuclease 327–690 — C-terminal including HAMAP nuclease sites

function: UniProt nuclease sites 481, 555, 667, HAMAP. The homolog-map envelope 24–685 includes this window. Chain ends at 690.

homologNote: Yang et al. 2020 HSV-1 nuclease domain is 479–735; catalytic residues named D509, E581, D706, D707. Selvarajan Sigamani et al. 2013 crystallized UL15 nuclease 471–735, PDB 4IOX. Those are HSV-1 results.

## Whole-protein EBV function

Pavlova et al. 2013: BGRF1/BDRF1 required for particle production, packaging, and wild-type capsid numbers. UniProt FUNCTION is HAMAP plus that paper.

## Gaps

- Zmasek 2019 Table 2 EBV terminase cell reads LMP2.
- No EBV BGRF1 domain paper or PDB.
- Walker and nuclease sites are HAMAP.
- Overlay core 24–685 is the MSA map of HSV-1 UL15 6M5R modeled Cα, not an EBV crystal.
- No ligand.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Pavlova et al. 2013. J Virol 87:2011–2022. DOI 10.1128/jvi.02533-12. PMID 23236073.
- 2013. The structure of the herpes simplex virus DNA-packaging terminase pUL15 nuclease domain suggests an evolutionary lineage among eukaryotic and prokaryotic viruses. J Virol. DOI 10.1128/jvi.00311-13. PMID 23596306.
- 2020. Architecture of the herpesvirus genome-packaging complex. Cell Res. DOI 10.1007/s13238-020-00710-0. PMID 32328903.
- Visalli et al. 2019. Virology. DOI 10.1016/j.virol.2019.01.003. PMID 30710799.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
