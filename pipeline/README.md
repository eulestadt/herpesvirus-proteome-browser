# Overlay pipeline

Local implementation of [`docs/COLAB_PIPELINE.md`](../docs/COLAB_PIPELINE.md).

```bash
# from repo root
python3 -m pipeline.build_catalog
python3 -m pipeline.lock_bxlf1
python3 -m pipeline.build_trio --gene BGLF4
python3 -m pipeline.build_trio --genes BALF5 BALF4 BcLF1 BMRF1
python3 -m pipeline.build_trio --remaining   # skip ids that already have trios/*.json
```

MAFFT L-INS-i is required (`--amino --localpair --maxiterate 1000`). A portable Linux binary can live at `/tmp/mafft-linux64` (see `pipeline/mafft_wrap.py`).

AlphaFold PDBs and UniProt JSON cache under `pipeline/cache/` (gitignored). Overlay PDBs and `public/data/trios/*.json` are the committed products.

**BXLF1 is locked.** `lock_bxlf1` copies overlay coordinates from [eulestadt/ebv-tk-browser](https://github.com/eulestadt/ebv-tk-browser). `build_trio --gene BXLF1` refuses unless you pass `--force`, which you should not.
