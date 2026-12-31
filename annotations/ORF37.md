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

function sites: UniProt Q2HR95 mutagenesis. EBV D203/E225/K227 are BGLF5 numbers (Liu 2003; Buisson 2009). MSA pairs EBV D203 with KSHV D221.

homologNote: Do not copy BGLF5 P158 onto ORF37 without a KSHV mutant. MSA pairs EBV P158 with KSHV P176.

function aim2: UniProt Q2HR95 mutagenesis 443–444. That AIM2 result is KSHV, not EBV BGLF5.

## Gaps

- SOX crystals are type M P88925, not GK18 Q2HR95.
- No sequence alignment of P88925 versus Q2HR95 was run in this pass.

## Citations

- Bagnéris et al. 2011. Nucleic Acids Res. DOI 10.1093/nar/gkr111. PDB 3POV. Type M.
- Horst et al. 2012. J Virol. DOI 10.1128/jvi.00309-12.
- EBV papers: BGLF5.md.
