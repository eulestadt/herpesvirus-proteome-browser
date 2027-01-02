# KSHV ORF7 literature annotation

Priority chain: KSHV GK18 ORF7 / TRM1, UniProt Q2HRD2, 695 aa (sequence version 1).
Homologs: EBV B95-8 BALF3, UniProt P25939, 685 aa; HSV-1 strain 17 UL28, UniProt P10212, 785 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same terminase subunit 1 set as BALF3.md. Zmasek et al. 2019: UL28 / BALF3 / ORF7. DOI 10.1016/j.virol.2019.01.005.

MSA: KSHV–EBV 41.9% id / 57.6% sim, n=675; KSHV–HSV-1 28.1% id / 44.4% sim, n=680.

## Domain / core cut

No experimental PDB maps to Q2HRD2. RCSB search returned no entries.

Iwaisako et al. 2022, DOI 10.1128/jvi.00684-22, used BAC16 and printed C182-X2-C185-X22-C208-X1-H210, with mC2 C182A/C185A, mC1H1 C208A/H210A, and mZf of all four. Catalog 182–210 CLECLQEVCLTPNQGTSLQAMLPDTACSH.

Iwaisako et al. 2021 Microorganisms, DOI 10.3390/microorganisms9061169, deleted the first base of the second codon GCA on BAC16. Catalog residue 2 is A. The same paper says three stop codons were inserted into the second Met and also says the N-terminal 202 amino acids might be translated. That 202-aa truncation was not landed: the paper does not name one catalog residue.

UniProt Q2HRD2: chain 1–695; zinc finger 182–210 C3H1-type; binding site 621–628. FUNCTION is HAMAP family text.

HSV-1 UL28 domains were not copied onto ORF7.

Recommended overlay core if KSHV is priority: none from a KSHV paper. Do not copy HSV-1 Yang 2020 UL28 domains onto ORF7.

## Ligands

No experimental ORF7 complex. Do not seat HSV-1 6M5U ADP/Zn on ORF7.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–181 | N-terminal before HAMAP zinc finger | predicted |
| zf | 182–210 | C3H1 zinc finger | uniprot |
| mid | 211–620 | Mid-chain | predicted |
| bind | 621–628 | HAMAP binding site | uniprot |
| cterm | 629–695 | C-terminus | predicted |
| c182 | 182 | C182 zinc-finger cysteine | literature |
| c185 | 185 | C185 zinc-finger cysteine | literature |
| c208 | 208 | C208 zinc-finger cysteine | literature |
| h210 | 210 | H210 zinc-finger histidine | literature |
| fs2 | 2 | Codon-2 frameshift null | literature |

Section function lines: UniProt HAMAP features, plus Iwaisako zinc-finger and codon-2 frameshift rows.

homologNote: EBV Chiu et al. 2014 BALF3 nuclease is an EBV result. HSV-1 Yang et al. 2020 UL28 structure is an HSV-1 result.

## Whole-protein KSHV function

UniProt Q2HRD2 FUNCTION is HAMAP terminase subunit 1 text. Iwaisako et al. 2021 Microorganisms: ORF7 is essential for virus production. Iwaisako et al. 2022: the zinc-finger motif is required for infectious virus production and terminal-repeat cleavage.

## Gaps

- No KSHV ORF7 PDB was found.
- The Iwaisako et al. 2021 Microorganisms 202-aa sentence was not landed.
- HSV-1 UL28 domains were not copied onto ORF7.
- No ligand.

## Citations

- Chiu et al. 2014. J Virol 88:4962–4975. DOI 10.1128/jvi.00063-14. PMID 24554665.
- Iwaisako et al. 2021 Microorganisms. Microorganisms 9:1169. DOI 10.3390/microorganisms9061169. PMID 34071710.
- Iwaisako et al. 2022. J Virol 96:e00684-22. DOI 10.1128/jvi.00684-22. PMID 36073924.
- 2020. Architecture of the herpesvirus genome-packaging complex and implications for DNA translocation. Cell Res. DOI 10.1007/s13238-020-00710-0. PMID 32328903.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
