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
- `/data/trios/{id}.json` — one trio (or singleton) at a time
- `/structures/{id}/priority.pdb`, `homolog_kshv.pdb`, and `homolog_hsv.pdb` when those models exist

BXLF1 is locked: overlay coordinates are copied from the TK browser, including `homolog_hsv.pdb`, `thymidine.pdb`, and `adp.pdb`. Catalog construction, MSA, Kabsch overlay, and PDB writes belong to the pipeline in `docs/COLAB_PIPELINE.md`. Locked BXLF1 remains KSHV 263 Cα / 0.93 Å and HSV 170 Cα / 1.44 Å, with ligands thymidine and ADP.

`catalog.json` has 250 genes (EBV 92, KSHV 85, HSV-1 73) and 171 trios. Every trio JSON has non-empty segment function text. Trio annotation badges: 165 `literature`, 6 `uniprot`. The six uniprot-badged trios are the BWRF1 duplicate ids BWRF1_A0ACM8RH28, BWRF1_A0ACM8RH29, BWRF1_A0ACM8RH30, BWRF1_A0ACM8RH31, BWRF1_A0ACM8RH32, and BWRF1_A0ACM8RH33. Catalog gene badges: 244 `literature`, 6 `uniprot` (those same BWRF1 ids).

Primary segment confidence across all trios: 755 `literature`, 208 `predicted`, 283 `uniprot` (1246 segments). `segmentsByPriority` confidence: 365 `literature`, 83 `predicted`, 146 `uniprot` (594 segments on 39 trios). A literature trio badge does not mean every section is a literature cut. Overlay Kabsch n / RMSD and the HSV-1 model source for each catalog HSV gene are in [`docs/PIPELINE_RUN.md`](docs/PIPELINE_RUN.md).

HSV-1 strain-17 models are landed for 73 of 73 catalog HSV genes, including locked BXLF1 (UL23), US1, UL43, US6, UL38, UL10, US3, UL41, UL48, UL44, UL54, UL13, US8, UL25, UL32, UL12, UL26, UL6, UL47, UL17, UL46, UL15, UL8, UL28, UL22, UL9, UL5, UL27, UL52, UL37, UL29, UL30, UL42, RS1, UL19, UL2, UL39, RL2, and UL36. Unlocked trios still carry HSV sequence in the MSA when a homolog exists. No catalog HSV gene still has an empty PDB path. UL42 is landed on BMRF1 as an unfitted homolog ribbon because the BMRF1 literature-core overlay failed. UL36 is landed on BPLF1 as a literature-core overlay on BPLF1 41–258 (KSHV 203 Cα / 1.03 Å, HSV 105 Cα / 1.35 Å) after the full-length AlphaFold DB chains replaced the previous fragment models. Displayed LMP2 is full-length AlphaFold DB AF-0000000365833882, catalog length 497. RL2 is landed as an unfitted unique chain. RL2 (mean Cα pLDDT 37.58) and UL36 (mean Cα pLDDT 43.23) are low-confidence models that were kept. The proteome model set has the strain-17 models that ColabFold produced. EBNA1 and ORF73/LANA are not overlaid.

If a catalog gene has no trio JSON yet, the picker still works and the canvas reports that overlay data is not loaded. If the trio exists and the PDB does not, the canvas reports that no AlphaFold model is available.

## Use the browser

- Search a gene, UniProt accession, or function. Priority **EBV | KSHV | HSV-1** sets numbering and function prose.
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
