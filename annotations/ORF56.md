# KSHV ORF56 literature annotation

Priority chain: KSHV GK18 ORF56, UniProt F5HIN0, 843 aa.
Homologs: EBV B95-8 BSLF1, UniProt P03193, 874 aa; HSV-1 strain 17 UL52, UniProt P10236, 1058 aa.
This file is KSHV-priority.

## Homolog call

Same primase set. ICTV Table 2 names ORF56. Zmasek et al. 2019 lists UL52 / BSLF1 / ORF56. Wu et al. 2001 and Chen et al. 2023 treat ORF56 as the KSHV primase.

MSA: KSHV–EBV 37.6% id / 54.4% sim, n=811; KSHV–HSV 28.0% id / 45.1% sim, n=804.

## Domain / core cut

No experimental structure of ORF56. RCSB search for F5HIN0 returned no hits.

Published KSHV facts:

- Wu et al. 2001: ORF56 is the primase component of the tripartite complex with ORF44 and ORF40/41. GFP-ORF56 nuclear translocation is limited when expressed alone.
- Chen et al. 2023: ORF56 is cytoplasmic alone; nuclear transport requires both ORF40/41 and ORF44. DOI 10.1128/spectrum.02254-23.

UniProt F5HIN0: sites 500 and 502 essential for primase activity; zinc finger 785–824. Sequence at 500 and 502 is D and D.

HSV map of Baranovskiy 2025 cuts onto ORF56: NTD 1–328, MD 329–697, CTD 726–843. Homology only.

Recommended overlay core if KSHV is priority: ORF56 329–843, mapped MD plus CTD, labeled HSV-structure map. Pipeline overlay of this trio is EBV-priority pLDDT island 125–298.

## Ligands

None.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ntd | 1–328 | NTD, HSV map | predicted |
| dxd | 500–502 | DxD, UniProt essential sites | uniprot |
| md | 329–697 | Primase MD, HSV map | predicted |
| ctd | 726–843 | CTD, HSV map | predicted |
| zf | 785–824 | Zinc finger | uniprot |

function: Chen et al. 2023 localization; UniProt DxD and zinc finger. No ORF56 point mutant was read.

homologNote: MSA pairs KSHV D500/D502 with EBV D503/D505 and HSV D628/D630. HSV DxD mutants stay on UL52.md.

## Gaps

- No ORF56 structure, ligand, or catalytic mutant.
- Domain ranges other than UniProt features are HSV maps.

## Citations

- Baranovskiy et al. 2025. DOI 10.1126/sciadv.adz1989. HSV structure only.
- Chen et al. 2023. DOI 10.1128/spectrum.02254-23.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Wu et al. 2001. DOI 10.1128/jvi.75.3.1487-1506.2001.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
