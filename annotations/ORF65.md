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

A 2015 KSHV SCP cryo-EM paper is titled “CryoEM and mutagenesis reveal that the smallest capsid protein cements and stabilizes Kaposi's sarcoma-associated herpesvirus capsid.” The DOI was not verified in this pass; the paper is not used for residue cuts here.

Pipeline: no shared core.

## Ligands

No small-molecule ligand. 6PPB, 6PPD, 6PPH, and 6B43 nonpolymer counts are 0.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–75 | Ordered N-terminal portion | predicted |
| cflex | 76–170 | Disordered C-terminus | uniprot |

### nterm 1–75 — Ordered N-terminal portion

function: Dai et al. 2018 names stem and bridging helices without residue bounds. SCP contact residues listed above sit in this window. UniProt disordered region starts at 76. Confidence is predicted because the 1–75 cut is the complement of a UniProt disorder feature, not a paper domain bound.

homologNote: EBV Henson et al. 2009 assembly domain is BFRF3 1–88. HSV-1 Dai & Zhou 2018 N-terminal domain is VP26 1–71.

### cflex 76–170 — Disordered C-terminus

function: UniProt Q2HR63 Region 76–170 Disordered. Dai et al. 2018 penton SCP does not crosslink.

homologNote: EBV Liu et al. 2020 disordered C-terminus is BFRF3 78–176.

## Whole-protein KSHV function

Dai et al. 2018: ORF65 SCP binds hexon and penton MCP; hexon SCP crosslinks neighbouring MCPs. UniProt FUNCTION is the family SCP text.

## Gaps

- No numbered KSHV ORF65 domain table was read from Dai 2018 or Gong 2019.
- 6B43 maps to Q76RF4. UniProt 6CGR listing is not supported by the RCSB Q2HR63 search.
- 2015 SCP paper DOI not verified here.
- No small-molecule ligand.

## Citations

- Dai et al. 2018. Nature 553:521–525. DOI 10.1038/nature25438. PMID 29342139.
- Dai & Zhou 2018. Science 360:eaao7298. DOI 10.1126/science.aao7298. PMID 29622628.
- Gong et al. 2019. Cell. DOI 10.1016/j.cell.2019.07.035. PMID 31447177.
- Henson et al. 2009. J Virol 83:3877–3890. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Liu et al. 2020. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
