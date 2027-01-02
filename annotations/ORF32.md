# KSHV ORF32 — capsid vertex component 1

Literature pass for the herpesvirus proteome browser. KSHV structures and KSHV numbering. Dedicated ORF32 biochemistry is thin; HSV-1 UL17 papers are labeled homolog notes.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV, strain GK18 |
| Gene | ORF32 |
| UniProt | F5HB39, 454 aa, reviewed |
| Protein | Capsid vertex component 1 |
| Sequence source | UniProt F5HB39 |

UniProt FUNCTION: vertex-specific encapsidation component. Disordered 197–227.

## Homolog call

Catalog homologs: EBV BGLF1 and HSV-1 UL17. MSA: ORF32 vs BGLF1 28.6% id / 40.3% sim, n=434; ORF32 vs UL17 22.7% id / 33.5% sim, n=409.

## Published domain / core cut

Gong et al. 2019: KSHV capsid cryo-EM. PDB 6PPB (4.30 Å) and 6PPH (3.80 Å); ORF32 chain k = 1–454. RCSB maps entity 1 to F5HB39. DOI 10.1016/j.cell.2019.07.035. 6PPH triplex-2 maps to C7E5A9, not catalog F5HGN8; that accession gap is on the triplex page, not an ORF32 mismatch.

Gong et al. 2019 BAC16 mutants: N-terminal helix 2–14 and contacts Val222, Leu224, and Phe226. Nested literature rows record those cuts. Residues 165 and 281 were not ranked.

**Recommended overlay core:** full-length ORF32 1–454.

## Ligands

None on the ORF32 chains.

## Sections (KSHV ORF32 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| full | 1–454 | Full-length capsid chain | literature |
| dis | 197–227 | Disordered stretch | uniprot |
| gong_nhelix | 2–14 | Gong 2019 N-terminal helix 2–14 | literature |
| v222 | 222 | Gong 2019 Val222 | literature |
| l224 | 224 | Gong 2019 Leu224 | literature |
| f226 | 226 | Gong 2019 Phe226 | literature |

## Gaps

- Nested literature rows now record Gong et al. 2019 ORF32 helix 2–14 and contacts 222/224/226. Residues 165 and 281 stay unranked. Live `BGLF1.json` `segmentsByPriority.kshv` carries those nested rows.
- Current BGLF1 trio JSON has no fit.

## Citations

- Glenn et al. 1999. DOI 10.1128/jvi.73.8.6953-6963.1999
- Gong et al. 2019. Cell 178:1329–1343. DOI 10.1016/j.cell.2019.07.035. PDB 6PPB, 6PPH.
- Toropova et al. 2011. DOI 10.1128/jvi.00837-11. HSV comparator only.
