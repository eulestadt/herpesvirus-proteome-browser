# KSHV ORF65 literature annotation

Priority chain: KSHV GK18 ORF65 / SCP, UniProt Q2HR63, 170 aa (sequence version 1).
Homologs in the catalog: EBV B95-8 BFRF3, UniProt P14348, 176 aa; HSV-1 strain 17 UL35, UniProt P10219, 112 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same catalog small-capsid set as BFRF3.md. Zmasek et al. 2019 DAIO Small capsid protein_G is BFRF3 / ORF65. UL35 is Small capsid protein_A, a separate SOG. DOI 10.1016/j.virol.2019.01.005.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF65 | Q2HR63 | GK18 | 170 |
| EBV | BFRF3 | P14348 | B95-8 | 176 |
| HSV-1 | UL35 (VP26) | P10219 | 17 | 112 |

MSA: KSHV–EBV 30.9% id / 47.5% sim, n=162; KSHV–HSV-1 12.0% id / 23.1% sim, n=108.

## Domain / core cut

RCSB UniProt search for Q2HR63 returned 6PPB, 6PPD, and 6PPH (Gong et al. 2019). UniProt Q2HR63 also lists 6CGR; RCSB 6CGR maps SCP to HSV-1 UniProt Q25BW6, not Q2HR63. Dai et al. 2018 PDB 6B43 maps SCP to Q76RF4.

Dai et al. 2018: SCP model has an N-terminal loop, two short helices, a stem helix, and a bridging helix. Stem helix binds one MCP groove; bridging helix crosslinks a neighbouring hexon MCP. Penton MCP also binds SCP, without crosslinking. MCP–SCP contacts include SCP Leu15, Leu24, Val25, Leu49, Leu52, Ile53, and Phe51. MCPud construct 478–1033 was used for SCP pulldown. The paper does not print a numbered SCP domain table.

UniProt Q2HR63: chain 1–170; Region 76–170 Disordered.

Dai et al. 2015, DOI 10.1073/pnas.1420317112, used BAC16 and printed SCPN86 as truncation at residue 86, deleting the C-terminal 84 aa. N-terminal truncations ΔN3, ΔN4, ΔN6, ΔN7, and ΔN10. Stem helix 39–65, bridging helix 70–82, pigtail 1–10 and 10–20, glycine pivot G66/G67, and hydrophobic segment LVFLIA 49–54. Catalog 1–10 MSNFKVRDPV; 39–65 AEYLVQKRHYLVFLIAHHYYEAYLRRM; 49–54 LVFLIA; 66–67 GG; 70–82 RRDHLQTLRDQKP; residue 86 A.

Kreitler et al. 2012, DOI 10.1128/JVI.01430-12, printed truncations at amino acids 86 and 125 that assembled. Alanine mutants R14A, D18A, V25A, R46A, G66A, and R70A abolished or reduced assembly. Catalog residues are R, D, V, R, G, and R. Y58A is printed as assembly-negative, and the same paper says Y58A protein was not detected. Y58A is not landed as a functional cut.

Capuano et al. 2014, DOI 10.1099/vir.0.064303-0, printed window 50–60, deletions Δ50–52 and Δ50–55, and lysine mutants L49K, I53K, and A54K. Catalog 49–54 LVFLIA; 50–60 VFLIAHHYYEA.

Pipeline: no shared core.

## Ligands

No small-molecule ligand. 6PPB, 6PPD, 6PPH, and 6B43 nonpolymer counts are 0.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–75 | Ordered N-terminal portion | predicted |
| scpn86 | 1–86 | SCPN86 truncation at residue 86 | literature |
| dn3 | 1–3 | ΔN3 N-terminal truncation | literature |
| dn4 | 1–4 | ΔN4 N-terminal truncation | literature |
| dn6 | 1–6 | ΔN6 N-terminal truncation | literature |
| dn7 | 1–7 | ΔN7 N-terminal truncation | literature |
| dn10 | 1–10 | ΔN10 N-terminal truncation | literature |
| pigtail1 | 1–10 | Pigtail coil 1–10 | literature |
| pigtail10 | 10–20 | Pigtail coil 10–20 | literature |
| stem | 39–65 | Stem helix 39–65 | literature |
| lvflia | 49–54 | Hydrophobic segment LVFLIA 49–54 | literature |
| bridge | 70–82 | Bridging helix 70–82 | literature |
| gg | 66–67 | Glycine pivot G66/G67 | literature |
| t86 | 1–86 | Kreitler truncation at amino acid 86 | literature |
| t125 | 1–125 | Kreitler truncation at amino acid 125 | literature |
| r14 | 14 | R14A assembly mutant | literature |
| d18 | 18 | D18A assembly mutant | literature |
| v25 | 25 | V25A assembly mutant | literature |
| r46 | 46 | R46A assembly mutant | literature |
| g66 | 66 | G66A assembly mutant | literature |
| r70 | 70 | R70A assembly mutant | literature |
| w5060 | 50–60 | Hydrophobic window 50–60 | literature |
| d5052 | 50–52 | Deletion Δ50–52 | literature |
| d5055 | 50–55 | Deletion Δ50–55 | literature |
| l49k | 49 | L49K hydrophobic mutant | literature |
| i53k | 53 | I53K hydrophobic mutant | literature |
| a54k | 54 | A54K hydrophobic mutant | literature |
| cflex | 76–170 | Disordered C-terminus | uniprot |

### nterm 1–75 — Ordered N-terminal portion

function: Dai et al. 2015 printed numbered SCP windows nested in this N-terminal portion. Dai et al. 2018 names stem and bridging helices; the 2015 paper prints the residue bounds. UniProt disordered region starts at 76. Confidence of the covering 1–75 cut is predicted because that cut is the complement of a UniProt disorder feature, not a paper domain bound.

homologNote: EBV Henson et al. 2009 assembly domain is BFRF3 1–88. HSV-1 Dai & Zhou 2018 N-terminal domain is VP26 1–71. Do not copy those homolog numbers onto ORF65.

### cflex 76–170 — Disordered C-terminus

function: UniProt Q2HR63 Region 76–170 Disordered. Dai et al. 2018 penton SCP does not crosslink.

homologNote: EBV Liu et al. 2020 disordered C-terminus is BFRF3 78–176.

## Whole-protein KSHV function

Dai et al. 2018: ORF65 SCP binds hexon and penton MCP; hexon SCP crosslinks neighbouring MCPs. UniProt FUNCTION is the family SCP text.

## Gaps

- Dai et al. 2018 still does not print a numbered SCP domain table. Dai et al. 2015 prints the numbered windows landed above.
- 6B43 maps to Q76RF4. UniProt 6CGR listing is not supported by the RCSB Q2HR63 search.
- Y58A from Kreitler et al. 2012 was not landed: that paper says Y58A protein was not detected.
- EBV BFRF3 and HSV-1 UL35 numbers were not copied onto ORF65.
- No small-molecule ligand.

## Citations

- Capuano et al. 2014. J Gen Virol 95:1755–1769. DOI 10.1099/vir.0.064303-0. PMID 24824860.
- Dai et al. 2015. Proc Natl Acad Sci U S A 112:E649–E656. DOI 10.1073/pnas.1420317112. PMID 25646489.
- Dai et al. 2018. Nature 553:521–525. DOI 10.1038/nature25438. PMID 29342139.
- Kreitler et al. 2012. J Virol 86:11926–11930. DOI 10.1128/JVI.01430-12. PMID 22915821.
- Dai & Zhou 2018. Science 360:eaao7298. DOI 10.1126/science.aao7298. PMID 29622628.
- Gong et al. 2019. Cell. DOI 10.1016/j.cell.2019.07.035. PMID 31447177.
- Henson et al. 2009. J Virol 83:3877–3890. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Liu et al. 2020. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
