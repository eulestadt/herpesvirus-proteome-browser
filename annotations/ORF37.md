# KSHV ORF37 / SOX literature annotation

Priority chain: KSHV GK18 ORF37 / shutoff alkaline exonuclease, UniProt Q2HR95, 486 aa.
Homologs: EBV BGLF5 P03217; HSV-1 UL12 P04294.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.

## Homolog call

Same alkaline-exonuclease set as BGLF5.md. Catalog lists ORF37 with BGLF5 and UL12.

MSA: KSHV–EBV 43.0% id / 57.6% sim, n=465; KSHV–HSV 25.6% id / 42.2% sim, n=453.

Horst et al. 2012: gammaherpesvirus alkaline exonucleases, including KSHV SOX, mediate shutoff; HSV-1 UL12 does not. DOI 10.1128/jvi.00309-12

## Domain / core cut

KSHV SOX crystals exist, but they map to HHV-8 type M UniProt P88925, not catalog GK18 Q2HR95:

- 3FHD apo SOX
- 3POV SOX–DNA complex, Bagnéris et al. 2011, DOI 10.1093/nar/gkr111. Ligands: DNA, MG, formic acid.

RCSB search for Q2HR95 returned HTTP 204. Do not treat 3POV residue numbers as GK18 Q2HR95 without a sequence comparison. This pass did not align P88925 to Q2HR95.

UniProt Q2HR95: sites 184, 221, 244, 246 required for function; mutagenesis of those sites loses host-mRNA depletion; mutagenesis 443–444 loses AIM2 inflammasome inhibition without losing nuclease activity.

Covarrubias et al. 2011, DOI 10.1371/journal.ppat.1002339, printed E184A, D221A, D221S, E244A, K246I, and DNA-site mutants W135V, R139I, S144I, S146I, S219A, and Q376G. Catalog residues are E, D, E, K, W, R, S, S, S, and Q. The paper also used Q129H and P176S from earlier work.

Hartenian et al. 2023, DOI 10.1093/nar/gkac1190, used BAC16 and printed Q129H, R139A, K246A, K250A, R370A, 318–20A, P176S, and stop codons at amino acids 15 and 16. Catalog 15–16 YL; 318–320 KRK.

Zhang et al. 2023, DOI 10.1073/pnas.2300204120, used Bac16 and printed Y443A and F444A. Catalog 443–444 YF.

Catalog residue 200 is A. BAC16 T200 and crystal P88925 numbers are not catalog cuts. EBV BGLF5 P158 and D203 were not copied onto ORF37.

## Ligands

No GK18 ORF37 ligand. 3POV DNA is a type M SOX complex, not a Q2HR95 crystal.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| body | 1–183 | Body before the first UniProt functional site | predicted |
| sites | 184–246 | UniProt functional sites 184, 221, 244, 246 | uniprot |
| mid | 247–442 | Body before the AIM2 window | predicted |
| aim2 | 443–444 | AIM2 inflammasome residues | uniprot |
| ctail | 445–486 | C-terminal tail | predicted |
| e184a | 184 | E184A catalytic mutant | literature |
| d221a | 221 | D221A catalytic mutant | literature |
| d221s | 221 | D221S catalytic mutant | literature |
| e244a | 244 | E244A catalytic mutant | literature |
| k246i | 246 | K246I catalytic mutant | literature |
| w135v | 135 | W135V DNA-site mutant | literature |
| r139i | 139 | R139I DNA-site mutant | literature |
| s144i | 144 | S144I DNA-site mutant | literature |
| s146i | 146 | S146I DNA-site mutant | literature |
| s219a | 219 | S219A DNA-site mutant | literature |
| q376g | 376 | Q376G DNA-site mutant | literature |
| q129h | 129 | Q129H processivity mutant | literature |
| r139a | 139 | R139A processivity mutant | literature |
| k246a | 246 | K246A catalytic mutant | literature |
| k250a | 250 | K250A DNA-binding mutant | literature |
| r370a | 370 | R370A DNA-contact mutant | literature |
| a318 | 318–320 | 318–320 alanine mutant | literature |
| p176s | 176 | P176S shutoff mutant | literature |
| stop15 | 15 | Stop codon at amino acid 15 | literature |
| stop16 | 16 | Stop codon at amino acid 16 | literature |
| y443a | 443 | Y443A AIM2 mutant | literature |
| f444a | 444 | F444A AIM2 mutant | literature |

function sites: UniProt Q2HR95 mutagenesis. EBV D203/E225/K227 are BGLF5 numbers (Liu 2003; Buisson 2009). MSA pairs EBV D203 with KSHV D221.

homologNote: Do not copy EBV BGLF5 P158 onto ORF37. MSA pairs EBV P158 with KSHV P176. P176S is a KSHV shutoff mutant already on this table (Hartenian et al. 2023; Covarrubias et al. 2011). Nested literature rows use KSHV numbering.

function aim2: UniProt Q2HR95 mutagenesis 443–444. That AIM2 result is KSHV, not EBV BGLF5.

## Gaps

- SOX crystals are type M P88925, not GK18 Q2HR95.
- Catalog residue 200 is A. BAC16 T200 and crystal P88925 numbers were not treated as catalog cuts.
- EBV BGLF5 P158 and D203 were not copied onto ORF37.

## Citations

- Bagnéris et al. 2011. Nucleic Acids Res. DOI 10.1093/nar/gkr111. PDB 3POV. Type M.
- Covarrubias et al. 2011. PLoS Pathog 7:e1002339. DOI 10.1371/journal.ppat.1002339. PMID 22046136.
- Hartenian et al. 2023. Nucleic Acids Res 51:182–197. DOI 10.1093/nar/gkac1190. PMID 36537232.
- Horst et al. 2012. J Virol. DOI 10.1128/jvi.00309-12.
- Zhang et al. 2023. Proc Natl Acad Sci U S A 120:e2300204120. DOI 10.1073/pnas.2300204120. PMID 37364111.
- EBV papers: BGLF5.md.
