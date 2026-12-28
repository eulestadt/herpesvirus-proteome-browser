# Herpesvirus proteome structure browser

Interactive AlphaFold overlay browser for **every EBV and KSHV protein**, with KSHV / EBV / HSV-1 homologs when they exist. Organism priority (EBV, KSHV, or HSV-1) chooses whose function text, residue numbering, and pLDDT you are reading.

This repository is the proteome-scale generalization of the thymidine-kinase browser:

- Gold standard (BXLF1 · ORF21 · UL23): [eulestadt/ebv-tk-browser](https://github.com/eulestadt/ebv-tk-browser)
- Live TK app: [ebv-tk-browser-production.up.railway.app](https://ebv-tk-browser-production.up.railway.app/)

If that TK repo is still private, make it public (GitHub → Settings → Change repository visibility) so other agents can clone it.

## Documents for rebuild agents (Claude, Antigravity, Cursor)

These two files **are** the spec. Paste both.

1. [`docs/REBUILD_PROMPT.md`](docs/REBUILD_PROMPT.md) — product, layout, every UI feature, research protocol, data model, BXLF1 section table, definition of done.
2. [`docs/COLAB_PIPELINE.md`](docs/COLAB_PIPELINE.md) — MSA, core Kabsch, AlphaFold fetch, locked BXLF1 overlay, catalog construction.

## Status

Catalog, locked BXLF1, and **all 171** trio JSON files are in this repo (`public/data/`, `public/structures/`). HSV-1 strain-17 AlphaFold models are not in the EBI API, so unlocked overlays are EBV→KSHV only.

```bash
python3 -m pipeline.build_catalog
python3 -m pipeline.lock_bxlf1          # copies BXLF1 from the TK browser
python3 -m pipeline.build_trio --gene BGLF4
python3 -m pipeline.build_trio --remaining
```

See [`pipeline/README.md`](pipeline/README.md). BXLF1 overlay coordinates are **copied**, not recomputed.

Run notes (RMSD table, HSV-1 AlphaFold gap): [`docs/PIPELINE_RUN.md`](docs/PIPELINE_RUN.md).

## License

CC BY 4.0. Copyright © 2026 Phoenix Wang. Cite [eulestadt/ebv-tk-browser](https://github.com/eulestadt/ebv-tk-browser) as well when you reuse the TK overlay, docking panel, or BXLF1 annotations.
