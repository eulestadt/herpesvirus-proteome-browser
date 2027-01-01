# KSHV ORF6 literature annotation

Priority chain: KSHV GK18 ORF6 / major DNA-binding protein, UniProt Q2HRD3, 1132 aa.
Homologs: EBV B95-8 BALF2, UniProt P03227, 1128 aa; HSV-1 strain 17 UL29, UniProt P04296, 1196 aa.
This file is KSHV-priority. EBV BALF2 and HSV-1 ICP8 results stay in homolog notes.

## Homolog call

Same major DNA-binding protein set as BALF2.md. Catalog lists ORF6 with BALF2 and UL29.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF6 | Q2HRD3 | GK18 | 1132 |
| EBV | BALF2 | P03227 | B95-8 | 1128 |
| HSV-1 | UL29 | P04296 | 17 | 1196 |

Ozgur, Damania & Griffith 2011: ORF6 has 41% identity with BALF2 and 23% with ICP8. DOI 10.1016/j.jsb.2010.10.015

MSA: KSHV–EBV 42.8% id / 63.2% sim, n=1116; KSHV–HSV 25.8% id / 43.9% sim, n=1074.

## Domain / core cut

No experimental ORF6 structure. RCSB search for Q2HRD3 returned HTTP 204; PDBe mapping 404; UniProt Q2HRD3 has no PDB xref.

Published KSHV cuts:

- Ozgur et al. 2011: purified ORF6 forms DNA-free double-helical filaments. DOI 10.1016/j.jsb.2010.10.015
- Ozgur & Griffith 2014: ORF6 binds ssDNA cooperatively; a 60-aa C-terminal deletion was compared with ICP8 and BALF2 C-terminal deletions. DOI 10.1128/jvi.03652-13
- UniProt Q2HRD3 region 1103–1132 required for nuclear localization.

Recommended overlay core if KSHV is priority: none from a KSHV crystal. EBV BALF2 NTD 9–981 is an EBV structure, not a KSHV cut.

## Ligands

None. No ORF6 PDB.

## Sections (KSHV numbering)

KSHV sections follow UniProt and the two Ozgur papers. Residue-level DNA contacts from BALF2 cryo-EM are EBV numbers and are not remapped here as KSHV mutants.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| body | 1–1102 | Body before the nuclear-localization window | predicted |
| nls | 1103–1132 | Nuclear-localization region | uniprot |

function body: Ozgur 2011/2014 measured filament and ssDNA binding of full-length ORF6. No KSHV point mutant was read here.

homologNote: EBV BALF2 DNA-contact residues Y920 and R725 are EBV mutagenesis (Apte 2025 preprint). Do not renumber them as ORF6 mutants.

function nls: UniProt 1103–1132. Chao et al. 2023 mapped an EBV BALF2 NLS; that is EBV numbering.

## Gaps

- No ORF6 crystal or cryo-EM model.
- UniProt FUNCTION on Q2HRD3 is HAMAP family copy shared with BALF2 and UL29.
- Pipeline overlay currently fits KSHV onto EBV BALF2 9–981. HSV overlay n = 612, RMSD 1.74 Å.

## Citations

- Ozgur, Damania & Griffith 2011. J Struct Biol. DOI 10.1016/j.jsb.2010.10.015. PMID 21047556.
- Ozgur & Griffith 2014. J Virol. DOI 10.1128/jvi.03652-13.
- EBV and HSV papers are cited in BALF2.md and UL29.md.
