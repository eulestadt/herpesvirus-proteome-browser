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
- Ozgur & Griffith 2014: ORF6 binds ssDNA cooperatively; a 60-aa C-terminal deletion was compared with ICP8 and BALF2 C-terminal deletions. The paper did not print residue numbers, so that last-60 window was not landed. DOI 10.1128/jvi.03652-13
- Chen et al. 2023: ORF6 length 1,132. Fig. 7C prints NLS 1116–1124 `TVGKKRKIA` and NLS-mt `TVGAARKIA`. Mutation of KKRK to AARK abolished nuclear translocation of GFP-ORF6. Catalog Q2HRD3 1116–1124 is `TVGKKRKIA`; 1119–1122 is `KKRK`. The methods clone viral DNA fragments by PCR and do not name the PCR template strain. HH-B2 is used as a KSHV-positive cell line for ORF56 localization, not as the stated ORF6 clone source. Printed residues match catalog Q2HRD3 and also match BAC16 ACY00397 and BCBL-1 WWB08769 / ULE28636 at 1116–1124. Those strains differ from catalog at residues 29 and 889; those strain letters were not copied onto Q2HRD3. Nested inside UniProt nls 1103–1132. DOI 10.1128/spectrum.02254-23
- Ravishankar et al. 2026: printed HLA-B*45:01 epitope ORF6 329–337 `AEQALHIGA`. Catalog 329–337 is `AEQALHIGA`. The KSHV ORFeome library strain is not named. JSC-1 PEL cells were used for endogenous presentation. Catalog, BAC16, and BCBL-1 all carry `AEQALHIGA` at 329–337. Landed as a printed residue window, not as a functional domain mutant. DOI 10.1371/journal.ppat.1014352
- UniProt Q2HRD3 region 1103–1132 required for nuclear localization. HAMAP-Rule MF_04007 evidence ECO:0000255. This window stays UniProt. HAMAP’s template nuclear-localization region is HSV-1 ICP8 P04296 1170–Cter and was not copied onto ORF6.

Recommended overlay core if KSHV is priority: none from a KSHV crystal. EBV BALF2 NTD 9–981 is an EBV structure, not a KSHV cut.

## Ligands

None. No ORF6 PDB.

## Sections (KSHV numbering)

KSHV sections follow UniProt, the two Ozgur papers, Chen et al. 2023, and Ravishankar et al. 2026. Residue-level DNA contacts from BALF2 cryo-EM are EBV numbers and are not remapped here as KSHV mutants. EBV BALF2 and HSV-1 ICP8 C-terminal numbers were not copied onto ORF6.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| body | 1–1102 | Body before the nuclear-localization window | predicted |
| nls | 1103–1132 | Nuclear-localization region | uniprot |
| epitope329 | 329–337 | HLA-B*45:01 epitope AEQALHIGA | literature |
| nls1116 | 1116–1124 | Chen NLS TVGKKRKIA | literature |
| kkrk | 1119–1122 | KKRK-to-AARK NLS mutant | literature |

function body: Ozgur 2011/2014 measured filament and ssDNA binding of full-length ORF6. Nested literature row epitope329 is Ravishankar et al. 2026 printed residues 329–337 `AEQALHIGA`, a T-cell epitope window rather than a domain mutant. Confidence predicted for the body before the nuclear-localization window.

homologNote: EBV BALF2 DNA-contact residues Y920 and R725 are EBV mutagenesis (Apte 2025 preprint). Do not renumber them as ORF6 mutants. Do not copy EBV BALF2 or HSV-1 ICP8 numbers onto ORF6.

function nls: UniProt 1103–1132. Nested literature rows nls1116 and kkrk are Chen et al. 2023 ORF6 NLS 1116–1124. Chao et al. 2023 mapped an EBV BALF2 NLS; that is EBV numbering.

function epitope329: Ravishankar et al. 2026 printed ORF6 residues 329–337 and peptide `AEQALHIGA`, HLA-B*45:01-restricted. Catalog 329–337 is `AEQALHIGA`. The ORFeome strain is not named. This is a printed residue window, not a functional domain mutant.

function nls1116: Chen et al. 2023 Fig. 7C prints NLS 1116–1124 `TVGKKRKIA`. Catalog 1116–1124 is `TVGKKRKIA`. The methods do not name the PCR template strain. Nested inside UniProt nls 1103–1132.

function kkrk: Chen et al. 2023 mutated KKRK to AARK. Catalog 1119–1122 is `KKRK`. Fig. 7C NLS-mt sequence is `TVGAARKIA`. The methods do not name the PCR template strain.

## Gaps

- No ORF6 crystal or cryo-EM model.
- UniProt FUNCTION on Q2HRD3 is HAMAP family copy shared with BALF2 and UL29.
- Ozgur & Griffith 2014 last-60 deletion did not print residue numbers and was not landed.
- Pipeline overlay currently fits KSHV onto EBV BALF2 9–981. HSV overlay n = 612, RMSD 1.74 Å.

## Citations

- Ozgur, Damania & Griffith 2011. J Struct Biol. DOI 10.1016/j.jsb.2010.10.015. PMID 21047556.
- Ozgur & Griffith 2014. J Virol. DOI 10.1128/jvi.03652-13.
- Chen et al. 2023. Microbiol Spectr 11:e02254-23. DOI 10.1128/spectrum.02254-23. PMID 37874136.
- Ravishankar et al. 2026. PLoS Pathog 22:e1014352. DOI 10.1371/journal.ppat.1014352. PMID 43112303.
- EBV and HSV papers are cited in BALF2.md and UL29.md.
