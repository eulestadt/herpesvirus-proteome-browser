# EBV BFRF1A literature annotation

Priority chain: EBV B95-8 BFRF1A / TRM2, UniProt A0A1P7U110, 135 aa (sequence version 1, unreviewed TrEMBL).
Homologs: KSHV GK18 ORF67A, UniProt F5H9W4, 80 aa; HSV-1 strain 17 UL33, UniProt P10217, 130 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

## Homolog call

Terminase subunit 2 / terminase-binding orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BFRF1A | A0A1P7U110 | B95-8 | 135 |
| KSHV | ORF67A | F5H9W4 | GK18 | 80 |
| HSV-1 | UL33 | P10217 | 17 | 130 |

Sources:

- Zmasek et al. 2019 DAIO Table 2: Terminase binding protein_ABG is UL33 / BFRF1A / ORF67A. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Pavlova et al. 2013: BFRF1A named as the EBV homologue of pUL33. DOI 10.1128/jvi.02533-12. PMID 23236073.
- UniProt A0A1P7U110 recommended name Tripartite terminase subunit 2; unreviewed. KSHV F5H9W4 and HSV-1 P10217 are reviewed.
- Baer et al. 1984 is among the UniProt citations. DOI 10.1038/310207a0.

Pairwise identity / similarity on `pipeline/work/BFRF1A/msa.afa`:

- EBV–KSHV: 31.2% id / 52.5% sim, n=80
- EBV–HSV-1: 21.4% id / 35.9% sim, n=117
- KSHV–HSV-1: 23.6% id / 50.0% sim, n=72

KSHV ORF67A is 80 aa versus EBV 135 aa. Catalog homolog edge: “UniProt recommended name identity: tripartite terminase subunit 2.” Pipeline: no shared core.

## Domain / core cut

No published EBV BFRF1A domain table was read. No experimental PDB maps to A0A1P7U110.

Pavlova et al. 2013: a double deletion of BFLF1/BFRF1A produced DNA-free VLPs/LPs. The deletion impaired both ORFs. The paper does not isolate a BFRF1A-only phenotype. Capsids in the mutant were A- or B-type.

Vo et al. 2026 built M81-ΔBFRF1a by replacing codons encoding amino acids 29–30 with stop codons (CAAGGT to TAATGA). M81 BFRF1A translated from KF373730 matches catalog residues 1–30, including 29–30 `QG`. M81 differs from catalog A0A1P7U110 at residues 45 (M81 F, catalog L) and 59 (M81 I, catalog L). Those M81 residues were not treated as catalog residues. The M81-ΔBFRF1a virus produced gp350-positive virus-like particles and failed to mediate epithelial cell infection. DOI 10.1016/j.celrep.2026.118018.

UniProt A0A1P7U110: Region 1–35 Disordered (MobiDB-lite). FUNCTION is HAMAP family text. No chain feature on the TrEMBL record used here.

Pipeline: no core.

Recommended overlay core: none.

## Ligands

No experimental BFRF1A complex. RCSB search for A0A1P7U110 returned no entries. Do not seat HSV-1 6M5R Zn on BFRF1A.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nflex | 1–35 | Disordered N-terminus | uniprot |
| body | 36–135 | Remainder of the chain | predicted |
| stop2930 | 29–30 | Codons 29–30 stop replacement | literature |

### nflex 1–35 — Disordered N-terminus

function: UniProt disordered 1–35. Vo et al. 2026 nested the named stop after residue 28.

homologNote: MSA pairs EBV 1–35 with KSHV 1–4 (n=4) and HSV 1–33. Yang et al. 2020 HSV-1 UL33 threads through UL28; modeled UL33 starts at residue 12 in 6M5R. KSHV ORF67A alanine blocks were not copied onto BFRF1A.

### body 36–135 — Remainder of the chain

function: No published EBV cut. Chain ends at 135.

homologNote: KSHV ORF67A ends at 80. HSV-1 UL33 ends at 130. Yang et al. 2020 UL33 is five helices and contributes C101 and H103 to the intermolecular Zn finger with UL28.

### stop2930 29–30 — Codons 29–30 stop replacement

function: Vo et al. 2026 replaced codons 29–30 with stop codons on M81. Catalog A0A1P7U110 residues 29–30 are QG.

homologNote: This is an M81 BFRF1a cut whose residues 1–30 match catalog A0A1P7U110. KSHV ORF67A and HSV-1 UL33 numbering were not copied onto BFRF1A.

## Whole-protein EBV function

Pavlova et al. 2013: BFLF1/BFRF1A double deletion blocked packaging. Vo et al. 2026: selective loss of BFRF1a on M81 produced gp350-positive virus-like particles and blocked B-cell-mediated epithelial infection. UniProt FUNCTION is HAMAP terminase subunit 2 text.

## Gaps

- Catalog accession is unreviewed TrEMBL A0A1P7U110.
- Pavlova 2013 deletion is BFLF1/BFRF1A, not BFRF1A alone.
- Vo et al. 2026 used M81. Residues 45 and 59 differ from catalog A0A1P7U110 and were not treated as catalog residues.
- No EBV domain table or PDB.
- No ligand.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Pavlova et al. 2013. J Virol 87:2011–2022. DOI 10.1128/jvi.02533-12. PMID 23236073.
- Vo et al. 2026. Cell Rep 45:118018. DOI 10.1016/j.celrep.2026.118018.
- Yang et al. 2020. Architecture of the herpesvirus genome-packaging complex and implications for DNA translocation. DOI 10.1007/s13238-020-00710-0. PMID 32328903.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
