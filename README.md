# Herpesvirus proteome structure browser

Interactive AlphaFold overlay browser for **every EBV and KSHV protein**, with KSHV / EBV / HSV-1 homologs when they exist. Organism priority (EBV, KSHV, or HSV-1) chooses whose function text, residue numbering, and pLDDT you are reading.

This repository is the proteome-scale generalization of the thymidine-kinase browser:

- Gold standard (BXLF1 · ORF21 · UL23): [eulestadt/ebv-tk-browser](https://github.com/eulestadt/ebv-tk-browser)
- Live TK app: [ebv-tk-browser-production.up.railway.app](https://ebv-tk-browser-production.up.railway.app/)

## For researchers

This browser covers three reference strains: **EBV B95-8**, **KSHV GK18**, and **HSV-1 strain 17**. Open a gene with `/?gene=BXLF1&priority=ebv`. Priority is `ebv`, `kshv`, or `hsv`. Homolog chips overlay a model when that chain has a PDB; a dashed chip labeled `no model` means the catalog lists the homolog and this trio has no overlay PDB.

HSV-1 strain-17 models are landed for 73 of 73 catalog HSV genes. Cite this repository ([eulestadt/herpesvirus-proteome-browser](https://github.com/eulestadt/herpesvirus-proteome-browser), `CITATION.cff`) and the thymidine-kinase browser ([eulestadt/ebv-tk-browser](https://github.com/eulestadt/ebv-tk-browser); live TK app [ebv-tk-browser-production.up.railway.app](https://ebv-tk-browser-production.up.railway.app/)) when you reuse the overlays or BXLF1 annotations.

## Documents for rebuild agents

Paste both files into a coding agent.

1. [`docs/REBUILD_PROMPT.md`](docs/REBUILD_PROMPT.md) — product, layout, every UI feature, research protocol, data model, BXLF1 section table, definition of done.
2. [`docs/COLAB_PIPELINE.md`](docs/COLAB_PIPELINE.md) — MSA, core Kabsch, AlphaFold fetch, locked BXLF1 overlay, catalog construction.

## Data the UI reads

The Next.js app lazy-loads pipeline artifacts. It does not rebuild them.

- `/data/catalog.json` — every catalog gene, homolog chips, `trioId`
- `/data/function-search.json` — compact picker index of cited trio `function` and `homologNote` text
- `/data/trios/{id}.json` — one trio (or singleton) at a time
- `/structures/{id}/priority.pdb`, `homolog_kshv.pdb`, and `homolog_hsv.pdb` when those models exist

BXLF1 is locked: overlay coordinates are copied from the TK browser, including `homolog_hsv.pdb`, `thymidine.pdb`, and `adp.pdb`. Catalog construction, MSA, Kabsch overlay, and PDB writes belong to the pipeline in `docs/COLAB_PIPELINE.md`. Locked BXLF1 remains KSHV 263 Cα / 0.93 Å and HSV 170 Cα / 1.44 Å, with ligands thymidine and ADP.

`catalog.json` has 250 genes (EBV 92, KSHV 85, HSV-1 73) and 171 trios. Every trio JSON has non-empty segment function text. Trio annotation badges: 165 `literature`, 6 `uniprot`. The six uniprot-badged trios are the BWRF1 duplicate ids BWRF1_A0ACM8RH28, BWRF1_A0ACM8RH29, BWRF1_A0ACM8RH30, BWRF1_A0ACM8RH31, BWRF1_A0ACM8RH32, and BWRF1_A0ACM8RH33. Catalog gene badges: 244 `literature`, 6 `uniprot` (those same BWRF1 ids).

Primary segment confidence across all trios: 880 `literature`, 208 `predicted`, 283 `uniprot` (1371 segments). `segmentsByPriority` confidence: 608 `literature`, 83 `predicted`, 145 `uniprot` (836 segments on 39 trios). A literature trio badge does not mean every section is a literature cut.

Live overlay cores, Kabsch n, and RMSD below are copied from [`docs/PIPELINE_RUN.md`](docs/PIPELINE_RUN.md) after confirming that table matches current trio JSON `fit`. Envelope windows that store one contiguous `fit.core` pair are marked. BDLF1 Kabsch set is 1–191 and 282–299. BMRF1 HSV n is 0 because the UL42 literature-core overlay failed; the displayed HSV chain is the unfitted ribbon. Locked BXLF1 remains KSHV 263 Cα / 0.93 Å and HSV 170 Cα / 1.44 Å.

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

HSV protein `pdb` path is non-empty on these trios. The per-gene HSV-1 strain-17 model source table below is copied from [`docs/PIPELINE_RUN.md`](docs/PIPELINE_RUN.md). Source is taken from the trio `sources` string, `fit.note`, `overlayNote`, annotation markdown, or an existing ingest table in that file when that record names ColabFold, AlphaFold DB, or the locked TK overlay. UL35 names ColabFold.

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

HSV genes whose trio HSV `pdb` path is still empty: none. Pipeline ingest notes remain in [`docs/PIPELINE_RUN.md`](docs/PIPELINE_RUN.md).

HSV-1 strain-17 models are landed for 73 of 73 catalog HSV genes, including locked BXLF1 (UL23), US1, UL43, US6, UL38, UL10, US3, UL41, UL48, UL44, UL54, UL13, US8, UL25, UL32, UL12, UL26, UL6, UL47, UL17, UL46, UL15, UL8, UL28, UL22, UL9, UL5, UL27, UL52, UL37, UL29, UL30, UL42, RS1, UL19, UL2, UL39, RL2, and UL36. Unlocked trios still carry HSV sequence in the MSA when a homolog exists. No catalog HSV gene still has an empty PDB path. UL42 is landed on BMRF1 as an unfitted homolog ribbon because the BMRF1 literature-core overlay failed. UL36 is landed on BPLF1 as a literature-core overlay on BPLF1 41–258 (KSHV 203 Cα / 1.03 Å, HSV 105 Cα / 1.35 Å) after the full-length AlphaFold DB chains replaced the previous fragment models. Displayed LMP2 is full-length AlphaFold DB AF-0000000365833882, catalog length 497. RL2 is landed as an unfitted unique chain. RL2 (mean Cα pLDDT 37.58) and UL36 (mean Cα pLDDT 43.23) are low-confidence models that were kept. The proteome model set has the strain-17 models that ColabFold produced. EBNA1 and ORF73/LANA are not overlaid.

If a catalog gene has no trio JSON yet, the picker still works and the canvas reports that overlay data is not loaded. If the trio exists and the PDB does not, the canvas reports that no AlphaFold model is available.

## Use the browser

- Search a gene, UniProt accession, or cited trio function and homolog-note text. The picker loads `/data/catalog.json` and `/data/function-search.json`. It does not fetch every trio JSON when it opens. Opening a gene still lazy-loads that one trio. Priority **EBV | KSHV | HSV-1** sets numbering and function prose.
- URL state: `/?gene=BXLF1&priority=ebv`
- **Homolog sequences** adds MSA-aligned rows under the priority strip (gaps as `·`).
- Hover or click a residue. Click pins; it does not zoom the camera. Esc clears the pin.
- **Isolate**, **Show all**, and **Isolate cores** (only when the trio has a shared core).
- Ligand toggles appear only when that trio ships ligands. For BXLF1 those are HSV-1 crystal thymidine (1KIM) and ADP at the ATP site (1VTK), not docked EBV/KSHV poses. Live trio JSON ships 43 seated ligand toggles on 24 trios.

`npm run build` produces a production bundle. Railway uses the Dockerfile (`PORT`, `npm start`).

## Run locally

```bash
npm install
npm run dev
```

The dev server binds **127.0.0.1:4327**.

```bash
npm run build
npm start
```

`PORT` selects the production port (default 4327).

## License

CC BY 4.0. Copyright © 2026 Phoenix Wang. Cite [eulestadt/ebv-tk-browser](https://github.com/eulestadt/ebv-tk-browser) as well when you reuse the TK overlay, docking panel, or BXLF1 annotations.
