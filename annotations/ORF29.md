# KSHV ORF29 literature annotation

Priority chain: KSHV GK18 ORF29 / TRM3, UniProt F5HGB6, 687 aa (sequence version 1).
Homologs: EBV B95-8 BGRF1, UniProt P03219, 690 aa; HSV-1 strain 17 UL15, UniProt P04295, 735 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same terminase subunit 3 set as BGRF1.md. Zmasek et al. 2019: UL15 / ORF29; EBV cell reads LMP2. DOI 10.1016/j.virol.2019.01.005.

MSA: KSHV–EBV 53.1% id / 72.0% sim, n=678; KSHV–HSV-1 36.4% id / 54.3% sim, n=674.

## Domain / core cut

No experimental PDB maps to F5HGB6.

UniProt F5HGB6 HAMAP: Walker A 221–228; Walker B 316–321; ATPase site 321; nuclease sites 476, 550, 662; disordered 67–91. FUNCTION is HAMAP family text.

Iwaisako et al. 2025 used BAC16 accession GQ994935. Spliced ORF29 from that genome matches catalog F5HGB6. The paper printed deletions Δ2–100, Δ101–200, Δ201–300, Δ301–400, Δ501–600, and Δ601–687. The paper lists both Δ4 and Δ5 as Δ301–400. Δ2–100 lost ORF7 binding in transfected HEK293T cells. All deletion mutants failed to enhance terminase-complex assembly or rescue virus production. DOI 10.1128/spectrum.03308-24.

McCollum et al. 2023 used BAC16 and printed Walker A G226A, Walker B E321K, and D476A. Catalog F5HGB6 residue 226 is G, 321 is E, and 476 is D. None of those mutants rescued late K8.1 expression or virion production in the ORF29.stop virus. DOI 10.1371/journal.ppat.1011163.

Recommended overlay core if KSHV is priority: none from a KSHV paper. Do not copy HSV-1 Yang et al. 2020 UL15 domains onto ORF29. Do not copy these KSHV windows onto EBV BGRF1.

## Ligands

No experimental ORF29 complex.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–220 | N-terminal before Walker A | predicted |
| walkera | 221–228 | Walker A | uniprot |
| mid | 229–315 | Between Walker motifs | predicted |
| walkerb | 316–321 | Walker B and ATPase site 321 | uniprot |
| nuclease | 322–687 | C-terminal including HAMAP nuclease sites | uniprot |
| d2_100 | 2–100 | ORF29 Δ2–100 | literature |
| d101_200 | 101–200 | ORF29 Δ101–200 | literature |
| d201_300 | 201–300 | ORF29 Δ201–300 | literature |
| d301_400 | 301–400 | ORF29 Δ301–400 | literature |
| d501_600 | 501–600 | ORF29 Δ501–600 | literature |
| d601_687 | 601–687 | ORF29 Δ601–687 | literature |
| g226 | 226 | Gly226 Walker A mutant | literature |
| e321 | 321 | Glu321 Walker B mutant | literature |
| d476 | 476 | Asp476 nuclease mutant | literature |

Section function: UniProt HAMAP plus the nested Iwaisako et al. 2025 deletions and McCollum et al. 2023 catalytic mutants.

homologNote: EBV Pavlova et al. 2013 BGRF1 deletion is an EBV result. HSV-1 Yang et al. 2020 UL15 structure is an HSV-1 result. KSHV ORF29 windows were not copied onto EBV BGRF1.

## Whole-protein KSHV function

Iwaisako et al. 2025: ORF29 is required for virion production and TR cleavage; soccer-ball-like capsids accumulated in ORF29-deficient cells. McCollum et al. 2023: ORF29 catalytic activity potentiates late gene expression.

## Gaps

- No KSHV ORF29 PDB.
- Iwaisako et al. 2025 lists both Δ4 and Δ5 as Δ301–400; Δ401–500 was not printed and was not landed.
- HAMAP motifs remain uniprot.
- No ligand.

## Citations

- Iwaisako et al. 2025. Microbiol Spectr 13:e03308-24. DOI 10.1128/spectrum.03308-24.
- McCollum et al. 2023. PLoS Pathog 19:e1011163. DOI 10.1371/journal.ppat.1011163.
- Pavlova et al. 2013. J Virol 87:2011–2022. DOI 10.1128/jvi.02533-12. PMID 23236073.
- Yang et al. 2020. DOI 10.1007/s13238-020-00710-0. PMID 32328903.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
