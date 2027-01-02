# Pipeline run — 2026-12-28

Executed locally from [`docs/COLAB_PIPELINE.md`](COLAB_PIPELINE.md) (`python3 -m pipeline.*`).

## Catalog

| Proteome | Strain | UniProt ID | Proteins |
| --- | --- | --- | ---: |
| EBV | B95-8 | UP000153037 | 92 |
| KSHV | GK18 | UP000000942 | 85 |
| HSV-1 | 17 | UP000009294 | 73 |

Homolog edges: identical UniProt recommended names (HAMAP) plus ViralZone / Kuny 2010 extras. **Not BLAST.** EBNA1 and LANA/ORF73 are unique (not overlaid). 39 three-way core-gene trios. 171 catalog entries (every EBV, every KSHV, HSV-unique genes that are not already attached as homologs).

`public/data/trios/{id}.json` exists for **all 171** catalog ids.

## Locked BXLF1

Copied from `eulestadt/ebv-tk-browser` `public/structures/`. **Not recomputed.**

| Homolog | n Cα | RMSD (Å) |
| --- | ---: | ---: |
| KSHV ORF21 | 263 | 0.93 |
| HSV-1 UL23 | 170 | 1.44 |

Core EBV 291–561, 3.5 Å iterative cutoff. Ligands: 1KIM thymidine, 1VTK ADP.

## HSV-1 AlphaFold gap

**Superseded opening note (2026-12-28).** At the first pipeline run, HSV-1 strain-17 Swiss-Prot accessions returned **404** on the EBI prediction API, unlocked overlays were EBV→KSHV only, and HSV-unique genes had trio JSON and no `priority.pdb`. That gap is not the current state. Live HSV land, empty-PDB list, UL42 unfitted ribbon, UL36 literature-core overlay, and RS1 unique land are in **Current status** below. Historical ingest notes later in this file keep the dated counts from each land.

## Short UniProt FASTA

Nine genes failed on the first pass because their FASTA files are 165–199 bytes (BNLF2a, K12, ICP47, …) and `download()` required `> 200` bytes. Threshold is now `>= 40`. Those nine were rebuilt.

## Structural overlays (iterative 3.5 Å Cα Kabsch)

**Superseded opening note.** The first-run table used pLDDT islands (median ≥ 70, length ≥ 60) except locked BXLF1, and function strings on unlocked trios were empty. Live cores, Kabsch n, and RMSD below are read from current trio JSON. Function strings on all 171 trios are non-empty. Remaining overlay windows whose live `fit.note` still says the current window is a pLDDT island: BBRF3 114–294, BGLF2 7–186, BGLF4 37–425, BXRF1 104–196, BaRF1 4–275.

Live overlay cores. Envelope windows that store one contiguous `fit.core` pair are marked. BDLF1 Kabsch set is 1–191 and 282–299. BMRF1 HSV n is 0 because the UL42 literature-core overlay failed; the displayed HSV chain is the unfitted ribbon.

| Trio | Core (priority) | Source | KSHV n | KSHV RMSD (Å) | HSV n | HSV RMSD (Å) |
| --- | --- | --- | ---: | ---: | ---: | ---: |
| BXLF1 | 291–561 | literature | 263 | 0.93 | 170 | 1.44 |
| BALF2 | 9–981 | literature NTD | 876 | 1.10 | 612 | 1.74 |
| BALF3 | 2–679 | homolog map | 495 | 1.37 | 430 | 1.79 |
| BALF4 | 42–679 | 3FVC modeled envelope | 337 | 1.30 | 306 | 1.55 |
| BALF5 | 88–1013 | literature / UL30 MSA map | 870 | 1.12 | 710 | 1.54 |
| BBLF4 | 13–809 | homolog map | 705 | 1.15 | 604 | 1.42 |
| BBRF1 | 18–571 | 7BQT modeled envelope | 345 | 1.11 | 304 | 1.56 |
| BBRF2 | 17–277 | 6LQN modeled envelope | 204 | 1.00 | 114 | 1.78 |
| BBRF3 | 114–294 | pLDDT island | 181 | 0.57 | 125 | 1.49 |
| BDLF1 | 1–191 | literature clamp plus trunk | 208 | 0.87 | 141 | 1.68 |
| BFLF1 | 44–525 | 6XFA modeled envelope | 388 | 1.10 | 289 | 1.69 |
| BFLF2 | 77–318 | 7T7I modeled | 206 | 1.04 | 165 | 1.38 |
| BFRF1 | 1–194 | 7T7I modeled NEC2 | 157 | 1.21 | 76 | 1.40 |
| BGLF1 | 1–504 | 7BQX modeled envelope | 196 | 2.17 | 68 | 1.16 |
| BGLF2 | 7–186 | pLDDT island | 140 | 1.20 | 66 | 1.59 |
| BGLF4 | 37–425 | pLDDT island | 330 | 1.16 | 162 | 1.51 |
| BGLF5 | 7–466 | literature crystal body | 409 | 1.23 | 257 | 1.38 |
| BGRF1 | 24–685 | homolog map | 338 | 1.81 | 262 | 1.25 |
| BKRF2 | 24–131 | literature gL | 85 | 1.13 | 6 | 1.32 |
| BKRF3 | 26–255 | 2J8X modeled | 226 | 0.56 | 199 | 1.16 |
| BLLF3 | 4–256 | literature crystal | 225 | 1.22 | 119 | 1.54 |
| BMLF1 | 207–478 | homolog map | 218 | 1.45 | 92 | 2.12 |
| BMRF1 | 1–299 | literature | 230 | 1.30 | — | — |
| BOLF1 | 18–544 | homolog map | 236 | 2.00 | 44 | 2.07 |
| BPLF1 | 41–258 | literature | 203 | 1.03 | 105 | 1.35 |
| BORF1 | 89–228 | literature trunk | 119 | 0.91 | 55 | 1.21 |
| BORF2 | 6–730 | 7RW6 modeled | 648 | 0.87 | 576 | 1.24 |
| BRLF1 | 1–232 | literature | 175 | 1.33 | — | — |
| BSLF1 | 2–835 | homolog map | 500 | 2.01 | 203 | 2.14 |
| BVRF1 | 10–93 | literature CATC | 64 | 1.05 | 37 | 1.51 |
| BVRF2 | 4–235 | 1O6E modeled envelope | 208 | 1.19 | 180 | 1.47 |
| BXLF2 | 20–672 | literature ectodomain | 447 | 1.86 | 172 | 1.69 |
| BXRF1 | 104–196 | pLDDT island | 86 | 1.05 | 62 | 1.22 |
| BaRF1 | 4–275 | pLDDT island | 272 | 0.69 | 263 | 0.99 |
| BcLF1 | 484–1042 | literature upper domain | 553 | 0.69 | 305 | 1.27 |

Homolog pairs without a shared published core stay `fit: null`; priority models are still written. BBLF2 / ORF40 / UL8 remains unfitted. ORF73 (LANA) is a KSHV singleton and is not fitted to EBNA1. EBNA1 is an EBV singleton and is not fitted to ORF73.

## Counts

Live counts from this tree. The first-run counts (182 overlay/singleton PDBs, 31 KSHV overlays, 1 HSV overlay) are superseded.

| Artifact | n |
| --- | ---: |
| Trio JSON | 171 |
| Overlay / singleton PDBs | 250 |
| `pipeline/work/` gene dirs | 171 |
| KSHV overlays (n Cα > 0) | 35 |
| HSV overlays (n Cα > 0) | 33 |
| HSV catalog genes with a non-empty PDB path | 73 of 73 |

## HSV-1 ColabFold ingest — 2026-12-31 (partial)

Colab session `hsv-fold` is still folding `/content/fold_hsv_batch.py`. This pass cached completed HSV-1 strain-17 rank-001 models that were not already in `pipeline/cache/af/AF-{uniprot}.pdb`, then rebuilt the catalog trio for each. Homolog edges were not changed. BXLF1 was not rebuilt.

| Gene | UniProt | Source | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL4 | P10188 | ColabFold | 69.01 | no homolog fit (HSV singleton) |
| UL14 | P04291 | ColabFold | 74.34 | no homolog fit (HSV singleton) |
| UL45 | P10229 | ColabFold | 75.25 | no homolog fit (HSV singleton) |
| UL55 | P10239 | ColabFold | 85.54 | no homolog fit (HSV singleton) |

Each rebuilt trio now has `public/structures/{gene}/priority.pdb`. Mean pLDDT is the mean of Cα B-factors. **Superseded.** The batch is not finished. Live HSV land is in **Current status**.

## HSV-1 ColabFold ingest — 2026-12-31 (partial, second pass)

This pass cached completed HSV-1 strain-17 rank-001 models that were not already in `pipeline/cache/af/AF-{uniprot}.pdb`, then rebuilt the catalog trio for each gene whose overlay was not already on main. Homolog edges were not changed. BXLF1 was not rebuilt. Literature annotations were left in place. BKRF2 already carried the strain-17 UL1 model and literature core on main, so that trio was not rewritten. RL1, US2, and US4 already carried literature trios and strain-17 priority PDBs on main; those literature sections were kept. UL3, UL20, and UL56 already carried literature sections with empty PDB paths; the strain-17 models and residue pLDDT were added without replacing that literature. Envelope and immune literature, citations, catalog flags, and ligands on main were left unchanged. The last live Colab check showed `/content/fold_hsv_batch.py` still on UL7; a later lookup found no active `hsv-fold` session. **Superseded.** The batch is not finished. Live HSV land is in **Current status**.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL20 | P10204 | UL20 | 73.13 | no homolog fit (HSV singleton); pLDDT island 128–207 |
| UL1 | P10185 | BKRF2 | 59.56 | literature core; HSV 6 Cα / 1.32 Å (already on main; left unchanged) |
| UL56 | P10240 | UL56 | 54.47 | no homolog fit (HSV singleton) |
| UL3 | P10187 | UL3 | 60.94 | no homolog fit (HSV singleton) |
| US4 | P06484 | US4 | 52.28 | no homolog fit (HSV singleton); literature trio and PDB already on main |
| UL51 | P10235 | UL51 | 53.86 | no homolog fit (HSV singleton) |
| RL1 | P36313 | RL1 | 60.23 | no homolog fit (HSV singleton); literature trio and PDB already on main |
| UL24 | P10208 | BXRF1 | 78.28 | HSV 62 Cα / 1.22 Å (KSHV unchanged 86 / 1.05) |
| UL34 | P10218 | BFRF1 | 68.43 | HSV 42 Cα / 1.34 Å (KSHV unchanged 73 / 0.91) |
| US2 | P06485 | US2 | 69.15 | no homolog fit (HSV singleton); pLDDT island 121–180; literature trio and PDB already on main |

Mean pLDDT is the mean of Cα B-factors. Sequence lengths matched the catalog UniProt FASTA. **Superseded.** The batch is not finished. Live HSV land is in **Current status**.

## HSV-1 ColabFold ingest — 2026-12-31 (UL7, UL49, UL31)

Three finished HSV-1 strain-17 ColabFold 1.6.3 rank-001 models were ingested with `pipeline.build_trio`. Sequences matched the catalog strain-17 FASTA. Homolog edges were not changed. BXLF1 was not rebuilt. Literature annotations were left in place. BFLF2 literature core 66–318, function text, zinc ligand, and KSHV overlay were kept; UL31 was refit onto that literature core. UL49 stayed unfitted.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL7 | P10191 | BBRF2 | 86.02 | HSV 114 Cα / 1.78 Å (KSHV unchanged 203 / 0.97); literature core 17–278 |
| UL31 | P10215 | BFLF2 | 78.19 | HSV 165 Cα / 1.38 Å (KSHV unchanged 206 / 1.04); literature core 66–318 |
| UL49 | P10233 | UL49 | 54.80 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL18)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10202 was ingested with `pipeline.build_trio` onto BDLF1. The sequence matched the catalog strain-17 FASTA (318 aa, mean Cα pLDDT 81.57). Homolog edges were not changed. BXLF1 was not rebuilt. BDLF1 literature, citations, and the KSHV overlay were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL18 | P10202 | BDLF1 | 81.57 | HSV 141 Cα / 1.68 Å (KSHV 208 / 0.87); literature clamp plus trunk 1–191 and 282–299 |

## HSV-1 ColabFold ingest — 2026-12-31 (UL53)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P68331 was ingested as a single unfitted chain. The sequence matched the catalog strain-17 FASTA (338 aa, mean Cα pLDDT 69.52). Homolog edges were not changed. BXLF1 was not rebuilt. UL53 envelope literature, citations, segments, and the literature annotation badge were kept. UL23 was not touched.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL53 | P68331 | UL53 | 69.52 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL50)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10234 was ingested with `pipeline.build_trio` onto BLLF3. The sequence matched the catalog strain-17 FASTA (371 aa, mean Cα pLDDT 72.61). Homolog edges were not changed. BXLF1 was not rebuilt. BLLF3 literature, citations, dUMP ligand, literature core 4–256, and the KSHV overlay were kept. UL23 was not touched.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL50 | P10234 | BLLF3 | 72.61 | HSV 119 Cα / 1.54 Å (KSHV unchanged 225 / 1.22); literature core 4–256 |

## HSV-1 ColabFold ingest — 2026-12-31 (UL40)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10224 was ingested with `pipeline.build_trio` onto BaRF1. The sequence matched the catalog strain-17 FASTA (340 aa, mean Cα pLDDT 84.43). Homolog edges were not changed. BXLF1 was not rebuilt. BaRF1 literature, citations, segments, and the KSHV overlay were kept. The literature fit-note justification of core 4–275 was kept; the seating sentence now records the UL40 model. The overlay core remains the pLDDT island 4–275. UL23 was not touched.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL40 | P10224 | BaRF1 | 84.43 | HSV 263 Cα / 0.99 Å (KSHV unchanged 272 / 0.69); pLDDT island 4–275 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.


## HSV-1 ColabFold ingest — 2026-12-31 (UL16)

HSV-1 strain-17 ColabFold model P10200 was ingested with `pipeline.build_trio` onto BGLF2. The sequence matched the catalog strain-17 FASTA (373 aa, mean Cα pLDDT 82.77). Homolog edges were not changed. BXLF1 was not rebuilt. BGLF2 literature, citations, and segments were kept. No published BGLF2 crystal or experimental domain cut exists; Hung et al. 2020 N-terminal 1–155 is an interaction window, not a structural overlay cut. The overlay core remains the pLDDT island 7–186. UL23 was not touched. BaRF1 UL40 and BLLF3 UL50 overlays were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL16 | P10200 | BGLF2 | 82.77 | HSV 66 Cα / 1.59 Å (KSHV unchanged 140 / 1.20); pLDDT island 7–186 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (US7)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P06487 was ingested as a single unfitted chain. The sequence matched the catalog strain-17 FASTA (390 aa, mean Cα pLDDT 63.18). Homolog edges were not changed. BXLF1 was not rebuilt. US7 envelope literature, citations, segments, overlay note, and the literature annotation badge were kept. UL23 was not touched. BGLF2 UL16 overlay and the remaining core notes were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| US7 | P06487 | US7 | 63.18 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (US6)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model Q69091 was ingested as a single unfitted chain. The sequence matched the catalog strain-17 FASTA (394 aa, mean Cα pLDDT 67.72). Homolog edges were not changed. BXLF1 was not rebuilt. US6 envelope literature, citations, segments, overlay note, and the literature annotation badge were kept. UL23 was not touched. US7 and the remaining HSV overlays already on main were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| US6 | Q69091 | US6 | 67.72 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL43)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10227 was ingested as a single unfitted chain. The sequence matched the catalog strain-17 FASTA (417 aa, mean Cα pLDDT 43.25). Homolog edges were not changed. BXLF1 was not rebuilt. UL43 literature, citations, segments, overlay note, and the literature annotation badge were kept. UL23 was not touched. US6 and the remaining HSV overlays already on main were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL43 | P10227 | UL43 | 43.25 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (US1)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P04485 was ingested as a single unfitted chain. The sequence matched the catalog strain-17 FASTA (420 aa, mean Cα pLDDT 41.84). Homolog edges were not changed. BXLF1 was not rebuilt. US1 literature, citations, segments, overlay note, and the literature annotation badge were kept. UL23 was not touched. UL43 and the remaining HSV overlays already on main were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| US1 | P04485 | US1 | 41.84 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL38)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P32888 was ingested onto BORF1. The sequence matched the catalog strain-17 FASTA (465 aa, mean Cα pLDDT 68.05). Homolog edges were not changed. BXLF1 was not rebuilt. BORF1 literature, citations, segments, overlay note, literature core 89–228, KSHV overlay, and the literature annotation badge were kept. UL23 was not touched. US1 and the remaining HSV overlays already on main were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL38 | P32888 | BORF1 | 68.05 | HSV 55 Cα / 1.21 Å (KSHV unchanged 119 / 0.91); literature core 89–228 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL10)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P04288 was ingested onto BBRF3. The sequence matched the catalog strain-17 FASTA (473 aa, mean Cα pLDDT 71.10). Homolog edges were not changed. BXLF1 was not rebuilt. BBRF3 literature, citations, segments, overlay note, pLDDT island core 114–294, KSHV overlay, and the literature annotation badge were kept. UL23 was not touched. BORF1 UL38, BKRF3/BORF2 ligands, and the remaining HSV overlays already on main were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL10 | P04288 | BBRF3 | 71.10 | HSV 125 Cα / 1.49 Å (KSHV unchanged 181 / 0.57); pLDDT island 114–294 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (US3)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P04413 was ingested as a single unfitted chain. The sequence matched the catalog strain-17 FASTA (481 aa, mean Cα pLDDT 73.04). Homolog edges were not changed. BXLF1 was not rebuilt. US3 literature, citations, segments, overlay note, and the literature annotation badge were kept. UL23 was not touched. UL10, UL38, BKRF3/BORF2 ligands, and the remaining HSV overlays already on main were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| US3 | P04413 | US3 | 73.04 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL42, overlay failed)

**Superseded land note.** This dated pass left the BMRF1 HSV pdb path empty after the failed literature-core overlay. The later unfitted-ribbon land wrote `/structures/BMRF1/homolog_hsv.pdb`. Live BMRF1 still has `fit.hsv` n=0 / RMSD null. Current UL42 state is in **Current status**.

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10226 matched the catalog FASTA (488 aa, mean Cα pLDDT 62.58). Homolog edges were not changed. BXLF1 was not rebuilt. BMRF1 literature core 1–299, KSHV overlay 230 / 1.30, literature segments, citations, function text, and the literature annotation badge were kept. UL23 was not touched. US3, UL10, and the citation fix were kept.

The existing BMRF1 MSA plus iterative 3.5 Å Cα Kabsch on literature core 1–299 did not produce a usable UL42 overlay. The measured iterative fit was 140 Cα / 25.17 Å, with only 1 pair under 3.5 Å. Independent raw-cache checks: window 1–148 gave 95 Cα / 21.84 Å with 0 pairs under 3.5 Å; window 20–148 gave 8 Cα / 1.84 Å; window 50–250 gave 6 Cα / 1.81 Å. Those narrower windows were not substituted for the literature core. The failed transform was discarded. `public/structures/BMRF1/homolog_hsv.pdb` was not written. The BMRF1 HSV pdb path remains empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**. UL42 crystal ligands were not seated.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL42 | P10226 | BMRF1 | 62.58 | overlay failed; literature core 1–299 measured 140 Cα / 25.17 Å with 1 pair under 3.5 Å; HSV pdb path left empty (KSHV unchanged 230 / 1.30). **Superseded.** Current BMRF1 HSV pdb path is in **Current status**. |

## HSV-1 ColabFold ingest — 2026-12-31 (UL41)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10225 was ingested as a single unfitted chain. The sequence matched the catalog strain-17 FASTA (489 aa, mean Cα pLDDT 71.46). Homolog edges were not changed. BXLF1 was not rebuilt. UL41 literature, citations, segments, overlay note, and the literature annotation badge were kept. UL23 was not touched. US3, the citation fix, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL41 | P10225 | UL41 | 71.46 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL48)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P06492 was ingested as a single unfitted chain. The sequence matched the catalog strain-17 FASTA (490 aa, mean Cα pLDDT 71.44). Homolog edges were not changed. BXLF1 was not rebuilt. UL48 literature, citations, segments, and the literature annotation badge were kept. UL23 was not touched. UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL48 | P06492 | UL48 | 71.44 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL44)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10228 was ingested as a single unfitted chain. The sequence matched the catalog strain-17 FASTA (511 aa, mean Cα pLDDT 72.43). Homolog edges were not changed. BXLF1 was not rebuilt. UL44 literature, citations, segments, overlay note, and the literature annotation badge were kept. UL23 was not touched. UL41, UL48, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL44 | P10228 | UL44 | 72.43 | no homolog fit (HSV singleton) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL54)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10238 was ingested onto BMLF1. The sequence matched the catalog strain-17 FASTA (512 aa, mean Cα pLDDT 64.55). Homolog edges were not changed. BXLF1 was not rebuilt. BMLF1 literature, citations, segments, function text, literature core 207–478, KSHV overlay 218 / 1.45, labeled KSHV ORF57 zinc from 5ZB1, and the literature annotation badge were kept. UL23 was not touched. UL44, UL48, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BMLF1 MSA plus iterative 3.5 Å Cα Kabsch on literature core 207–478 produced a usable UL54 overlay: 92 Cα / 2.12 Å, with 92 pairs under 3.5 Å. The literature core was not replaced. `public/structures/BMLF1/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL54 | P10238 | BMLF1 | 64.55 | HSV 92 Cα / 2.12 Å (KSHV unchanged 218 / 1.45); literature core 207–478 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL13)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P04290 was ingested onto BGLF4. The sequence matched the catalog strain-17 FASTA (518 aa, mean Cα pLDDT 77.80). Homolog edges were not changed. BXLF1 was not rebuilt. BGLF4 literature, citations, segments, function text, pLDDT-island core 37–425, KSHV overlay 330 / 1.16, and the literature annotation badge were kept. UL23 was not touched. UL54, UL44, UL48, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**. BGLF4 / ORF36 / UL13 still have no experimental complex, so no nucleotide ligand was added.

The existing BGLF4 MSA plus iterative 3.5 Å Cα Kabsch on pLDDT-island core 37–425 produced a usable UL13 overlay: 162 Cα / 1.51 Å, with 162 pairs under 3.5 Å. The 37–425 window was not replaced. `public/structures/BGLF4/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL13 | P04290 | BGLF4 | 77.80 | HSV 162 Cα / 1.51 Å (KSHV unchanged 330 / 1.16); pLDDT island 37–425 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (US8)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P04488 was ingested as a single unfitted unique chain. The sequence matched the catalog strain-17 FASTA (550 aa, mean Cα pLDDT 64.86). Homolog edges were not changed. BXLF1 was not rebuilt. US8 literature, citations, segments, function text, overlay note, and the literature annotation badge were kept. UL23 was not touched. UL13, UL54, UL44, UL48, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**. No homolog overlay was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| US8 | P04488 | US8 | 64.86 | no homolog fit (HSV singleton, unfitted unique chain) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL25)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10209 was ingested onto BVRF1. The sequence matched the catalog strain-17 FASTA (580 aa, mean Cα pLDDT 73.52). Homolog edges were not changed. BXLF1 was not rebuilt. BVRF1 literature, citations, segments, function text, literature core 1–570, KSHV overlay 386 / 1.21, and the literature annotation badge were kept. 2F5U was not seated. 6CGR UL25 remains unseated. UL23 was not touched. US8, UL13, UL54, UL44, UL48, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BVRF1 MSA plus iterative 3.5 Å Cα Kabsch on literature core 1–570 produced a usable UL25 overlay: 260 Cα / 1.66 Å, with 260 pairs under 3.5 Å. The literature core was not replaced. `public/structures/BVRF1/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL25 | P10209 | BVRF1 | 73.52 | HSV 260 Cα / 1.66 Å (KSHV unchanged 386 / 1.21); literature core 1–570 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL32)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10216 was ingested onto BFLF1. The sequence matched the catalog strain-17 FASTA (596 aa, mean Cα pLDDT 81.99). Homolog edges were not changed. BXLF1 was not rebuilt. BFLF1 literature, citations, segments, function text, literature core 42–525, KSHV overlay 393 / 1.11, labeled zinc from 6XFA, and the literature annotation badge were kept. UL23 was not touched. UL25, US8, UL13, UL54, UL44, UL48, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BFLF1 MSA plus iterative 3.5 Å Cα Kabsch on literature core 42–525 produced a usable UL32 overlay: 291 Cα / 1.69 Å, with 291 pairs under 3.5 Å. The literature core was not replaced. `public/structures/BFLF1/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL32 | P10216 | BFLF1 | 81.99 | HSV 291 Cα / 1.69 Å (KSHV unchanged 393 / 1.11); literature core 42–525 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL12)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P04294 was ingested onto BGLF5. The sequence matched the catalog strain-17 FASTA (626 aa, mean Cα pLDDT 70.84). Homolog edges were not changed. BXLF1 was not rebuilt. BGLF5 literature, citations, segments, function text, literature core 7–466, KSHV overlay 409 / 1.23, and the literature annotation badge were kept. UL23 was not touched. UL32, UL25, US8, UL13, UL54, UL44, UL48, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BGLF5 MSA plus iterative 3.5 Å Cα Kabsch on literature core 7–466 produced a usable UL12 overlay: 257 Cα / 1.38 Å, with 257 pairs under 3.5 Å. The literature core was not replaced. `public/structures/BGLF5/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL12 | P04294 | BGLF5 | 70.84 | HSV 257 Cα / 1.38 Å (KSHV unchanged 409 / 1.23); literature core 7–466 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL26)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10210 was ingested onto BVRF2. The sequence matched the catalog strain-17 FASTA (635 aa, mean Cα pLDDT 55.16). Homolog edges were not changed. BXLF1 was not rebuilt. BVRF2 literature, citations, segments, function text, literature core 1–235, KSHV overlay 210 / 1.20, ISP ligand from 1O6E, and the literature annotation badge were kept. UL23 was not touched. UL12, UL32, UL25, US8, UL13, UL54, UL44, UL48, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BVRF2 MSA plus iterative 3.5 Å Cα Kabsch on literature core 1–235 produced a usable UL26 overlay: 181 Cα / 1.47 Å, with 181 pairs under 3.5 Å. The literature core was not replaced. `public/structures/BVRF2/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL26 | P10210 | BVRF2 | 55.16 | HSV 181 Cα / 1.47 Å (KSHV unchanged 210 / 1.20); literature core 1–235 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL6)

**Superseded land note.** This dated pass fitted UL6 on literature core 253–515 with clip 285–432 omitted (KSHV 84 / 1.35, HSV 73 / 0.75). The later BBRF1 portal-core refit moved the live core to 7BQT modeled envelope 18–571 (KSHV 345 / 1.11, HSV 304 / 1.56). Current BBRF1 numbers are in the opening overlay table and **Current status**.

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10190 was ingested onto BBRF1. The sequence matched the catalog strain-17 FASTA (676 aa, mean Cα pLDDT 70.71). Homolog edges were not changed. BXLF1 was not rebuilt. BBRF1 literature, citations, segments, function text, literature core 253–515, KSHV overlay 84 / 1.35, and the literature annotation badge were kept. Clip 285–432 stayed omitted from the Kabsch fit, matching the current BBRF1 core method. UL23 was not touched. UL26, UL12, UL32, UL25, US8, UL13, UL54, UL44, UL48, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BBRF1 MSA plus iterative 3.5 Å Cα Kabsch on literature core 253–515, with clip 285–432 omitted, produced a usable UL6 overlay: 73 Cα / 0.75 Å, with 73 pairs under 3.5 Å. The literature core was not replaced. `public/structures/BBRF1/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL6 | P10190 | BBRF1 | 70.71 | HSV 73 Cα / 0.75 Å (KSHV unchanged 84 / 1.35); literature core 253–515, clip 285–432 omitted |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL47)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10231 was ingested as a single unfitted unique chain. The sequence matched the catalog strain-17 FASTA (693 aa, mean Cα pLDDT 73.26). Homolog edges were not changed. BXLF1 was not rebuilt. UL47 literature, citations, segments, function text, and the literature annotation badge were kept. UL23 was not touched. UL6, UL26, UL12, UL32, UL25, US8, UL13, UL54, UL44, UL48, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**. No homolog overlay was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL47 | P10231 | UL47 | 73.26 | no homolog fit (HSV singleton, unfitted unique chain) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL46)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10230 was ingested as a single unfitted unique chain. The sequence matched the catalog strain-17 FASTA (718 aa, mean Cα pLDDT 62.04). Homolog edges were not changed. BXLF1 was not rebuilt. UL46 literature, citations, segments, function text, and the literature annotation badge were kept. UL23 was not touched. UL6, UL26, UL12, UL32, UL25, UL17, US8, UL13, UL54, UL44, UL48, UL47, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**. No homolog overlay was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL46 | P10230 | UL46 | 62.04 | no homolog fit (HSV singleton, unfitted unique chain) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL15)

HSV-1 strain-17 ColabFold model P04295 was ingested onto BGRF1. The sequence matched the catalog strain-17 FASTA (735 aa, mean Cα pLDDT 69.09). Homolog edges were not changed. BXLF1 was not rebuilt. BGRF1 literature, citations, segments, function text, pLDDT-island core 524–628, KSHV overlay 105 / 0.40, and the literature annotation badge were kept. HSV-1 Yang et al. 2020 UL15 domains were not copied onto BGRF1. UL23 was not touched. UL46, UL17, UL6, UL26, UL12, UL32, UL25, US8, UL13, UL54, UL44, UL48, UL47, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BGRF1 MSA plus iterative 3.5 Å Cα Kabsch on pLDDT island 524–628 produced a usable UL15 overlay: 91 Cα / 1.04 Å, with 91 pairs under 3.5 Å. The island was not replaced. `public/structures/BGRF1/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL15 | P04295 | BGRF1 | 69.09 | HSV 91 Cα / 1.04 Å (KSHV unchanged 105 / 0.40); pLDDT island 524–628 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL8)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10192 was ingested onto BBLF2 as an unfitted homolog ribbon. The sequence matched the catalog strain-17 FASTA (750 aa, mean Cα pLDDT 86.24). Homolog edges were not changed. BXLF1 was not rebuilt. BBLF2 literature, citations, segments, function text, and the literature annotation badge were kept. No shared published core was found, so UL8 was not Kabsch-overlaid onto BBLF2. `fit` remains null and `hasCore` remains false. The KSHV ORF40 chain stays unfitted. UL23 was not touched. The BDLF1 clamp-plus-trunk refit, ORF74 and BKRF2 literature, BDLF2 segments, BBRF1, UL15, UL46, UL17, UL6, UL26, UL12, UL32, UL25, US8, UL13, UL54, UL44, UL48, UL47, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**. `public/structures/BBLF2/homolog_hsv.pdb` was written with all 750 Cα.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL8 | P10192 | BBLF2 | 86.24 | none (no shared published core; unfitted homolog ribbon) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL28)

HSV-1 strain-17 ColabFold model P10212 was ingested onto BALF3. The sequence matched the catalog strain-17 FASTA (785 aa, mean Cα pLDDT 76.4). Homolog edges were not changed. BXLF1 was not rebuilt. BALF3 literature, citations, segments, function text, pLDDT-island core 543–636, KSHV overlay 90 / 0.52, and the literature annotation badge were kept. HSV-1 Yang et al. 2020 UL28 domains were not copied onto BALF3. UL23 was not touched. UL8, BDLF1, ORF74, BKRF2, BDLF2, BBRF1, UL15, UL46, UL17, UL6, UL26, UL12, UL32, UL25, US8, UL13, UL54, UL44, UL48, UL47, UL41, US3, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BALF3 MSA plus iterative 3.5 Å Cα Kabsch on pLDDT island 543–636 produced a usable UL28 overlay: 88 Cα / 1.24 Å, with 88 pairs under 3.5 Å. The island was not replaced. `public/structures/BALF3/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL28 | P10212 | BALF3 | 76.4 | HSV 88 Cα / 1.24 Å (KSHV unchanged 90 / 0.52); pLDDT island 543–636 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## Singleton crystal cores — 2026-12-31

Unique chains stay unfitted. Overlay coordinates were not recomputed. Published crystal cuts replaced leftover pLDDT islands on three singletons. `hasCore` stays false. BXLF1, US1, and UL43 were not touched. EBNA1 was not overlaid on ORF73.

| Trio | Previous core | New core | Source | Overlay |
| --- | --- | --- | --- | --- |
| BZLF1 | 163–233 pLDDT island | 175–236 | Petosa et al. 2006 / PDB 5SZX Cα 175–236 | none |
| BZLF2 | 88–222 pLDDT island | 86–221 | Mullen et al. 2002 / PDB 1KG0 Cα 86–221 | none |
| ORF71 | 3–122 pLDDT island | 1–188 | Briggs et al. 2017 / PDB 5LDE construct 1–188 | none |

Remaining overlay pLDDT islands with no EBV experimental cut were left unchanged: BALF3 543–636 (KSHV 90 / 0.52, HSV 88 / 1.24), BBRF3 114–294 (KSHV 181 / 0.57), BGRF1 524–628 (KSHV 105 / 0.40, HSV 91 / 1.04), BGLF2 7–186 (KSHV 140 / 1.20, HSV 66 / 1.59), BOLF1 836–936 (KSHV 83 / 1.50), BXRF1 104–196 (KSHV 86 / 1.05, HSV 62 / 1.22), BGLF4 37–425 (KSHV 330 / 1.16), BaRF1 4–275 (KSHV 272 / 0.69, HSV 263 / 0.99). **Superseded.** BALF3, BGRF1, and BOLF1 are no longer pLDDT islands; live cores are in **Current status**. HSV homolog crystal cuts were not copied onto those EBV chains.

## Current status — 2026-12-31

Verified from `public/data/catalog.json` and `public/data/trios/*.json` on this tree.

- Catalog: 250 genes (EBV 92, KSHV 85, HSV-1 73), 171 trios. Every trio has non-empty segment function text.
- Trio annotation badges: 165 `literature`, 6 `uniprot`. Uniprot-badged trios: BWRF1_A0ACM8RH28, BWRF1_A0ACM8RH29, BWRF1_A0ACM8RH30, BWRF1_A0ACM8RH31, BWRF1_A0ACM8RH32, BWRF1_A0ACM8RH33.
- Catalog gene annotation badges: 244 `literature`, 6 `uniprot` (the same six BWRF1 duplicate ids).
- Primary segment confidence: 896 `literature`, 208 `predicted`, 283 `uniprot` (1387 segments). `segmentsByPriority` confidence: 608 `literature`, 83 `predicted`, 145 `uniprot` (836 segments on 39 trios). A literature trio badge does not mean every section is a literature cut.
- Locked BXLF1: KSHV 263 / 0.93 and HSV 170 / 1.44. Ligands: thymidine (1KIM) and ADP (1VTK). Trio JSON SHA256 `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 and ORF73/LANA are not overlaid.
- Overlay cores whose live `fit.note` still says the current window is a pLDDT island: BBRF3 114–294 (KSHV 181 / 0.57, HSV 125 / 1.49), BGLF2 7–186 (KSHV 140 / 1.20, HSV 66 / 1.59), BGLF4 37–425 (KSHV 330 / 1.16, HSV 162 / 1.51), BXRF1 104–196 (KSHV 86 / 1.05, HSV 62 / 1.22), BaRF1 4–275 (KSHV 272 / 0.69, HSV 263 / 0.99). BALF3 is no longer an island: live core is homolog-map envelope 2–679 (KSHV 495 / 1.37, HSV 430 / 1.79). BOLF1 is no longer an island: live core is homolog-map envelope 18–544 (KSHV 236 / 2.00, HSV 44 / 2.07). BGRF1 is no longer an island: live core is homolog-map envelope 24–685 (KSHV 338 / 1.81, HSV 262 / 1.25). The previous BALF3 543–636, BOLF1 836–936, and BGRF1 524–628 windows are recorded in the fit notes as the earlier pLDDT islands.
- Ligands now on main, with PDB ids from the trio JSON (43 seated toggles on 24 trios): BALF2 zinc/ssDNA (9BYP) plus labeled HSV UL29 zinc/ssDNA (28OV), BARF1 CSF-1 (3UEZ), BBLF4 labeled HSV UL5 DNA (9NQP), BBRF2 BSRF1 (6LQO), BFLF1 zinc (6XFA), BFLF2 zinc (7T7I), BHRF1 Bak (2XPX) / Bid (7P33) / Puma (7P9W), BKRF3 Ugi (2J8X) / SAUGI (6LYJ) plus labeled KSHV ORF46 DNA (5NNU) / SAUGI (6LYV) plus labeled HSV UL2 uracil (1UDH) / DNA trinucleotide (1LAU) / SAUGI (5AYS) / p56 (4L5N), BLLF1 CR2 (8SM0), BLLF3 dUMP (2BSY) / imino-dUTP (2BT1), BMLF1 labeled KSHV ORF57 zinc (5ZB1) plus labeled HSV UL54 zinc (4YXP), BORF2 APOBEC3Bctd (7RW6), BVRF2 ISP (1O6E), BXLF1 thymidine (1KIM) / ADP (1VTK), BZLF1 DNA (2C9N), BZLF2 HLA-DR1 (1KG0), EBNA1 DNA (1B3T) / fragment QX4 (6VH6), K3 zinc (1VYX), ORF16 Bid (7QTW) / Puma (7QTX), ORF70 dUMP (5H39) / raltitrexed (5H3A), ORF71 IKKγ stapled peptide (5LDE) / IKKγ NEMO fragment (3CL3), ORF73 LBS1 DNA (4UZB), ORF74 CXCL1 (8K4O), vIRF-1 DNA (4HLY).
- HSV-1 strain-17 models landed: 73 of 73 catalog HSV genes. The proteome model set has the strain-17 models that ColabFold produced. US3, UL41, UL48, UL44, US8, UL47, UL46, UL9, RS1, and RL2 remain unfitted unique chains. BBLF2 / ORF40 / UL8 remains unfitted: no shared published core was found, and the strain-17 UL8 model is shown as an unfitted homolog ribbon. BFRF3 / ORF65 / UL35 remains unfitted: no shared globular core, and the strain-17 UL35 ColabFold 1.6.3 model P10219 is shown as an unfitted homolog ribbon. UL42 strain-17 model P10226 is landed on BMRF1 as an unfitted homolog ribbon because the literature-core overlay failed. UL36 strain-17 model P10220 is landed on BPLF1 as a literature-core overlay on BPLF1 41–258 (HSV 105 Cα / 1.35 Å) after full-length AlphaFold DB BPLF1 and ORF64 models replaced the previous fragment chains. RL2 mean Cα pLDDT 37.58 and UL36 mean Cα pLDDT 43.23 are recorded as measured; those low-confidence models were kept.
- Published BMRF1 / UL42 windows were measured on tip `14d5d693` and not landed. Live core remains EBV 1–299. KSHV overlay remains 230 Cα / 1.30 Å. HSV remains unfitted. Pipeline cutoff remains iterative 3.5 Å. Baseline HSV on 1–299: 140 Cα / 25.17 Å, 1 pair under 3.5 Å. Murayama CTD 159–299: HSV seeded 11 Cα / 0.93 Å remnant, median CTD distance 25.23 Å, unseeded 97 / 31.22 with 0 pairs under 3.5 Å; KSHV 103 / 1.22. Zuccola UL42 29–319 mapped through the existing MSA onto EBV 2–215, not pasted onto BMRF1: HSV 140 / 25.17 Å, 1 pair under 3.5 Å; KSHV 181 / 1.34.

HSV protein `pdb` path is non-empty on these trios. Source is taken from the trio `sources` string, `fit.note`, `overlayNote`, annotation markdown, or an existing ingest table in this file when that record names ColabFold, AlphaFold DB, or the locked TK overlay. If none of those name a source, the cell reads `source not recorded in trio JSON`.

| Trio | HSV gene | PDB | Source if recorded |
| --- | --- | --- | --- |
| BALF2 | UL29 | `/structures/BALF2/homolog_hsv.pdb` | ColabFold |
| BALF3 | UL28 | `/structures/BALF3/homolog_hsv.pdb` | ColabFold |
| BALF4 | UL27 | `/structures/BALF4/homolog_hsv.pdb` | ColabFold |
| BALF5 | UL30 | `/structures/BALF5/homolog_hsv.pdb` | ColabFold |
| BBLF1 | UL11 | `/structures/BBLF1/homolog_hsv.pdb` | ColabFold |
| BBLF2 | UL8 | `/structures/BBLF2/homolog_hsv.pdb` | ColabFold |
| BBLF4 | UL5 | `/structures/BBLF4/homolog_hsv.pdb` | ColabFold |
| BBRF1 | UL6 | `/structures/BBRF1/homolog_hsv.pdb` | ColabFold |
| BBRF2 | UL7 | `/structures/BBRF2/homolog_hsv.pdb` | ColabFold |
| BBRF3 | UL10 | `/structures/BBRF3/homolog_hsv.pdb` | ColabFold |
| BDLF1 | UL18 | `/structures/BDLF1/homolog_hsv.pdb` | ColabFold |
| BFLF1 | UL32 | `/structures/BFLF1/homolog_hsv.pdb` | ColabFold |
| BFLF2 | UL31 | `/structures/BFLF2/homolog_hsv.pdb` | ColabFold |
| BFRF1 | UL34 | `/structures/BFRF1/homolog_hsv.pdb` | ColabFold |
| BFRF1A | UL33 | `/structures/BFRF1A/homolog_hsv.pdb` | ColabFold |
| BFRF3 | UL35 | `/structures/BFRF3/homolog_hsv.pdb` | ColabFold, unfitted ribbon |
| BGLF1 | UL17 | `/structures/BGLF1/homolog_hsv.pdb` | ColabFold |
| BGRF1 | UL15 | `/structures/BGRF1/homolog_hsv.pdb` | ColabFold |
| BGLF2 | UL16 | `/structures/BGLF2/homolog_hsv.pdb` | ColabFold |
| BGLF4 | UL13 | `/structures/BGLF4/homolog_hsv.pdb` | ColabFold |
| BGLF5 | UL12 | `/structures/BGLF5/homolog_hsv.pdb` | ColabFold |
| BKRF2 | UL1 | `/structures/BKRF2/homolog_hsv.pdb` | ColabFold |
| BKRF3 | UL2 | `/structures/BKRF3/homolog_hsv.pdb` | ColabFold |
| BLLF3 | UL50 | `/structures/BLLF3/homolog_hsv.pdb` | ColabFold |
| BMLF1 | UL54 | `/structures/BMLF1/homolog_hsv.pdb` | ColabFold |
| BOLF1 | UL37 | `/structures/BOLF1/homolog_hsv.pdb` | ColabFold |
| BPLF1 | UL36 | `/structures/BPLF1/homolog_hsv.pdb` | ColabFold, literature-core overlay |
| BSLF1 | UL52 | `/structures/BSLF1/homolog_hsv.pdb` | ColabFold |
| BVRF1 | UL25 | `/structures/BVRF1/homolog_hsv.pdb` | ColabFold |
| BVRF2 | UL26 | `/structures/BVRF2/homolog_hsv.pdb` | ColabFold |
| BLRF1 | UL49.5 | `/structures/BLRF1/homolog_hsv.pdb` | ColabFold |
| BORF1 | UL38 | `/structures/BORF1/homolog_hsv.pdb` | ColabFold |
| BORF2 | UL39 | `/structures/BORF2/homolog_hsv.pdb` | ColabFold |
| BXLF1 | UL23 | `/structures/BXLF1/homolog_hsv.pdb` | locked TK overlay (AlphaFold / Viro3D) |
| BXLF2 | UL22 | `/structures/BXLF2/homolog_hsv.pdb` | ColabFold |
| BXRF1 | UL24 | `/structures/BXRF1/homolog_hsv.pdb` | ColabFold |
| BaRF1 | UL40 | `/structures/BaRF1/homolog_hsv.pdb` | ColabFold |
| BcLF1 | UL19 | `/structures/BcLF1/homolog_hsv.pdb` | ColabFold |
| BMRF1 | UL42 | `/structures/BMRF1/homolog_hsv.pdb` | ColabFold, unfitted ribbon |
| RL1 | RL1 | `/structures/RL1/priority.pdb` | ColabFold |
| RL2 | RL2 | `/structures/RL2/priority.pdb` | ColabFold |
| RS1 | RS1 | `/structures/RS1/priority.pdb` | ColabFold |
| UL14 | UL14 | `/structures/UL14/priority.pdb` | ColabFold |
| UL20 | UL20 | `/structures/UL20/priority.pdb` | ColabFold |
| UL21 | UL21 | `/structures/UL21/priority.pdb` | AlphaFold DB |
| UL41 | UL41 | `/structures/UL41/priority.pdb` | ColabFold |
| UL3 | UL3 | `/structures/UL3/priority.pdb` | ColabFold |
| UL4 | UL4 | `/structures/UL4/priority.pdb` | ColabFold |
| UL43 | UL43 | `/structures/UL43/priority.pdb` | ColabFold |
| UL44 | UL44 | `/structures/UL44/priority.pdb` | ColabFold |
| UL45 | UL45 | `/structures/UL45/priority.pdb` | ColabFold |
| UL46 | UL46 | `/structures/UL46/priority.pdb` | ColabFold |
| UL47 | UL47 | `/structures/UL47/priority.pdb` | ColabFold |
| UL48 | UL48 | `/structures/UL48/priority.pdb` | ColabFold |
| UL49 | UL49 | `/structures/UL49/priority.pdb` | ColabFold |
| UL9 | UL9 | `/structures/UL9/priority.pdb` | ColabFold |
| UL51 | UL51 | `/structures/UL51/priority.pdb` | ColabFold |
| UL53 | UL53 | `/structures/UL53/priority.pdb` | ColabFold |
| UL55 | UL55 | `/structures/UL55/priority.pdb` | ColabFold |
| UL56 | UL56 | `/structures/UL56/priority.pdb` | ColabFold |
| US1 | US1 | `/structures/US1/priority.pdb` | ColabFold |
| US10 | US10 | `/structures/US10/priority.pdb` | AlphaFold DB |
| US11 | US11 | `/structures/US11/priority.pdb` | ColabFold |
| US12 | US12 | `/structures/US12/priority.pdb` | ColabFold |
| US2 | US2 | `/structures/US2/priority.pdb` | ColabFold |
| US3 | US3 | `/structures/US3/priority.pdb` | ColabFold |
| US4 | US4 | `/structures/US4/priority.pdb` | ColabFold |
| US5 | US5 | `/structures/US5/priority.pdb` | ColabFold |
| US6 | US6 | `/structures/US6/priority.pdb` | ColabFold |
| US7 | US7 | `/structures/US7/priority.pdb` | ColabFold |
| US8 | US8 | `/structures/US8/priority.pdb` | ColabFold |
| US8.5 | US8.5 | `/structures/US8.5/priority.pdb` | ColabFold |
| US9 | US9 | `/structures/US9/priority.pdb` | ColabFold |

HSV genes whose trio HSV `pdb` path is still empty: none.

## Experimental ligand seating — 2026-12-31

Crystal and cryo-EM ligands were seated only from verified complexes of the catalog accession, or from an explicitly labeled homolog complex whose coordinates could be transformed with the existing overlay chain. Overlay protein coordinates were not recomputed. Annotations were not rewritten. Locked BXLF1 thymidine (1KIM) and ADP (1VTK) were left unchanged. US1, UL43, and the BZLF1 / BZLF2 / ORF71 crystal cores were left unchanged.

| Trio | Ligand | PDB | Transform |
| --- | --- | --- | --- |
| BKRF3 | Ugi | 2J8X chain B | EBV crystal Cα onto priority chain; n=226, RMSD 0.82 Å; core 25–255 |
| BKRF3 | SAUGI | 6LYJ chain C | EBV crystal Cα onto priority chain; n=225, RMSD 0.73 Å; core 25–255 |
| BKRF3 | ORF46 DNA | 5NNU chains S/T | KSHV homolog complex; crystal numbering −3 versus F5HFA1; Cα onto overlay KSHV chain; n=224, RMSD 0.72 Å |
| BKRF3 | ORF46 SAUGI | 6LYV chain B | KSHV homolog complex; crystal numbering +17 versus F5HFA1; Cα onto overlay KSHV chain; n=225, RMSD 0.78 Å |
| BORF2 | APOBEC3Bctd | 7RW6 chain B | EBV cryo-EM Cα 6–730 onto priority chain; n=620, RMSD 0.89 Å |

These poses are experimental complexes, not docked poses. **Superseded.** HSV-1 UL2 crystal ligands were not seated: that HSV chain is still missing from the overlay. Live BKRF3 has the strain-17 UL2 model and labeled HSV UL2 ligands 1UDH, 1LAU, 5AYS, and 4L5N. Current ligand seating is in **Current status**. HSV-1 UL30 crystal ligands were not seated in the overlay land. **Superseded.** HSV-1 UL5 crystal ligands were not seated. Live BBLF4 seats labeled HSV UL5 DNA from 9NQP. Current ligand seating is in **Current status**. HSV-1 UL8 crystal ligands were not seated: the strain-17 UL8 chain is now on BBLF2 as an unfitted homolog ribbon, and no shared published core was found. UL42 crystal ligands were not seated: the strain-17 UL42 chain is on BMRF1 as an unfitted homolog ribbon, and the literature-core overlay failed. BGLF4 / ORF36 / UL13 still have no experimental complex, so no nucleotide toggle was added.

## Overlay cores and remaining ligands — 2026-12-31

Remaining overlay windows whose `fit.note` still keeps a pLDDT island were rechecked against papers and RCSB. No published EBV domain or construct cut was found for BALF3, BBRF3, BGLF2, BGLF4, BGRF1, BOLF1, BXRF1, or BaRF1, so those islands were left unchanged. **Superseded.** BALF3, BGRF1, and BOLF1 are no longer pLDDT islands; live cores are in **Current status**. HSV homolog crystal cuts were not copied onto those EBV chains. Unique proteins stayed single-chain. BMRF1 remains the Murayama 2009 crystal core 1–299; PDB 2Z0L is apo, and chloride was not seated. BMRF1 HSV overlay coordinates and HSV fit numbers were not changed.

| Trio | Ligand | PDB | Transform |
| --- | --- | --- | --- |
| BHRF1 | Bid BH3 | 7P33 chain G | EBV crystal Cα onto priority chain; n=150, RMSD 0.83 Å |
| BHRF1 | Puma BH3 | 7P9W chain B | EBV crystal Cα onto priority chain; n=152, RMSD 0.79 Å |
| BLLF3 | imino-dUTP + Mg | 2BT1 | EBV crystal Cα onto priority chain; n=243, RMSD 0.80 Å |
| EBNA1 | DNA | 1B3T chains C/D | EBV crystal Cα onto priority chain; n=118, RMSD 1.02 Å |
| BZLF1 | DNA | 2C9N chains A/B | EBV crystal Cα onto priority chain; n=54, RMSD 1.69 Å |
| ORF73 | LBS1 DNA | 4UZB chains C/D | mutant LANA DBD; numbering −33 versus Q9QR71; n=126, RMSD 0.70 Å |
| BARF1 | CSF-1 | 3UEZ chains E–H | EBV crystal Cα onto priority chain; n=172, RMSD 1.15 Å |
| BBRF2 | BSRF1 | 6LQO chain H | EBV crystal Cα onto priority chain; n=254, RMSD 0.85 Å |
| ORF74 | CXCL1 | 8K4O chain F | KSHV crystal Cα onto priority chain; n=243, RMSD 1.93 Å |
| BLLF1 | CR2 | 8SM0 chain C | EBV crystal Cα onto priority chain; n=138, RMSD 2.11 Å |
| BMLF1 | ORF57 zinc | 5ZB1 | labeled KSHV homolog; Cα onto overlay KSHV chain; n=233, RMSD 0.40 Å |

These poses are experimental complexes, not docked poses. Rejected complexes include AG876 BORF2 10VX/10KX, BCRF1 1Y6M because the AlphaFold chain did not superpose on the crystal, BKRF4 7VCL because only eight BKRF4 residues are modeled, vCCL2 4RWS because crystal W28 is C, BILF1 7JHJ because the map is P0DXP0 rather than catalog P0DXO9, antibody and glycan poses, and HSV ligands whose HSV chains are still missing. **Superseded.** Current HSV paths are in **Current status**. Locked BXLF1 coordinates and ligands were not changed. EBNA1 was not overlaid on ORF73.

## Next

1. Literature cores are already recorded in trio `fit.note` for several overlays, including polymerase BALF5, MCP BcLF1, and gB BALF4. Remaining overlay windows whose live notes still say the current window is a pLDDT island: BGLF4 (CHPK) 37–425, BaRF1 4–275, BGLF2 7–186, BXRF1 104–196, and BBRF3 114–294. BALF3 is no longer an island; live core is homolog-map envelope 2–679. BGRF1 is no longer an island; live core is homolog-map envelope 24–685.
2. HSV-1 strain-17 models are landed for 73 of 73 catalog HSV genes. UL42 left the empty-PDB list as an unfitted BMRF1 ribbon; the literature-core overlay failed. UL36 left the empty-PDB list as a BPLF1 literature-core overlay on 41–258 after the full-length BPLF1 and ORF64 models were landed. RS1 is landed as an unfitted unique chain. RL2 is landed as an unfitted unique chain. UL19 is landed on BcLF1 as a literature-core overlay. UL2 is landed on BKRF3 as a literature-core overlay. UL39 is landed on BORF2 as a literature-core overlay. The proteome model set has the strain-17 models that ColabFold produced.
3. Function sentences are already present on all 171 trios. Further literature refinement is annotation work, not this pipeline.

## BVRF1 CATC core refit — 2026-12-31

The BVRF1 overlay core was moved from full-length 1–570 to EBV 10–93. Liu et al. 2020 and Li et al. 2020 DBREF lists 1–570, but deposited Cα is only the N-terminal CATC fragment: 7BQX chains G/K Cα 10–93 and 20–87; 6W2D chains w/x Cα 35–102. Li et al. 2020 names the upper-copy modeled span 10–93. HSV-1 UL25 2F5U is catalog P10209, DBREF 134–580, modeled Cα 134–577 with gaps, and was not seated. The existing BVRF1 MSA plus iterative 3.5 Å Cα Kabsch on 10–93 produced KSHV ORF19 64 Cα / 1.05 Å and HSV-1 UL25 37 Cα / 1.51 Å. Previous 1–570 fits were KSHV 386 / 1.21 and HSV 260 / 1.66. Literature segments, function text, annotation badge, and empty ligands were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## BGLF1 CATC core refit and UL17 ingest — 2026-12-31

The BGLF1 overlay core was moved from full-length 1–507 to the EBV residues with deposited Cα on Li et al. 2020 PDB 7BQX chain C. That chain has 346 Cα, envelope 1–504, and unmodeled gaps 39–41, 106–107, 128–263, 318–331, and 413–415. Residues 505–507 are absent. DBREF lists 1–507. The Kabsch fit uses the deposited modeled set and omits those gaps, the same way BBRF1 omits unmodeled clip 285–432. 1–504 is the envelope, not a fully modeled chain. Li et al. 2020 named domain pieces 1–125, 275–288, 289–315, 333–396, and 397–504 were not used: the HSV-1 UL17 fit on that union was 237 Cα / 19.43 Å. The existing BGLF1 MSA plus iterative 3.5 Å Cα Kabsch on the 7BQX chain C modeled set produced KSHV ORF32 196 Cα / 2.17 Å and HSV-1 UL17 68 Cα / 1.16 Å. Previous 1–507 fits were KSHV 169 / 1.77 and HSV n=0 because no strain-17 model was seated. HSV-1 UL17 6CGR/6ODM chains are not catalog P10201 and were not seated. HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10201 was ingested (703 aa, mean Cα pLDDT 73.29). Literature segments, function text, annotation badge, and empty ligands were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## BBRF1 portal core refit — 2026-12-31

The BBRF1 overlay core was moved from stem plus clip plus β-hairpin 253–515 to the EBV residues with deposited Cα on Li et al. 2020 PDB 7BQT chain A. That chain has 405 Cα, envelope 18–571, modeled segments 18–92, 96–287, and 434–571, and unmodeled gaps 93–95 and 288–433. Residues 1–17 and 572–613 are absent. Crown 572–577 is not modeled. DBREF lists 1–613. The previous clip omission 285–432 did not match the deposit: residues 285–287 have Cα and residue 433 has no Cα. The Kabsch fit uses the deposited modeled set and omits those gaps. 18–571 is the envelope, not a fully modeled chain. Contiguous 18–571, paper crown through 577, GD1 6RVR/6RVS, and HSV-1 UL6 9OP4/9OP5/9OP8/9OPB/9OPC/9OPV chains were not used. Those 9OP* chains map to H9E912, not catalog P10190. The existing BBRF1 MSA plus iterative 3.5 Å Cα Kabsch on the 7BQT chain A modeled set produced KSHV ORF43 345 Cα / 1.11 Å and HSV-1 UL6 304 Cα / 1.56 Å. Previous 253–515 fits with clip 285–432 omitted were KSHV 84 / 1.35 and HSV 73 / 0.75. The landed HSV-1 UL6 ColabFold model P10190 was kept. Literature segments, function text, annotation badge, and empty ligands were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BFRF3 was not overlaid. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## BDLF1 clamp-plus-trunk core refit — 2026-12-31

The BDLF1 overlay core was moved from Liu et al. 2020 clamp plus trunk N-segment 1–191 to clamp plus trunk 1–191 and 282–299. Liu et al. 2020 names trunk as 90–191 and 282–299. Embracing arm 192–281 is the conformer-variable domain and stayed outside the Kabsch fit. Full-chain 1–299 was not used. Liu 6W2D BDLF1 chains k/m/p/r have 299 Cα, continuous 1–299; DBREF lists 1–301; residues 300–301 are absent and were not added to the core. Catalog and trio `fit.core` still store `[1, 191]` because the schema is one contiguous pair; the note records that the Kabsch set is 1–191 and 282–299, not 1–299. The existing BDLF1 MSA plus iterative 3.5 Å Cα Kabsch on 1–191 and 282–299 produced KSHV ORF26 208 Cα / 0.87 Å and HSV-1 UL18 141 Cα / 1.68 Å. Previous 1–191 fits were KSHV 190 / 0.89 and HSV 134 / 1.61. HSV-1 UL18 6CGR Tri2 maps to G8H8D9, not catalog P10202, and was not copied. The landed UL18 ColabFold model was kept. Literature segments, function text, citations, annotation badge, and empty ligands were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BALF2 remains NTD 9–981. BORF1 remains Liu trunk 89–228. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## BFLF1 modeled-core refit — 2026-12-31

The BFLF1 overlay core was moved from the Didychuk et al. 2021 DBREF chain 42–525 to the EBV residues with deposited Cα on PDB 6XFA. Chains A–J each have 406 Cα. Author numbering is UniProt minus 41. Author envelope 3–484 equals UniProt 44–525. UniProt modeled segments are 44–220, 282–304, and 320–525. Unmodeled gaps are 221–281 and 305–319. UniProt 42–43 have no Cα. DBREF lists 42–525. The Kabsch fit uses the deposited modeled set and omits those gaps, matching the BBRF1 and BGLF1 lands. Catalog, trio `fit.core`, and `pipeline/homologs.py` store the envelope `[44, 525]` because the schema is one contiguous pair; the fit note records that 44–525 is the envelope, not a fully modeled chain, and that the gaps are omitted. Contiguous 42–525 and contiguous 44–525 were not used as the Kabsch set. The existing BFLF1 MSA plus iterative 3.5 Å Cα Kabsch on the 6XFA modeled set produced KSHV ORF68 388 Cα / 1.10 Å and HSV-1 UL32 289 Cα / 1.69 Å. Previous 42–525 fits were KSHV 393 / 1.11 and HSV 291 / 1.69. The landed HSV-1 UL32 ColabFold model P10216 was kept. Priority PDB and zinc from 6XFA were not rewritten. Literature segments, function text, annotation badge, and the zinc ligand were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BFLF2, BFRF1, BBRF2, and BOLF1 were not refit. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL22)

HSV-1 strain-17 ColabFold model P06477 was ingested onto BXLF2. The sequence matched the catalog strain-17 FASTA (838 aa, mean Cα pLDDT 77.18). Homolog edges were not changed. BXLF1 was not rebuilt. BXLF2 literature, citations, segments, function text, Matsuura et al. 2010 3PHF modeled ectodomain core 20–672, KSHV overlay 447 / 1.86, and the literature annotation badge were kept. HSV-1 UL22 residue numbers and domain cuts were not copied onto EBV BXLF2. Residues 1–19 and 673–706 stayed outside the fit. 3PHF still has no deposited ligand. UL23 was not touched. BFLF1, UL28, BDLF1, BBRF1, UL8, ligand PDBs, and the UL42 overlay-failure note were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BXLF2 MSA plus iterative 3.5 Å Cα Kabsch on literature core 20–672 produced a usable UL22 overlay: 172 Cα / 1.69 Å, with 172 pairs under 3.5 Å. The core span was not replaced. `public/structures/BXLF2/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL22 | P06477 | BXLF2 | 77.18 | HSV 172 Cα / 1.69 Å (KSHV unchanged 447 / 1.86); 3PHF ectodomain 20–672 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## BFLF2 modeled-core refit — 2026-12-31

The BFLF2 overlay core was moved from the Thorsen et al. 2022 DBREF / construct chain 66–318 to the EBV residues with deposited Cα on PDB 7T7I chain D. Chain D has 242 Cα, continuous 77–318, with no internal gaps. Author numbering equals catalog P0CK47. Residues 66–76 have no Cα on any 7T7I BFLF2 chain. DBREF lists 66–318. Chain H has 241 Cα (78–318), chain B 239 Cα (78–316), chain F 208 Cα, and chain J 203 Cα. The union of the five chains equals chain D and does not add residues. Catalog, trio `fit.core`, and `pipeline/homologs.py` store `[77, 318]`. The existing BFLF2 MSA plus iterative 3.5 Å Cα Kabsch on the chain D modeled set produced KSHV ORF69 206 Cα / 1.04 Å and HSV-1 UL31 165 Cα / 1.38 Å. Previous 66–318 fits were KSHV 206 / 1.04 and HSV 165 / 1.38. Residues 66–76 were already outside the iterative 3.5 Å core. The landed HSV-1 UL31 ColabFold model P10215 was kept. Priority PDB and zinc from 7T7I were not rewritten. Literature segments, function text, annotation badge, and the zinc ligand were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BFLF1 remains 6XFA envelope 44–525 with gaps 221–281 and 305–319 omitted from Kabsch. BXLF2 remains 3PHF ectodomain 20–672 with HSV UL22 172 Cα / 1.69 Å. BFRF1, BBRF2, and BOLF1 were not refit. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## BFRF1 modeled-core refit — 2026-12-31

The BFRF1 overlay core was moved from the Thorsen et al. 2022 DBREF / soluble NEC2 construct span 1–195 to the modeled NEC2 span on the complete 7T7I chains. Chains A, C, E, and G each have 194 Cα, continuous 1–194. Residue 195 is in the DBREF/construct and has no deposited Cα on any 7T7I BFRF1 chain. Author numbering equals catalog P03185. Chain I has 153 Cα (4–191) with gaps and was not used as the Kabsch set. 6T3Z is a fusion construct and was not used. Catalog, trio `fit.core`, and `pipeline/homologs.py` store `[1, 194]`. TM 316–333 stays outside the fit. The existing BFRF1 MSA plus iterative 3.5 Å Cα Kabsch on 1–194 produced KSHV ORF67 157 Cα / 1.21 Å and HSV-1 UL34 76 Cα / 1.40 Å. Previous 1–195 fits were KSHV 157 / 1.21 and HSV 76 / 1.40. Residue 195 was already outside the iterative 3.5 Å core. The landed HSV-1 UL34 ColabFold model was kept. Priority PDB was not rewritten. Homolog overlay PDBs were rewritten from the 1–194 fit; coordinates were unchanged because the Kabsch transform matched the previous land. Literature segments, function text, annotation badge, and empty ligands were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BFLF2 remains 7T7I chain D modeled span 77–318 with KSHV 206 / 1.04 and HSV 165 / 1.38. BFLF1 remains 6XFA envelope 44–525. BXLF2 remains 3PHF ectodomain 20–672 with HSV UL22 172 Cα / 1.69 Å. BBRF2 and BOLF1 were not refit. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL9)

HSV-1 strain-17 ColabFold model P10193 was ingested as a single unfitted unique chain. The sequence matched the catalog strain-17 FASTA (851 aa, mean Cα pLDDT 78.14). Homolog edges were not changed. BXLF1 was not rebuilt. UL9 literature, citations, segments, function text, overlay note, and the literature annotation badge were kept. UL23 was not touched. BFRF1 remains modeled NEC2 span 1–194. BFLF2 remains 7T7I chain D modeled span 77–318. BXLF2 remains 3PHF ectodomain 20–672 with HSV UL22 172 Cα / 1.69 Å. No EBV or KSHV overlay was written. `fit` remains null and `hasCore` remains false.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL9 | P10193 | UL9 | 78.14 | no homolog fit (HSV singleton, unfitted unique chain) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## BBRF2 modeled-core refit — 2026-12-31

The BBRF2 overlay core was moved from the He et al. 2020 crystallized construct / DBREF chain 17–278 to the EBV residues with deposited Cα on PDB 6LQN chain A. Chain A has 256 Cα on the UniProt chain, modeled segments 17–173 and 179–277. Unmodeled gap 174–178 was omitted from the Kabsch fit. Residue 278 has no deposited Cα. Author numbering equals catalog P29882 from residue 17. Author 10–16 are expression-tag residues and were not counted. Eight MSE residues were counted as methionine. Sequence match of modeled Cα to catalog P29882 is 256/256. Catalog P29882 is identical to deposit accession K9US56. DBREF lists 17–278. 6LQN is the apo deposit and is the chain that starts at residue 17. 6LQO chains start at 20–23 and do not model 17–19, so 6LQO was not used as the Kabsch set. Catalog, trio `fit.core`, and `pipeline/homologs.py` store the envelope `[17, 277]` because the schema is one contiguous pair; the fit note records that 17–277 is the envelope, not a fully modeled chain, and that gap 174–178 is omitted. Contiguous 17–278 and contiguous 17–277 were not used as the Kabsch set. The existing BBRF2 MSA plus iterative 3.5 Å Cα Kabsch on the 6LQN chain A modeled set produced KSHV ORF42 204 Cα / 1.00 Å and HSV-1 UL7 114 Cα / 1.78 Å. Previous 17–278 fits were KSHV 203 / 0.97 and HSV 114 / 1.78. The landed HSV-1 UL7 ColabFold model P10191 was kept. Priority PDB was not rewritten. BSRF1 ligand coordinates were not rewritten. Literature segments, function text, annotation badge, and the BSRF1 ligand were kept. `annotations/BBRF2.md` was corrected only where it said 6LQN residues 172–178 are missing; the remeasured apo gap is 174–178. `lib/citations.ts` was not edited. UL9 remains an unfitted unique chain with `fit` null and `hasCore` false. BFRF1 remains modeled NEC2 span 1–194. BFLF2 remains 7T7I chain D modeled span 77–318. BFLF1 remains 6XFA envelope 44–525. BXLF2 remains 3PHF ectodomain 20–672 with HSV UL22 172 Cα / 1.69 Å. BOLF1 was not refit. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## HSV-1 ColabFold ingest — 2026-12-31 (UL5)

HSV-1 strain-17 ColabFold model P10189 was ingested onto BBLF4. The sequence matched the catalog strain-17 FASTA (882 aa, mean Cα pLDDT 77.47). Homolog edges were not changed. BXLF1 was not rebuilt. BBLF4 literature, citations, segments, function text, homolog-map core 13–809, KSHV overlay 705 / 1.15, and the literature annotation badge were kept. The core remains the MSA map of HSV-1 UL5 33–882 onto EBV BBLF4 13–809, not an EBV crystal. HSV-1 UL5 residue numbers and domain cuts were not copied onto EBV BBLF4. UL23 was not touched. BBRF2 remains 6LQN envelope 17–277. UL9 remains an unfitted unique chain. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BBLF4 MSA plus iterative 3.5 Å Cα Kabsch on core 13–809 produced a usable UL5 overlay: 604 Cα / 1.42 Å, with 604 pairs under 3.5 Å. The core span was not replaced. `public/structures/BBLF4/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL5 | P10189 | BBLF4 | 77.47 | HSV 604 Cα / 1.42 Å (KSHV unchanged 705 / 1.15); homolog-map core 13–809 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44.

## BOLF1 homolog-map core refit — 2026-12-31

The BOLF1 overlay core was moved from the honest pLDDT island 836–936 to a labeled homolog structure map of HSV-1 UL37N PDB 5VYL. There is no EBV BOLF1 crystal. 5VYL chain A has 502 Cα, envelope 22–575, modeled segments 22–38, 55–312, 340–439, and 449–575, and unmodeled gaps 39–54, 313–339, and 440–448. Catalog P10221 matches every counted Cα (502/502). Those 502 HSV modeled residues were mapped through the existing BOLF1 MSA onto EBV numbering. HSV residue numbers were not copied onto BOLF1. The map produced 418 pairs, EBV envelope 18–544, identity 20.3%. HSV 22 maps to EBV 18; HSV 575 maps to EBV 544. The live island 836–936 does not overlap that mapped span. Copying HSV 22–575 onto BOLF1 as residues 22–575 would be a numbering error and was not done. Catalog, trio `fit.core`, and `pipeline/homologs.py` store the envelope `[18, 544]` because the schema is one contiguous pair; the fit note records that the Kabsch set is the MSA map of 5VYL modeled Cα, not an EBV crystal cut, and that internal unmapped gaps were omitted. Contiguous 18–544 was not used as the Kabsch set. UL37 dI–dIV bounds were not pasted onto BOLF1. The existing BOLF1 MSA plus iterative 3.5 Å Cα Kabsch on the mapped EBV residue set produced KSHV ORF63 236 Cα / 2.00 Å. The previous island fit was KSHV 83 / 1.50. HSV overlay n stays 0 because no strain-17 UL37 model is seated. Priority PDB was not rewritten. The KSHV overlay PDB was rewritten from the mapped-set fit. No HSV overlay PDB was written. Literature segments, function text, and the literature annotation badge were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BaRF1, BALF5, BBLF4, and BBRF2 were not changed. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. README remains 61 of 73; UL37 stays on the empty HSV path list.

## HSV-1 ColabFold ingest — 2026-12-31 (UL27)

HSV-1 strain-17 ColabFold model P10211 was ingested onto BALF4. The sequence matched the catalog strain-17 FASTA (904 aa, mean Cα pLDDT 66.94). Homolog edges were not changed. BXLF1 was not rebuilt. BALF4 literature, citations, segments, function text, Backovic et al. 2009 modeled ectodomain core 42–679, KSHV overlay 344 / 1.35, and the literature annotation badge were kept. HSV-1 UL27 residue numbers and domain cuts were not copied onto EBV BALF4. Unresolved 391–447 still contribute only residues present in both models. UL23 was not touched. BOLF1 remains homolog-map envelope 18–544. BBLF4 remains HSV 604 / 1.42. BARF1, BMLF1, ORF57, and UL54 literature were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BALF4 MSA plus iterative 3.5 Å Cα Kabsch on literature core 42–679 produced a usable UL27 overlay: 317 Cα / 1.59 Å, with 317 pairs under 3.5 Å. The core span was not replaced. `public/structures/BALF4/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL27 | P10211 | BALF4 | 66.94 | HSV 317 Cα / 1.59 Å (KSHV unchanged 344 / 1.35); Backovic ectodomain 42–679 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 62 of 73. UL27 left the empty-PDB list.

## BVRF2 modeled-core refit — 2026-12-31

The BVRF2 overlay core was moved from the Buisson et al. 2002 DBREF / construct span 1–235 to the EBV residues with deposited Cα on PDB 1O6E chain A. Coordinates were read from RCSB mmCIF with gemmi. A residue counts when it has a Cα with occupancy > 0. Catalog P03234 matches author numbering at offset 0. Chain A has 225 Cα, envelope 4–235, modeled segments 4–186 and 194–235. Unmodeled gap 187–193 was omitted from the Kabsch fit. Residues 1–3 have no Cα on either chain. Chain B has 232 Cα, continuous 4–235. Sequence match of modeled Cα to catalog P03234 is exact except engineered R64S on both chains. DBREF lists 1–235. The Kabsch fit uses the chain A modeled set. Catalog, trio `fit.core`, and `pipeline/homologs.py` store the envelope `[4, 235]` because the schema is one contiguous pair; the fit note records that the core is the 1O6E modeled Cα set, not the DBREF construct span, that 4–235 is the envelope, not a fully modeled chain, and that gap 187–193 is omitted. Contiguous 1–235 and contiguous 4–235 were not used as the Kabsch set. The existing BVRF2 MSA plus iterative 3.5 Å Cα Kabsch on the 1O6E chain A modeled set produced KSHV ORF17 208 Cα / 1.19 Å and HSV-1 UL26 180 Cα / 1.47 Å. Previous 1–235 fits were KSHV 210 / 1.20 and HSV 181 / 1.47. The landed HSV-1 UL26 ColabFold model P10210 was kept. Priority PDB was not rewritten. ISP from 1O6E chain A was kept: it is already seated from the experimental complex (Cα RMSD 0.98 Å, n=201) and the homolog overlay transform does not move that EBV-frame pose. Literature segments, function text, annotation badge, and the ISP ligand were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BALF4 remains Backovic ectodomain 42–679 with HSV UL27 317 Cα / 1.59 Å. BOLF1 remains homolog-map envelope 18–544. BBLF4 remains HSV 604 / 1.42. BKRF3 was not refit. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. README remains 62 of 73.

## BKRF3 modeled-core refit — 2026-12-31

The BKRF3 overlay core was moved from the Géoui et al. 2007 crystal construct / DBREF span 25–255 to the EBV residues with deposited Cα on PDB 2J8X chain A. Chain A has 230 Cα, continuous 26–255. Residue 25 is GLY in the DBREF/construct and has no deposited Cα on any 2J8X or 6LYJ BKRF3 chain. 2J8X chain C has 229 Cα (27–255). 6LYJ chains A and B each have 229 Cα (27–255). Author numbering equals catalog P12888. Sequence match of modeled Cα to catalog P12888 is exact on every counted BKRF3 chain. Deposit accessions Q777D9 (2J8X) and Q3KSS2 (6LYJ) are identical to catalog P12888. DBREF on 2J8X lists UniProt 25–255. Catalog, trio `fit.core`, and `pipeline/homologs.py` store `[26, 255]`. The fit note records that the core is the 2J8X modeled Cα set, not the DBREF construct span, and that residue 25 has no Cα. Contiguous 25–255 was not used as the Kabsch set. The existing BKRF3 MSA plus iterative 3.5 Å Cα Kabsch on 26–255 produced KSHV ORF46 226 Cα / 0.56 Å. The previous 25–255 fit was KSHV 226 / 0.56. Residue 25 was already outside the iterative 3.5 Å core. HSV overlay n stays 0 because no strain-17 UL2 model is seated. No UL2 model was invented. Priority PDB was not rewritten. Homolog overlay PDB coordinates were unchanged because the Kabsch transform matched the previous land. Seated Ugi, SAUGI, ORF46 DNA, and ORF46 SAUGI poses remain experimental crystal complexes and were not reseated. Literature segments, function text, annotation badge, and the four ligand toggles were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BALF4 remains Backovic ectodomain 42–679 with HSV UL27 317 Cα / 1.59 Å. BVRF2 remains 1O6E envelope 4–235 with KSHV 208 / 1.19 and HSV 180 / 1.47. BOLF1 remains homolog-map envelope 18–544. BBLF4 remains HSV 604 / 1.42. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. README remains 62 of 73. UL2 stays on the empty HSV path list. EBNA1 was not overlaid on ORF73.

## BALF4 modeled-core refit — 2026-12-31

The BALF4 overlay Kabsch set was moved from contiguous Backovic et al. 2009 ectodomain envelope 42–679 to the EBV residues with deposited Cα on PDB 3FVC chain A. Chain A has 559 Cα, envelope 42–679, modeled segments 42–71, 75–390, 448–543, 550–561, 565–579, and 590–679. Unmodeled gaps 72–74, 391–447, 544–549, 562–564, and 580–589 were omitted from the Kabsch fit. Author numbering equals catalog P03188. Sequence match of modeled Cα to catalog P03188 is 553/559, allowing the six crystal fusion-loop substitutions 112–113 and 193–196. Occupancy on every counted Cα is 1.00. Catalog, trio `fit.core`, and `pipeline/homologs.py` store the envelope `[42, 679]` because the schema is one contiguous pair; the fit note records that 42–679 is the envelope, not a fully modeled chain, and that those five gaps are omitted. Contiguous 42–679 was not used as the Kabsch set. No contiguous replacement window was invented. The existing BALF4 MSA plus iterative 3.5 Å Cα Kabsch on the 3FVC modeled set produced KSHV ORF8 337 Cα / 1.30 Å and HSV-1 UL27 306 Cα / 1.55 Å. Previous contiguous 42–679 fits were KSHV 344 / 1.35 and HSV 317 / 1.59. The landed HSV-1 UL27 strain-17 ColabFold model P10211 was kept (mean Cα pLDDT 66.94). Priority PDB was not rewritten. Homolog overlay PDBs were rewritten from the modeled-set fit. Literature segments, function text, citations, and the literature annotation badge were kept. `annotations/*.md` and `lib/citations.ts` were not edited. BVRF2 remains 1O6E envelope 4–235 with gap 187–193 omitted. BKRF3 remains 2J8X chain A modeled Cα 26–255. UL9, BOLF1, BBLF4, BXLF1, BARF1, and BMLF1 were not changed. BXLF1 was not rebuilt. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. README remains 62 of 73.

## UL9 9VJH DNA rejection — 2026-12-31

PDB 9VJH is a verified strain-17 UL9–DNA complex (Huang et al. 2026, 3.70 Å, catalog P10193 match 770/770, modeled Cα 19–844). The ColabFold monomer does not superpose on the cryo-EM chain: full-chain Cα RMSD 22.93 Å, n=770. A domain-local DNA transform clashes with the seated ribbon. DNA was not left on the ribbon. Apo 9VJI and 9ZGF were not seated. `fit` remains null and `hasCore` remains false. Literature segments, function text, citations, overlay note, sources, and the ColabFold ribbon path were kept. `public/structures/UL9/priority.pdb` was not rewritten. BALF4 overlay files, BKRF3, BVRF2, BSLF1, and locked BXLF1 were not changed. README remains 62 of 73.

## HSV-1 ColabFold ingest — 2026-12-31 (UL52)

HSV-1 strain-17 ColabFold model P10236 was ingested onto BSLF1. The sequence matched the catalog strain-17 FASTA (1058 aa, mean Cα pLDDT 76.06). Homolog edges were not changed. BXLF1 was not rebuilt. BSLF1 literature, citations, segments, function text, homolog-map core 2–835, KSHV overlay 500 / 2.01, and the literature annotation badge were kept. The core remains the MSA map of HSV-1 UL52 15–1045 modeled in PDB 9NQP onto EBV BSLF1 2–835, not an EBV crystal. HSV-1 UL52 residue numbers and domain cuts were not copied onto EBV BSLF1. Residues 1 and 836–874 stayed outside the fit. 9NQP, 9UT5, 9VLQ, and UL52/UL5 ligands were not seated. UL23 was not touched. BALF4 remains 3FVC envelope 42–679. BBLF4 remains HSV 604 / 1.42. UL9 remains an unfitted unique chain with empty ligands after the 9VJH DNA rejection. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BSLF1 MSA plus iterative 3.5 Å Cα Kabsch on core 2–835 produced a usable UL52 overlay: 203 Cα / 2.14 Å, with 203 pairs under 3.5 Å. KSHV on the same core reproduced 500 Cα / 2.01 Å. The core span was not replaced. `public/structures/BSLF1/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL52 | P10236 | BSLF1 | 76.06 | HSV 203 Cα / 2.14 Å (KSHV unchanged 500 / 2.01); homolog-map core 2–835 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 63 of 73. UL52 left the empty-PDB list.

## BBLF4 9VLQ ADP and Mg rejection — 2026-12-31

PDB 9VLQ was remeasured from the RCSB mmCIF with gemmi 0.7.5. The entry is the Wu et al. 2025 HSV-1 helicase–primase cryo-EM complex with ssDNA, ADP, and Mg, DOI 10.1038/s41421-025-00855-4, PMID 41372195. mmCIF resolution is 3.40 Å; the paper reports 3.47 Å. Organism is Human alphaherpesvirus 1 strain 17. UL5 is chain A, UniProt P10189. Catalog P10189 matches modeled Cα 759/759. Modeled Cα envelope is 31–882, with unmodeled gaps 296–312, 538–540, and 586–658. ADP and Mg sit on chain A. The DNA entity is a 44-mer with only 5 nt modeled. 9VLQ is a verified experimental complex of catalog strain-17 UL5, but it is not an EBV or KSHV crystal.

The seated BBLF4 HSV overlay is the strain-17 UL5 ColabFold model. Kabsch of the 759 experimental UL5 Cα onto that overlay gave n=759, Cα RMSD 8.87 Å. Other seated ligand transforms on main are 0.40–2.99 Å. The 5 Å cutoff is exceeded, so ADP and Mg were not written. After that transform, ADP clashes with the overlay ribbon (minimum atom distance 0.61 Å to Asn342 ND2; 10 atom pairs under 1.5 Å) and Leu37 Cα is 15.04 Å from ADP. Overlay coordinates were not rewritten. DNA, pritelivir, and amenamevir were not seated. BBLF4 core remains `[13, 809]`, KSHV 705 / 1.15, HSV 604 / 1.42. `ligands` remains empty. Literature segments, function text, and the literature annotation badge were kept. UL9 files were not rewritten. BALF4, BSLF1, and locked BXLF1 were not changed. README remains 63 of 73.

## BZLF2 1KG0 HLA-DR1 seat — 2026-12-31

PDB 1KG0 was remeasured from the RCSB mmCIF with gemmi 0.7.5. The entry is the Mullen et al. 2002 X-ray gp42–HLA-DR1 complex, 2.65 Å, DOI 10.1016/S1097-2765(02)00465-3, PMID 11864610. Chain C is gp42, UniProt P03205, organism Human herpesvirus 4 strain GD1. The deposit gene field is blank; the UniProt accession is catalog BZLF2. Chain C has 136 Cα, continuous 86–221, no gaps, occupancy 1.00. Modeled Cα match catalog P03205 136/136. HLA-DR1 α chain A (P01903) has 180 Cα, continuous author 3–182. HLA-DR1 β chain B (P04229) has 188 Cα, continuous author 3–190. HA peptide chain D has 13 Cα, author 306–318. Apo 3FD4 has gp42 chains only and was not seated. Antibody complexes 5W0K and 6C5V were not seated.

The seated BZLF2 ribbon `public/structures/BZLF2/priority.pdb` was not rewritten. Kabsch of 1KG0 chain C Cα 86–221 onto that ribbon used the same single Cα superposition as the other seated ligands. Superposition n=136, Cα RMSD 3.87 Å. That RMSD is under the 5 Å rejection cut. HLA-contact residues 104–107 and 220 deviate 0.53–1.07 Å. After the transform, 61 of 67 crystal HLA atoms that contact gp42 remain within 5 Å of the priority ribbon, and HLA still sits on the Y107 / R220 face. The 3.87 Å RMSD is carried by gp42 N-terminal residues 86–93 and loop 170–172, not by a displaced HLA body. HLA-DR1 chains A/B and the HA peptide chain D were transformed by that frame and written to `public/structures/BZLF2/hla-dr1.pdb`. The pose is labeled the Mullen et al. 2002 experimental crystal partner, not a docked pose. Core `[86, 221]`, literature segments, function text, citations, and `annotations/BZLF2.md` were kept. UL9 remains unseated after the 9VJH DNA rejection. BSLF1 UL52 overlay files, BBLF4 ADP/Mg rejection, BALF4, and locked BXLF1 were not changed. README remains 63 of 73. EBNA1 was not overlaid on ORF73.

## HSV-1 ColabFold ingest — 2026-12-31 (UL37)

HSV-1 strain-17 ColabFold model P10221 was ingested onto BOLF1. The sequence matched the catalog strain-17 FASTA (1123 aa, mean Cα pLDDT 72.00). Homolog edges were not changed. BXLF1 was not rebuilt. BOLF1 literature, citations, segments, function text, homolog-map envelope 18–544, KSHV overlay 236 / 2.00, and the literature annotation badge were kept. The core remains the MSA map of HSV-1 UL37N modeled Cα from PDB 5VYL onto EBV BOLF1 18–544, not an EBV crystal. The Kabsch set remains that mapped set; contiguous 18–544 was not substituted. HSV-1 UL37 residue numbers and domain cuts were not copied onto EBV BOLF1. The C-terminus stayed outside the fit. 5VYL and UL37 ligands were not seated. UL23 was not touched. BSLF1 remains homolog-map core 2–835. BBLF4 remains HSV 604 / 1.42. UL9 remains an unfitted unique chain with empty ligands after the 9VJH DNA rejection. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BOLF1 MSA plus iterative 3.5 Å Cα Kabsch on the mapped 5VYL set produced a usable UL37 overlay: 44 Cα / 2.07 Å, with 44 pairs under 3.5 Å. Paired Cα on that mapped set: 418. KSHV on the same mapped set reproduced 236 Cα / 2.00 Å. A diagnostic contiguous 18–544 fit was 43 Cα / 2.02 Å for HSV and 294 Cα / 2.02 Å for KSHV; that contiguous window was not used, because it would change the live KSHV overlay. The core span was not replaced. `public/structures/BOLF1/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL37 | P10221 | BOLF1 | 72.00 | HSV 44 Cα / 2.07 Å (KSHV unchanged 236 / 2.00); homolog-map envelope 18–544 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 64 of 73. UL37 left the empty-PDB list.

## HSV-1 ColabFold ingest — 2026-12-31 (UL29)

HSV-1 strain-17 ColabFold model P04296 was ingested onto BALF2. The sequence matched the catalog strain-17 FASTA (1196 aa, mean Cα pLDDT 72.80). Homolog edges were not changed. BXLF1 was not rebuilt. BALF2 literature, citations, segments, function text, Tolun/Nicholls NTD core 9–981, KSHV overlay 876 / 1.10, zinc and ssDNA from 9BYP, and the literature annotation badge were kept. CTD 988–1090 and tail 1091–1128 stayed outside the fit. The previous 9–351 window was a pLDDT island and was not used. HSV-1 UL29 residue numbers and domain cuts were not copied onto EBV BALF2. UL29 ligands were not seated. UL23 was not touched. BOLF1 remains homolog-map envelope 18–544. BALF3 and BBRF3 literature segments were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BALF2 MSA plus iterative 3.5 Å Cα Kabsch on live core 9–981 produced a usable UL29 overlay: 612 Cα / 1.74 Å, with 612 pairs under 3.5 Å. Paired Cα on that core: 926. KSHV on the same core reproduced 876 Cα / 1.10 Å. A diagnostic old-island 9–351 fit was HSV 225 Cα / 1.31 Å and KSHV 309 Cα / 0.87 Å; that island was not used. A diagnostic CTD 988–1090 fit was HSV 67 Cα / 1.35 Å; the CTD stayed outside the live NTD core. The core span was not replaced. `public/structures/BALF2/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL29 | P04296 | BALF2 | 72.80 | HSV 612 Cα / 1.74 Å (KSHV unchanged 876 / 1.10); Tolun/Nicholls NTD 9–981 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 65 of 73. UL29 left the empty-PDB list.

## HSV ligand recheck — 2026-12-31

RCSB UniProt search covered the catalog accessions. HSV crystal ligands were seated only when the deposit matched the catalog strain-17 protein, the HSV overlay was already on main, and the experimental chain-to-overlay Cα transform stayed under 5 Å. Overlay coordinates were not rewritten. `catalog.json`, locked BXLF1, and `annotations/*.md` were not edited. BBLF4, BaRF1, BBLF2, and BSLF1 were not given ligand files.

| Trio | Ligand | PDB | Transform |
| --- | --- | --- | --- |
| BALF2 | HSV UL29 zinc | 28OV chain B | HSV crystal Cα onto overlay HSV chain; n=1014, RMSD 2.45 Å |
| BALF2 | HSV UL29 oriS* DNA | 28OV chain D | same HSV transform; 12 nt, each with P and C1′ |
| BMLF1 | HSV UL54 zinc | 4YXP chain A | HSV crystal Cα onto overlay HSV chain; n=268, RMSD 1.45 Å |

These poses are experimental, not docked, and are labeled as HSV crystal poses in the overlay frame. EBV BALF2 zinc and ssDNA from 9BYP, and KSHV ORF57 zinc from 5ZB1, were kept. 9RU1 and 9RUY match catalog UL29 but the overlay transform is 21.06 Å and 20.71 Å, so those ssDNA poses were not seated. UL9 28OW DNA transform is 4.82 Å and clashes with the ColabFold ribbon, so UL9 DNA stayed unseated. US6 3U82 nectin-1 was not seated: the US6 note already treats nectin-1 as a receptor chain, not a ligand toggle, and the transformed receptor clashes with the full-length ribbon. 9ZLY UL32, 4ZXS UL34, and 6T5A UL7 each have a catalog sequence mismatch, so those complexes were not seated. BGRF1 6M5U ADP transform is 19.89 Å. BALF3 6M5U transform is 10.02 Å. BFLF2 4ZXS transform is 8.05 Å. BALF4 UL27 deposits are glycan or antibody complexes. BXLF2 2LQY is an NMR peptide. BOLF1 5VYL has no non-glycan ligand. BGLF4 / ORF36 / UL13 still have no experimental complex.

## HSV-1 ColabFold ingest — 2026-12-31 (UL30)

HSV-1 strain-17 ColabFold model P04293 was ingested onto BALF5. The sequence matched the catalog strain-17 FASTA (1235 aa, mean Cα pLDDT 80.22). Homolog edges were not changed. BXLF1 was not rebuilt. BALF5 literature, citations, segments, function text, literature core 88–1013, KSHV overlay 870 / 1.12, and the literature annotation badge were kept. The core remains the MSA map of HSV-1 UL30 NH2-terminal domain through the thumb. The previous 179–417 window was a pLDDT island and was not used. HSV-1 UL30 residue numbers and domain cuts were not copied onto EBV BALF5. Pre-NH2 residues 1–87 stayed outside the fit. UL30 crystal ligands were not seated. Candidate complexes noticed and left unseated: 7LUF PNU-183792; 8OJ* / 9EN* KOS; 9JA3 strain 17 DNA + acyclovir triphosphate. UL23 was not touched. BALF2 HSV ligands, BBLF2 literature, UL23/ORF21 catalog badges, BALF3 island 543–636, and BGRF1 map 24–685 were kept. BMRF1 HSV pdb path stays empty. **Superseded.** Current BMRF1 HSV pdb path is in **Current status**.

The existing BALF5 MSA plus iterative 3.5 Å Cα Kabsch on live literature core 88–1013 produced a usable UL30 overlay: 710 Cα / 1.54 Å, with 710 pairs under 3.5 Å. Paired Cα on that core: 912. KSHV on the same core reproduced 870 Cα / 1.12 Å. A diagnostic old-island 179–417 fit was HSV 212 Cα / 1.33 Å; that island was not used. The core span was not replaced. `public/structures/BALF5/homolog_hsv.pdb` was written.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL30 | P04293 | BALF5 | 80.22 | HSV 710 Cα / 1.54 Å (KSHV unchanged 870 / 1.12); literature core 88–1013 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 66 of 73. UL30 left the empty-PDB list. UL42 was still empty at that land.

## Helicase–primase ligand recheck — 2026-12-31

RCSB UniProt and full-text search covered BBLF4 / ORF44 / UL5, BSLF1 / ORF56 / UL52, and BBLF2 / ORF40 / UL8. Catalog EBV and KSHV accessions have no current PDB. HSV ligands were seated only when the deposit matched the catalog strain-17 protein, the experimental chain-to-overlay Cα transform stayed under 5 Å, and the transformed pose did not clash with the HSV overlay ribbon. Overlay coordinates were not rewritten. `catalog.json`, locked BXLF1, BALF5, `annotations/*.md`, and literature function text were not edited. BBLF4 `sources` gained one sentence for the seated DNA.

| Trio | Ligand | PDB | Transform |
| --- | --- | --- | --- |
| BBLF4 | HSV UL5 forked DNA | 9NQP chain D | HSV cryo-EM UL5 Cα onto overlay HSV chain; n=797, RMSD 4.43 Å; 7 modeled nt, each with P and C1′ |

This pose is experimental, not docked, and is labeled as an HSV cryo-EM pose in the overlay frame. The 9NQP DNA entity is a 43-mer; only the 7 modeled nucleotides were written. After the transform, DNA minimum distance to the UL5 overlay is 2.06 Å, and 99 of 113 crystal contacts remain within 5 Å of the overlay. 9NQP pritelivir uses the same 4.43 Å transform and clashes with the overlay ribbon (minimum 0.96 Å to Lys356 O), so it was not seated. 9NN2 amenamevir transform is 3.95 Å and clashes (minimum 0.91 Å). 9NNP DNA transform is 3.83 Å and clashes (minimum 0.58 Å). Prior 9VLQ rejection remains: ADP+Mg transform is 8.87 Å and ADP clashes (minimum 0.61 Å).

BSLF1 UL52 overlays of the full helicase–primase complexes stay above 5 Å: 9NQP 9.62 Å, 9VLQ 11.32 Å, 9UT5 7.68 Å. Zinc, DNA, pritelivir, amenamevir, and IM-250 were not seated on BSLF1. Rigid UL52 fragments 9NDA / 9NDQ / 9NDZ transform at 1.29–1.33 Å but those coordinates contain no ligand. 9NEB and 9NEE UL52 chains have catalog sequence mismatches.

BBLF2 / UL8 remains an unfitted homolog ribbon with no shared published core. Experimental UL8 coordinates are not in the displayed ColabFold frame (9NQP untransformed RMSD 388.70 Å). A Kabsch of experimental UL8 onto that ribbon was not invented to seat a ligand. Strain R-15 deposits 9YC9 / 9YCP / 9YCT / 9YCV, non-catalog 9NTD / 9NRL / 9NX8, and 9VLQ UL8 G8HBC1 were rejected. 9UT* deposits do not name strain 17.

Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 was not overlaid on ORF73. BALF5 UL30 overlay files were kept.

## HSV-1 ColabFold ingest — 2026-12-31 (UL42, unfitted ribbon)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10226 matched the catalog FASTA, the BMRF1 trio HSV sequence, and `pipeline/work/BMRF1/seqs.fasta` (488 aa, chain A residues 1–488 contiguous, mean Cα pLDDT 62.58). Homolog edges were not changed. BXLF1 was not rebuilt. BMRF1 literature core 1–299, KSHV overlay 230 / 1.30, literature segments, citations, function text, and the literature annotation badge were kept. UL23 was not touched. BALF2 HSV ligands, BALF5 UL30 overlay, and BBLF4 9NQP DNA were kept.

The existing BMRF1 MSA plus iterative 3.5 Å Cα Kabsch on literature core 1–299 was remeasured from the verified cache. The literature core still did not produce a usable UL42 overlay: 140 Cα / 25.17 Å, with 1 pair under 3.5 Å. Paired Cα on that core: 244. Core identity 30/244 (12.3%). KSHV on the same core reproduced 230 Cα / 1.30 Å. The literature core was not replaced. The failed transform was discarded. No overlay transform was invented.

`public/structures/BMRF1/homolog_hsv.pdb` was written from the cached model with coordinates unchanged (max Cα delta 0). `fit.hsv` remains n=0 / RMSD null. `hasCore` remains true from the KSHV overlay. The displayed HSV chain is the unfitted homolog ribbon. UL42 crystal ligands were not seated.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL42 | P10226 | BMRF1 | 62.58 | overlay failed; literature core 1–299 measured 140 Cα / 25.17 Å with 1 pair under 3.5 Å; unfitted ribbon landed (KSHV unchanged 230 / 1.30) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. **Superseded.** Landed count is 67 of 73. UL42 left the empty-PDB list. The literature-core overlay failed. Live HSV land is in **Current status**.

## HSV-1 ColabFold ingest — 2026-12-31 (RS1)

HSV-1 strain-17 ColabFold model P08392 was ingested as a single unfitted unique chain. The sequence matched the catalog strain-17 FASTA (1298 aa, mean Cα pLDDT 54.43). ICP4 is largely disordered. Mean Cα pLDDT 54.43 is recorded as measured. Homolog edges were not changed. BXLF1 was not rebuilt. RS1 literature, citations, segments, function text, and the literature annotation badge were kept. UL23 was not touched. BBLF4 remains HSV UL5 9NQP DNA seated. BALF2 HSV ligands remain seated. BALF5 remains the UL30 overlay 710 / 1.54. UL42 remains the unfitted BMRF1 ribbon. No EBV or KSHV overlay was written. `fit` remains null and `hasCore` remains false. DNA from 5MHJ and 5MHK was not seated. `annotations/RS1.md` was not edited.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| RS1 | P08392 | RS1 | 54.43 | no homolog fit (HSV singleton, unfitted unique chain) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 68 of 73. RS1 left the empty-PDB list. UL42 remains the unfitted BMRF1 ribbon.

## HSV-1 ColabFold ingest — 2026-12-31 (UL19)

HSV-1 strain-17 ColabFold rank-001 model P06491 matched the catalog UL19 sequence, the BcLF1 trio HSV sequence, and `pipeline/work/BcLF1/seqs.fasta` (1374 aa, chain A residues 1–1374 contiguous, mean Cα pLDDT 66.04). Homolog edges were not changed. BXLF1 was not rebuilt. BcLF1 literature core 484–1042 (Liu et al. 2020 upper domain), KSHV overlay 553 / 0.69, literature segments, citations, function text, and the literature annotation badge were kept. The previous 849–1077 pLDDT island was not restored. UL23 was not touched. UL42 remains the unfitted BMRF1 ribbon. RS1 remains the unfitted unique chain. SEO files and citation repairs on main were kept.

The existing BcLF1 MSA plus iterative 3.5 Å Cα Kabsch on literature core 484–1042 produced HSV 305 Cα / 1.27 Å. Paired Cα on that core: 528. KSHV on the same core reproduced 553 Cα / 0.69 Å. The literature core was not replaced.

`public/structures/BcLF1/homolog_hsv.pdb` was written from the transformed cache. MODEL/ENDMDL were stripped; all 1374 Cα, B-factors, and transformed coordinates were kept. UL19 ligands were not seated. 1NO7 is an apo upper-domain crystal, and 6CGR maps to G8HBD2 rather than catalog P06491.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL19 | P06491 | BcLF1 | 66.04 | HSV 305 Cα / 1.27 Å (KSHV unchanged 553 / 0.69); literature core 484–1042 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 69 of 73. UL19 left the empty-PDB list. UL42 remains the unfitted BMRF1 ribbon.

## HSV-1 ColabFold ingest — 2026-12-31 (UL2)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10186 matched the catalog UL2 sequence, the BKRF3 trio HSV sequence, and `pipeline/work/BKRF3/seqs.fasta` (334 aa, chain A residues 1–334 contiguous, mean Cα pLDDT 77.97). Homolog edges were not changed. BXLF1 was not rebuilt. BKRF3 literature core 26–255 (Géoui et al. 2007 PDB 2J8X chain A modeled Cα), KSHV overlay 226 / 0.56, literature segments, citations, function text, and the literature annotation badge were kept. The previous pLDDT island was not restored. HSV-1 UL2 residue numbers were not copied onto EBV BKRF3. UL23 was not touched. UL42 remains the unfitted BMRF1 ribbon. RS1 remains the unfitted unique chain. UL19 remains the BcLF1 overlay. Citation repairs on main were kept. UL39 was not ingested.

The existing BKRF3 MSA plus iterative 3.5 Å Cα Kabsch on literature core 26–255 produced HSV 199 Cα / 1.16 Å. Paired Cα on that core: 217. KSHV on the same core reproduced 226 Cα / 0.56 Å. The literature core was not replaced.

`public/structures/BKRF3/homolog_hsv.pdb` was written from the transformed cache. MODEL/ENDMDL were stripped; all 334 Cα, B-factors, and transformed coordinates were kept. Already seated EBV Ugi (2J8X), EBV SAUGI (6LYJ), KSHV DNA (5NNU), and KSHV SAUGI (6LYV) were not moved.

Labeled HSV-1 UL2 crystal ligands were seated after catalog sequence match, overlay transform under 5 Å, and no severe clash with the overlay ribbon: uracil from 1UDH (n=228, RMSD 0.77 Å), DNA trinucleotide from 1LAU (n=228, RMSD 0.79 Å), SAUGI from 5AYS chain D (n=228, RMSD 0.51 Å), and p56 dimer from 4L5N chains C/D (n=229, RMSD 0.67 Å). 1UDI Ugi was not seated: transform 0.59 Å, but the pose clashes with the overlay ribbon (minimum 0.40 Å). 2C53 / 2C56 are D178N/H300N mutants and were not seated. Sulfate, glycerol, and acetate were not seated.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL2 | P10186 | BKRF3 | 77.97 | HSV 199 Cα / 1.16 Å (KSHV unchanged 226 / 0.56); literature core 26–255 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 70 of 73. UL2 left the empty-PDB list. UL42 remains the unfitted BMRF1 ribbon.

## HSV-1 ColabFold ingest — 2026-12-31 (UL39)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P08543 matched the catalog UL39 sequence, the BORF2 trio HSV sequence, and `pipeline/work/BORF2/seqs.fasta` (1137 aa, chain A residues 1–1137 contiguous, mean Cα pLDDT 71.44). Homolog edges were not changed. BXLF1 was not rebuilt. BORF2 literature core 6–730 (Shaban et al. 2022 / 7RW6 modeled span), KSHV overlay 648 / 0.87, literature segments, citations, function text, and the literature annotation badge were kept. The previous 62–422 pLDDT island was not restored. HSV-1 UL39 residue numbers were not copied onto EBV BORF2. UL23 was not touched. UL42 remains the unfitted BMRF1 ribbon. RS1 remains the unfitted unique chain. UL19 remains the BcLF1 overlay. UL2 remains the BKRF3 overlay. Citation repairs on main were kept.

The existing BORF2 MSA plus iterative 3.5 Å Cα Kabsch on literature core 6–730 produced HSV 576 Cα / 1.24 Å. Paired Cα on that core: 675. KSHV on the same core reproduced 648 Cα / 0.87 Å. The literature core was not replaced.

`public/structures/BORF2/homolog_hsv.pdb` was written from the transformed cache. MODEL/ENDMDL were stripped; all 1137 Cα, B-factors, and transformed coordinates were kept. Already seated APOBEC3Bctd from 7RW6 was not moved. No verified strain-17 UL39 experimental complex was found, so no HSV ligand was seated. BORF2–A3B from 7RW6 was not seated onto UL39.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL39 | P08543 | BORF2 | 71.44 | HSV 576 Cα / 1.24 Å (KSHV unchanged 648 / 0.87); literature core 6–730 |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 71 of 73. UL39 left the empty-PDB list. UL42 remains the unfitted BMRF1 ribbon.

## HSV-1 ColabFold ingest — 2026-12-31 (RL2)

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P08393 was ingested as a single unfitted unique chain. The sequence matched the catalog strain-17 FASTA, the RL2 trio HSV sequence, and `pipeline/work/RL2/seqs.fasta` (775 aa, chain A residues 1–775 contiguous, mean Cα pLDDT 37.58). ICP0 is largely disordered. Mean Cα pLDDT 37.58 is recorded as measured; the model was kept. Homolog edges were not changed. BXLF1 was not rebuilt. RL2 literature, citations, segments, function text, and the literature annotation badge were kept. UL23 was not touched. UL42 remains the unfitted BMRF1 ribbon. RS1 remains the unfitted unique chain. UL19 remains the BcLF1 overlay. UL2 remains the BKRF3 overlay. UL39 remains the BORF2 overlay. No EBV or KSHV overlay was written. `fit` remains null and `hasCore` remains false. Peptide complexes 4WPH, 4WPI, 5C56, and 6JXU–6JXX were not seated: those experimental chains are short ICP0 peptides, not the full-length ColabFold chain, and seating USP7 or SUMO1 would require inventing a transform. `annotations/RL2.md` was not edited.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| RL2 | P08393 | RL2 | 37.58 | no homolog fit (HSV singleton, unfitted unique chain) |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 72 of 73. RL2 left the empty-PDB list. UL42 remains the unfitted BMRF1 ribbon.

## HSV-1 ColabFold ingest — 2026-12-31 (UL36)

**Superseded land note.** This dated pass recorded a failed literature-core overlay on the previous fragment BPLF1 and ORF64 models (`fit.hsv` n=0, `hasCore` false, HSV 138 Cα / 39.13 Å). The later full-length land replaced those displayed chains and recorded a successful overlay on BPLF1 41–258. Live BPLF1 `fit.hsv` is 105 / 1.35 and `hasCore` is true. Current UL36 state is in **Current status** and in **Full-length BPLF1, ORF64, and LMP2 models**.

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10220 was ingested onto BPLF1. The sequence matched the catalog strain-17 FASTA, live UniProt P10220, the BPLF1 trio HSV sequence, `pipeline/work/BPLF1/seqs.fasta`, and the existing MSA (3164 aa, chain A residues 1–3164 contiguous, mean Cα pLDDT 43.23). Rank-001 log pLDDT 43.2 and pTM 0.408. The model was kept despite modest confidence. Homolog edges were not changed. BXLF1 was not rebuilt. BPLF1 literature core 41–258 (UniProt peptidase C76 domain, Whitehurst et al. 2009; not a crystal cut), literature segments, citations, function text, and the literature annotation badge were kept. HSV-1 UL36 residue numbers were not copied onto EBV BPLF1. UL23 was not touched. UL42 remains the unfitted BMRF1 ribbon. RS1 remains the unfitted unique chain. RL2 remains the unfitted unique chain. UL19 remains the BcLF1 overlay. UL2 remains the BKRF3 overlay. UL39 remains the BORF2 overlay. KSHV ORF64 was not rewritten and remains in its AlphaFold frame. **Superseded.** Displayed ORF64 is now the full-length AlphaFold DB chain; current overlay is in **Current status**.

The existing BPLF1 MSA plus iterative 3.5 Å Cα Kabsch on literature core 41–258 produced HSV 138 Cα / 39.13 Å, with 0 pairs under 3.5 Å. Paired Cα on that core: 138. KSHV on the same core reproduced 150 Cα / 35.46 Å before the failed transform was discarded. RMSD is above 5 Å, so the overlay is not usable. The literature core was not replaced. `fit.hsv` remains n=0. `hasCore` remains false. **Superseded.** Live `fit.hsv` is 105 / 1.35 and `hasCore` is true after the full-length land.

`public/structures/BPLF1/homolog_hsv.pdb` was written from the cache coordinates with no transform. MODEL/ENDMDL were stripped; all 3164 Cα, B-factors, and cache coordinates were kept. No ligand was seated. RCSB UniProt search for P10220 returned 4TT0 / 4TT1 (HSV-1 UL36 fragment 1600–1733, catalog P10220 1625–1750) and VZV 8X9Z / 8XA0. Those experimental chains are not the full-length 3164-aa ColabFold chain. Iodide and phosphate on 4TT0 / 4TT1 are crystallization ions. 4TT0 / 4TT1 and 8X9Z / 8XA0 were not seated. **Superseded.** The later full-length land rewrote HSV coordinates onto the successful 41–258 overlay; sequence, Cα count 3164, and B-factors were kept.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL36 | P10220 | BPLF1 | 43.23 | overlay failed; literature core 41–258 measured 138 Cα / 39.13 Å with 0 pairs under 3.5 Å; unfitted ribbon landed (KSHV unchanged n=0). **Superseded.** Live overlay is KSHV 203 / 1.03 and HSV 105 / 1.35. |

Mean pLDDT is the mean of Cα B-factors. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Landed count is 73 of 73. UL36 left the empty-PDB list. UL42 remains the unfitted BMRF1 ribbon. The proteome model set has the strain-17 models that ColabFold produced.

## Exact-match ligand seat pass — 2026-12-31

Open exact-match complexes from the ligand-core audit were remeasured on the live ribbons. A pose was seated only when the experimental chain matched the catalog sequence, the core transform onto the displayed ribbon was under 5 Å, and the transformed pose did not clash with that ribbon. Overlay coordinates, literature segments, function text, and `annotations/*.md` were not rewritten. UL9, BNLF2b, UL49, UL43, US7, K8_F5HB98, EBNA6, and BPLF1 / UL36 were not edited. Locked BXLF1 coordinates and ligands were not changed. EBNA1 was not overlaid on ORF73. MHC / TCR peptides, antibody-only poses, glycan-only poses, NMR models, and docked poses were not seated.

| Trio | Ligand | PDB | Transform |
| --- | --- | --- | --- |
| EBNA1 | fragment QX4 | 6VH6 chain B | EBV crystal Cα onto priority chain; n=134, RMSD 2.63 Å; fragment minimum 1.72 Å |
| ORF71 | IKKγ stapled peptide | 5LDE chain R | KSHV crystal Cα onto priority chain after author-to-UniProt mapping; n=169, RMSD 0.87 Å; peptide minimum 2.18 Å |

These poses are experimental crystal complexes, not docked poses. 6NPP chain B is an equivalent exact EBNA1 fragment complex (n=134, RMSD 2.63 Å) but KWG clashes (minimum 0.24 Å). 5LDE chain S contacts the other vFLIP copy and was not written as a second toggle.

Rejected after measurement:

| PDB | Trio | Transform | Decision |
| --- | --- | --- | --- |
| 9BYQ / 9BYR / 9RU0 | BALF2 | 1.16 / 1.16 / 0.93 Å | Equivalent to seated 9BYP zinc/ssDNA. 9BYQ and 9BYR DNA clash (minimum 0.58 Å). 9RU0 DNA minimum 1.59 Å. No second toggle. |
| 9RU2 | BALF2 | HSV core 828 / 2.07 Å; full chain 15.59 Å | Equivalent to seated 28OV zinc. No second toggle. |
| 28OU / 9ZGF | BALF2 | HSV core 2.43 / 2.56 Å | Equivalent to seated 28OV. DNA clashes (minimum 0.47 / 0.29 Å). UL9 was not edited. |
| 8SM5 | BHRF1 | 156 / 0.98 Å | Bid already seated from 7P33. Transformed Bid clashes (minimum 0.28 Å). |
| 2WE3 | BLLF3 | core 237 / 1.28 Å | SEQRES is a tagged motif-V deletion, not catalog P03195. dUMP and imino-dUTP stay seated. |
| 4P2T / 4P3H | BVRF2 | KSHV 192 / 4.15 Å; 190 / 3.97 Å | ORF17 inhibitors clash (minimum 0.75 / 0.53 Å). |
| 5ZB3 | BMLF1 | KSHV core 264 / 0.95 Å | Equivalent to seated 5ZB1 zinc. |
| 6FAD | BMLF1 | peptide 12 / 2.60 Å | RGG peptide is outside the live core. SRPK1 clashes (minimum 0.79 Å). |
| 5HUW | BGRF1 | peptide 10 / 1.89 Å | Importin clashes (minimum 0.36 Å). |
| 6M5R / 6M5S | BGRF1 | HSV core 627 / 20.32 Å | Not under 5 Å. Zinc sits on UL28, not UL15. |
| 5MHK | RS1 | 197 / 5.91 Å | Not under 5 Å. DNA clashes (minimum 0.17 Å). |
| 4WPH / 4WPI / 5C56 | RL2 | peptide 2.46 / 2.11 / 3.43 Å | USP7 clashes. 5C56 peptide is not an exact catalog match. |
| 6JXU–6JXX | RL2 | peptide 2.43–2.69 Å | NMR. SUMO clashes. |
| 2PHE / 2PHG | UL48 | 6.88 / 7.00 Å | NMR and not under 5 Å. |
| 1YY6 / 5WUM / 5WUN | EBNA1 | peptide 1.87 / 1.39 / 0.91 Å | USP7 or importin clashes with the full-length ribbon. |
| 6NPP | EBNA1 | chain B 134 / 2.63 Å | KWG clashes (minimum 0.24 Å). Chain A has construct mismatches. |
| 6PW2 / 8DLF | EBNA1 | 3.63 / 4.90 Å | DNA already seated from 1B3T. Transformed DNA clashes (minimum 0.29 / 0.27 Å). |
| 7U1T | EBNA1 | 176 / 10.69 Å | Not under 5 Å. DNA clashes. |
| 5HDA | EBNA2 | peptide 9 / 1.28 Å | BS69 clashes (minimum 0.31 Å). |
| 2MKR / 2JO9 / 2ND0 | EBNA2 / LMP2 / ORF73 | peptide transforms recorded | NMR. Host partners clash. 2ND0 peptide is not an exact catalog match. |
| 4YSI / 2XXN | vIRF-1 / vIRF-4 | 2.76 / 4.10 Å | USP7 clashes (minimum 1.26 / 0.42 Å). |
| 7OPM | ORF45 | peptide 11 / 4.82 Å | MAPK1 clashes (minimum 0.32 Å). |
| 7NXE | K15 | peptide 7 / 2.02 Å | PLCG1 clashes (minimum 0.27 Å). |
| 7VCQ | BKRF4 | 19 / 24.24 Å | Not under 5 Å. Histone / ASF1B clash. |
| 5T1D / 7CZE | BXLF2 | gH core 2.03 / 2.10 Å | gp42, EphA2, and gL clash with the gH ribbon. 5T1D also contains antibody chains, which were not seated. |
| 8K4P | ORF74 | 294 / 2.89 Å | Gα clashes (minimum 0.60 Å to Lys156). CXCL1 stays seated. |
| 5X8N | EBNA-LP | peptide 8 / 1.28 Å | Importin clashes (minimum 0.15 Å). |
| 6PPD / 6PPH | BORF1 | KSHV core 1.46 / 1.43 Å; full chain ~12 Å | Capsid triplex partners clash. |
| 8X9W / 8X9Z / 8XA0 | BVRF1 | HSV core 15.24 / 15.75 / 15.48 Å | Not under 5 Å. UL36 was not edited. |
| 9NE0 / 9NEL | BBLF4 | HSV core 2.01 / 1.73 Å | UL5 modeled sequence is not exact. Inhibitors clash. |
| 9NEE | BBLF4 | HSV 381 / 1.58 Å | Pritelivir clashes (minimum 0.27 Å). |
| 9UT1 / 9UT3 / 9UT5 / 9UT6 | BBLF4 | HSV full chain 2.76–3.42 Å | Inhibitors clash. DNA is the same class as seated 9NQP. Strain 17 is not named. |
| 9YC9 / 9YCP / 9YCT / 9YCV | BBLF2 | UL8 746 / 1.31 Å onto the unfitted ribbon | Strain R-15. Inhibitors sit 25–29 Å from UL8. No shared core. |

Live ligand count is 43 seated toggles on 24 trios. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`.

## Full-length BPLF1, ORF64, and LMP2 models — 2026-12-31

Displayed BPLF1, ORF64, and LMP2 chains were AlphaFold DB fragments numbered from 1. Those files were replaced with catalog-accession full-length AlphaFold DB models. Literature section cuts were kept. Homolog edges were not changed. BXLF1 was not rebuilt. BMRF1 was not edited. The UL42 published-window measurement note above was kept. EBNA1 was not overlaid on ORF73. LMP2 remains a single EBV chain; K15 was not superimposed. CATC was not used as a homolog-wide catalytic core. HSV-1 UL36 residue numbers were not copied onto EBV BPLF1. Pipeline cutoff remains iterative 3.5 Å. The published BPLF1 window remains 41–258.

| Gene | UniProt | Entry | Span | Sequence vs catalog FASTA | Mean Cα pLDDT |
| --- | --- | --- | --- | --- | ---: |
| BPLF1 | P03186 | AF-0000000211971385 (NVIDIA) | 1–3149 | exact match, B95-8 | 31.99 |
| ORF64 | Q2HR64 | AF-0000000211984665 (NVIDIA) | 1–2635 | exact match, GK18 | 61.52 |
| LMP2 | P13285 | AF-0000000365833882 (VR3D) | 1–497 | exact match, LMP2A | 44.64 |

NVIDIA AF-0000000211971388 also matched catalog P13285 1–497. VR3D AF-0000000365833882 was landed as the first catalog-sequence start-1 match on the AlphaFold DB prediction API.

The existing BPLF1 MSA plus iterative 3.5 Å Cα Kabsch on literature core 41–258 produced KSHV 203 Cα / 1.03 Å and HSV 105 Cα / 1.35 Å. Both fits kept every retained pair under 3.5 Å. The previous fragment-model measurement on that window was KSHV 150 Cα / 35.46 Å and HSV 138 Cα / 39.13 Å, with 0 pairs under 3.5 Å. `fit.kshv` is 203 / 1.03. `fit.hsv` is 105 / 1.35. `hasCore` is true. Median pLDDT on BPLF1 41–258 is 85.7. Residue pLDDT arrays were rewritten from the new full-length models. Catalog residue 1 is no longer labeled with the old fragment pLDDT.

Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`.

## Leftover experimental ligand measurement — 2027-01-02

Leftover complexes named after the 17722df recount were remeasured on live `origin/main` ribbons. A pose was seated only when the experimental chain matched the catalog accession for the modeled residues, the core transform onto the displayed ribbon was under 5 Å, and the transformed ligand had no steric clash with that ribbon. Overlay coordinates, literature segments, function text, and `annotations/*.md` were not rewritten. BPLF1 overlay-status corrections and the findability UI land were kept. BXLF1, BPLF1, ORF64, UL36, and UI code were not edited. EBNA1 was not overlaid on ORF73. The UL42 measurement note and the full-length BPLF1 / LMP2 notes were kept.

| Complex | Trio | RCSB vs catalog | Transform | Clash | Decision |
| --- | --- | --- | --- | --- | --- |
| 3CL3 IKKγ / NEMO | ORF71 | chain A 172/172 catalog F5HEZ4; Q76RF1 identical | 172 / 1.12 Å | NEMO minimum 2.02 Å | Landed chain D. 5LDE kept. Chain E not written. |
| 2PBK hexapeptide phosphonate | ORF17 on BVRF2 | chain A 226/228; S204G and A226V versus catalog Q2HRB6 | KSHV overlay 228 / 0.61 Å | inhibitor minimum 0.27 Å | Reject. Not seated on EBV BVRF2. |
| 5BQK zinc | UL54 on BMLF1 | chain A 266/267; T383A versus catalog P10238 | HSV overlay 267 / 1.45 Å | zinc minimum 1.73 Å to Cys488 SG | Reject. 4YXP kept. Overlay zinc is 0.41 Å from seated 4YXP chain A. |
| 2JO9 Itch WW | LMP2 | peptide 9/9 catalog P13285 54–62 | model 1 peptide 9 / 1.62 Å | Itch minimum 1.32 Å | Reject. Full-length LMP2A 1–497. 8 of 10 NMR models clash. |
| 1G3N CDK6 + p18 | ORF72 | chain C 231/233; V163 and L188 versus catalog Q77Q36 | 233 / 1.26 Å | minimum 1.74 Å | Reject. Experimental sequence is not the catalog sequence. |
| 1I1R gp130 | K2 | chain B 166/167; D192 versus catalog Q2HRC7 N192. Deposit Q98823 matches 167/167 | 167 / 0.64 Å | minimum 2.11 Å | Reject. Experimental sequence is not the catalog sequence. |
| 7JHJ Gi | BILF1 | chain R 277/277 catalog P0DXO9; P0DXP0 identical | 277 / 6.83 Å | Gi minimum 0.24 Å | Reject. Transform is not under 5 Å. Y01 is a crystallization additive. scFv16 was not seated. |

Live ligand count is 43 seated toggles on 24 trios. Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`.

## HSV-1 UL35 ColabFold ingest — 2027-01-02

HSV-1 strain-17 ColabFold 1.6.3 rank-001 model P10219 was ingested onto BFRF3. The sequence matched UniProt P10219 and the catalog strain-17 FASTA (112 aa, Cα 1–112, mean Cα pLDDT 61.00). Folded on a Tesla T4 with `colabfold_batch --num-models 1 --num-recycle 1`. Rank-001 log: pLDDT 61, pTM 0.4. Homolog edges were not changed. BXLF1 was not rebuilt. BFRF3 literature, citations, segments, function text, and the literature annotation badge were kept. The trio has no shared globular core (`hasCore` false, `fit` null), so MSA plus core Kabsch was not run and no core was invented. The documented fold was landed as an unfitted homolog ribbon. The previous displayed ribbon matched P10219 (mean Cα pLDDT 61.11) but had no recorded source; this land replaces those coordinates with the documented fold. UL23 was not touched. EBNA1 was not overlaid on ORF73.

| Gene | UniProt | Trio | Mean pLDDT | Fit n / RMSD |
| --- | --- | --- | ---: | --- |
| UL35 | P10219 | BFRF3 | 61.00 | none (no shared core; unfitted homolog ribbon) |

Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`.

## Leftover homolog literature windows — 2027-01-02

Catalog-matched literature sections were added to leftover homolog tables only: BFRF3 KSHV ORF65, BGLF5 KSHV ORF37, BGLF5 HSV UL12, BKRF2 HSV UL1, BFLF2 KSHV ORF69, BFRF1 KSHV ORF67, BALF3 KSHV ORF7, BGLF2 KSHV ORF33, and BBLF1 KSHV ORF38. Primary EBV tables were not rewritten. BALF2 KSHV ORF6, BLLF3 KSHV ORF54, BWRF1, and the six BWRF1 duplicate ids were not changed. Cairns et al. 2005 numbered gL cysteines were not landed: the accessible primary abstract does not print residues 44, 76, 149, or 160. Kreitler et al. 2012 Y58A was not landed: that paper says Y58A protein was not detected. The Iwaisako et al. 2021 Microorganisms 202-aa ORF7 sentence was not landed. HSV-1 source strings already on main were kept. Pipeline was not run. Primary counts stayed 767 / 208 / 283 (1258). `segmentsByPriority` counts are 492 literature / 83 predicted / 146 uniprot (721 segments on 39 trios). Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 was not overlaid on ORF73.

## KSHV ORF6 literature windows — 2027-01-02

Catalog-matched literature sections were added to BALF2 `segmentsByPriority.kshv` only. Chen et al. 2023 printed ORF6 NLS 1116–1124 `TVGKKRKIA` and a KKRK-to-AARK mutant; catalog Q2HRD3 1116–1124 is `TVGKKRKIA` and 1119–1122 is `KKRK`. The methods do not name the PCR template strain. Ravishankar et al. 2026 printed epitope 329–337 `AEQALHIGA`; catalog 329–337 is `AEQALHIGA`. The ORFeome strain is not named. That epitope was landed as a printed residue window, not as a functional domain mutant. UniProt / HAMAP nls 1103–1132 stayed UniProt. Ozgur & Griffith 2014 last-60 deletion was not landed: residue numbers were not printed. EBV BALF2 and HSV-1 ICP8 numbers were not copied onto ORF6. BWRF1 and the six BWRF1 duplicate ids were not changed. Primary EBV BALF2 segments were not rewritten. Pipeline was not run. Primary counts stayed 767 / 208 / 283 (1258). `segmentsByPriority` counts are 495 literature / 83 predicted / 146 uniprot (724 segments on 39 trios). Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 was not overlaid on ORF73.

## KSHV ORF56 BAC16 virion peptides — 2027-01-02

Nabiee et al. 2020 supplementary Tables S2 and S5 print ten ORF56 peptide windows from BAC16 virions. Each printed sequence matches catalog F5HIN0 at the printed window. Those ten windows were added as literature rows on `BSLF1.json` `segmentsByPriority.kshv` and in `annotations/ORF56.md`. They are mass-spectrometry peptide windows, not mutants or domain boundaries. The nested dxd row stays `DFD, UniProt essential sites`. Primary EBV BSLF1 segments and the HSV UL52 priority table were not rewritten. Pipeline was not run. Primary counts stayed 767 / 208 / 283 (1258). `segmentsByPriority` counts are 505 literature / 83 predicted / 146 uniprot (734 segments on 39 trios). Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 was not overlaid on ORF73.

## Zero-literature primary cuts — 2027-01-02

Catalog-matched literature sections were added to previously zero-literature primary tables: BALF1 M39G; BOLF1 antiserum peptide 1160–1174; ORF28 Zhu peptides 65–73 and 74–96; ORF23, ORF27, ORF75, and ORF58 matching virion peptides; LF3 peptide PR 22–55; UL55 strain-17 variants T7I, C141Y, H142Q, and W152*; US2 E267K. Peptide windows are virion-detection or antibody-epitope prints, not functional domain mutants. Jones et al. 2019 rows are intrastrain sequence variants, not functional domain mutants. US10, BGRF1 EBV primary, US4, LF1, UL45, and BXRF1 EBV primary stayed at 0 literature. Homolog tables were not rewritten. Pipeline was not run. Primary counts are 824 literature / 208 predicted / 283 uniprot (1315). `segmentsByPriority` counts stayed 505 literature / 83 predicted / 146 uniprot (734 segments on 39 trios). Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 was not overlaid on ORF73.

## First-wave remaining literature cuts — 2027-01-02

Catalog-matched literature sections were added on UL22 HSV, UL27 HSV, UL39 HSV, BZLF1, BLLF1, and ORF60 KSHV. UL22 gained Gianni fusion helix 377–397, HR-1 443–471, and HR-2 556–585. UL27 gained KOS YTQV 889–892, Y889, and LL 871–872. UL39 gained Y1111F. BZLF1 gained Taylor 172–227, KRY 178–180, RKC 187–189, and Petosa crystal body 175–236; UniProt bZIP 170–228 stayed UniProt. BLLF1 gained Tanner VE 28–29, amino-terminal 470 ligand window, and truncation after codon 863. ORF60 gained named Glu64; Tyr101 stayed UniProt. The 2018 KOS UL39 paper that printed lysine-to-proline at residue 393 was not landed: catalog residue 393 is P. Gianni, Piccoli, Bertucci & Campadelli-Fiume 2006 H574A was not landed: catalog residue 574 is D. HSV windows were not copied onto EBV or KSHV homolog tables. Later ORF6, ORF56, and zero-literature primary lands on main were kept. Pipeline was not run. Primary counts are 831 / 208 / 283 (1322). `segmentsByPriority` counts are 513 literature / 83 predicted / 145 uniprot (741 segments on 39 trios). Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 was not overlaid on ORF73.

## Long-tail primary literature cuts — 2027-01-02

Independently re-verified nested literature rows were added on primary tables LF2, EBNA6, vIRF-3, US3, US1, BFRF1, UL47, K8_F5HB98, US8, BGLF1, BVRF1, BPLF1, UL41, and BARF1. Covering rows stayed. Overlay cores stayed: BGLF1 `[1, 504]`, BVRF1 `[10, 93]`, BPLF1 `[41, 258]`. Refused and not landed: UL41 310–330; US1 C255; EBNA6 engineered 899–903; RS1 KOS 1294 bounds on catalog P08392; US7 Basu 1997; UL46 Deschamps 2017; BGLF1 289–315 (not ranked). Homolog residue numbers were not copied across viruses. Pipeline was not run. Primary counts are 872 literature / 208 predicted / 283 uniprot (1363). `segmentsByPriority` counts stayed 513 literature / 83 predicted / 145 uniprot (741 segments on 39 trios). Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 was not overlaid on ORF73.

## First-wave peptide cuts and honesty leftovers — 2027-01-02

Independently passed nested literature rows were added on BaRF1 Traylen 2015 peptides, ORF9 Nabiee 2020 peptides, UL50 Kato 2014 and Kitabatake cuts, UL13 Kuny 2020 variants, and UL40 Gaudreau 1987 peptides. Covering rows stayed. Peptide windows are detection prints or sequenced variants, not functional domain mutants. Catalog positions for Traylen and Gaudreau are unique sequence matches. Homolog residue numbers were not copied across viruses. ORF23 and ORF27 denial lines were rewritten to the live nested peptide tables. BLLF3 KSHV HAMAP 178–180 identity is catalog RSG. ORF54 stayed 0 literature. ORF40 stayed honest absence. Pipeline was not run. Overlay PDBs were not rewritten. Primary counts are 880 literature / 208 predicted / 283 uniprot (1371). `segmentsByPriority` counts are 608 literature / 83 predicted / 145 uniprot (836 segments on 39 trios). Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 was not overlaid on ORF73.

## Virion, antibody, and MS peptide cuts — 2027-01-02

Independently passed nested literature rows were added on EBV primary BMRF2 (xiao171, xiao178, gore173, xiao2, xiao315), BBRF3 (gm353, vir337), BILF2 (joh18, gu171, bie105, bie100), BDLF2 (roy365, roy379, roy393), and BLRF1 (joh33, lake44). Covering rows stayed. Peptide windows are immunogen, immunization, VirScan, HLA, or virion-detection prints, not functional domain mutants. Catalog positions for sequence-only prints are unique sequence matches. Homolog residue numbers were not copied across viruses. BBRF3 and BLRF1 `segmentsByPriority` were not rewritten. Failed BMRF2 cuts and US7 refusals stayed unlanded. Pipeline was not run. Overlay PDBs were not rewritten. Primary counts are 896 literature / 208 predicted / 283 uniprot (1387). `segmentsByPriority` counts stayed 608 literature / 83 predicted / 145 uniprot (836 segments on 39 trios). Locked BXLF1 remains KSHV 263 / 0.93 and HSV 170 / 1.44. Trio hash `ceaa55e16c0eb8a372c642528494e14bac69655ac0b7139401ddff31ba7fd8ce`. EBNA1 was not overlaid on ORF73.
