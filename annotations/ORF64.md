# KSHV ORF64 literature annotation

Priority chain: KSHV GK18 ORF64 / large tegument protein deneddylase, UniProt Q2HR64, 2635 aa.
Homologs: EBV BPLF1 P03186; HSV-1 UL36 P10220.
This file is KSHV-priority. EBV BPLF1 mutagenesis stays in homolog notes.

## Homolog call

Same large-tegument set as BPLF1.md. ViralZone: UL36 · BPLF1 · ORF64.

MSA: KSHV–EBV 28.1% id / 44.9% sim, n=2537; KSHV–HSV 18.1% id / 32.6% sim, n=2332.

## Domain / core cut

UniProt Q2HR64: peptidase C76 9–223; deubiquitination 1–233; active sites 29, 159, 161; site 16 important for catalysis; inner-tegument window 316–325. UniProt lists only two references; most FUNCTION text is family copy.

Gong et al. 2019: KSHV capsid cryo-EM 6PPB / 6PPH models ORF64 at the vertex. Modeled Cα on 6PPB chain n: 2596–2635. DOI 10.1016/j.cell.2019.07.035. No ligand.

No ORF64 catalytic-domain crystal. EBV BPLF1 C61S and D86/D90 are EBV mutants.

Current EBV-priority pipeline fit for this trio is BPLF1 41–258: KSHV ORF64 203 Cα / 1.03 Å, HSV-1 UL36 105 Cα / 1.35 Å. Displayed ORF64 chain is full-length UniProt Q2HR64 1–2635.

## Ligands

None.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| cat | 1–233 | N-terminal deubiquitination / peptidase region | uniprot |
| c29 | 29 | Active-site cysteine | uniprot |
| mid | 234–2595 | Long central body | predicted |
| catc | 2596–2635 | Capsid-vertex C-terminal stub | literature |

function cat: UniProt bounds. No ORF64 C29 mutant was read in this pass.

homologNote: EBV catalytic cysteine is BPLF1 C61 (Whitehurst 2009). MSA pairs EBV C61 with KSHV C29.

function catc: Gong 2019 CATC stub. EBV stub is BPLF1 ~3113–3149.

The central body stays quiet: UniProt Q2HR64 has few KSHV-specific residue papers in this pass.

## Gaps

- No ORF64 catalytic crystal.
- UniProt entry is sparsely referenced.
- Live BPLF1 `fit.core` is 41–258; KSHV overlay 203 Cα / 1.03 Å, HSV overlay 105 Cα / 1.35 Å. HSV-1 UL36 strain-17 ColabFold model P10220 is shown as a fitted homolog ribbon on that literature core.

## Citations

- Gong et al. 2019. Cell. DOI 10.1016/j.cell.2019.07.035. PMID 31447177. PDB 6PPB / 6PPH.
- EBV papers: BPLF1.md.
