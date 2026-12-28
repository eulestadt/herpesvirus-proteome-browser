# Herpesvirus proteome structure browser

Interactive AlphaFold overlay browser for **every EBV and KSHV protein**, with KSHV / EBV / HSV-1 homologs when they exist. Organism priority (EBV, KSHV, or HSV-1) chooses whose function text, residue numbering, and pLDDT you are reading.

This repository is the proteome-scale generalization of the thymidine-kinase browser:

- Gold standard (BXLF1 · ORF21 · UL23): [eulestadt/ebv-tk-browser](https://github.com/eulestadt/ebv-tk-browser)
- Live TK app: [ebv-tk-browser-production.up.railway.app](https://ebv-tk-browser-production.up.railway.app/)

## Documents for rebuild agents

Paste both files into a coding agent.

1. [`docs/REBUILD_PROMPT.md`](docs/REBUILD_PROMPT.md) — product, layout, every UI feature, research protocol, data model, BXLF1 section table, definition of done.
2. [`docs/COLAB_PIPELINE.md`](docs/COLAB_PIPELINE.md) — MSA, core Kabsch, AlphaFold fetch, locked BXLF1 overlay, catalog construction.

## Data the UI reads

The Next.js app lazy-loads pipeline artifacts. It does not rebuild them.

- `/data/catalog.json` — every catalog gene, homolog chips, `trioId`
- `/data/trios/{id}.json` — one trio (or singleton) at a time
- `/structures/{id}/priority.pdb` and `homolog_kshv.pdb` when those models exist

BXLF1 is locked: overlay coordinates are copied from the TK browser, including `homolog_hsv.pdb`, `thymidine.pdb`, and `adp.pdb`. Catalog construction, MSA, Kabsch overlay, and PDB writes belong to the pipeline in `docs/COLAB_PIPELINE.md`.

HSV-1 strain-17 AlphaFold models are missing except locked BXLF1. Unlocked trios still carry HSV sequence in the MSA when a homolog exists. Function strings on unlocked trios are empty until a literature pass writes them. EBNA1 and ORF73/LANA are not overlaid.

If a catalog gene has no trio JSON yet, the picker still works and the canvas reports that overlay data is not loaded. If the trio exists and the PDB does not, the canvas reports that no AlphaFold model is available.

## Use the browser

- Search a gene, UniProt accession, or function. Priority **EBV | KSHV | HSV-1** sets numbering and function prose.
- URL state: `/?gene=BXLF1&priority=ebv`
- **Homolog sequences** adds MSA-aligned rows under the priority strip (gaps as `·`).
- Hover or click a residue. Click pins; it does not zoom the camera. Esc clears the pin.
- **Isolate**, **Show all**, and **Isolate cores** (only when the trio has a shared core).
- Ligand toggles appear only when that trio ships ligands. For BXLF1 those are HSV-1 crystal thymidine (1KIM) and ADP at the ATP site (1VTK), not docked EBV/KSHV poses.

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
