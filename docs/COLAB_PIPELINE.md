# Colab / local pipeline prompt

Paste this into a **separate** Colab or CLI agent after `docs/REBUILD_PROMPT.md`. This job does not touch the Next.js UI. It produces overlay PDBs and `trios/*.json`.

---

## Goal

For each homologous trio (or singleton) in `catalog.json`, produce:

```
public/structures/{trio_id}/priority.pdb
public/structures/{trio_id}/homolog_{virus}.pdb   # if present
public/structures/{trio_id}/{ligand}.pdb          # only experimental complexes
public/data/trios/{trio_id}.json
pipeline/work/{trio_id}/msa.afa
pipeline/work/{trio_id}/fit.json
```

`trio_id` example: `BXLF1` (stable id of the EBV gene when EBV is in the trio; for KSHV-unique use `ORF73`).

## Environment

```text
python >= 3.10
biopython numpy
mafft in PATH
optional: colabfold / alphafold DB wget
```

Colab setup:

```python
!apt-get -qq install mafft
%pip install -q biopython numpy
```

Do not require a GPU unless you are actually running ColabFold. Prefer downloading existing AlphaFold DB models.

## Inputs (do not scrape randomly)

Canonical proteomes / strains:

| Virus | Strain | Notes |
| --- | --- | --- |
| EBV (HHV-4) | B95-8 | UniProt accessions such as P03177 BXLF1 |
| KSHV (HHV-8) | GK18 | F5HB62 ORF21 |
| HSV-1 (HHV-1) | strain 17 | P0DTH5 UL23 |

AlphaFold: EBI files `AF-{uniprot}-F1-model_v4.pdb` (or current v*). pLDDT is in B-factor.

Experimental structures: RCSB mmCIF/PDB. Record the PDB id in `fit.json`.

## Algorithm (must match the TK browser)

The reference implementation is `tk_structure/build_viewer_data.py` in https://github.com/eulestadt/ebv-tk-browser

1. **Sequences** from UniProt FASTA (canonical isoform).
2. **MSA** if ≥2 sequences:
   ```bash
   mafft --amino --localpair --maxiterate 1000 seqs.fasta > msa.afa
   ```
3. **Core window** on the build-priority sequence (default EBV if present, else KSHV, else HSV-1):
   - If `catalog.json` has `core: [start, end]` from literature, use it.
   - Else longest stretch with median pLDDT ≥ 70 and length ≥ 60 that has MSA-paired residues in at least one homolog.
   - Else `fit: null` (do not overlay).
4. **Kabsch** on paired Cα in the core; discard pairs with distance > 3.5 Å; iterate until the pair set is stable.
5. Apply the rigid transform to the **entire** homolog model (disordered N-termini ride along in their AF geometry — that is intended).
6. Ligands: take the ligand from the **experimental chain’s frame**, apply that chain’s transform into the overlay. Never dock in this notebook unless a cell is explicitly titled `DOCKED, NOT CRYSTAL`.
7. **Identity / similarity** on ungapped columns of each pair; similarity = BLOSUM62 > 0.
8. **Sections**: if `annotations/{gene}.json` exists and `confidence == literature`, use it. Else seed from UniProt features (domain, motif, binding site, zinc finger, transmembrane, signal, coiled coil) plus pLDDT islands as `predicted`. Do not invent names like “Site 4” without a paper.
9. Write JSON matching the proteome viewer schema (priority-indexed `residues`, per-virus ranges on each segment, `homology` stats, radical substitution list for Residue Δ chips).
10. **Never overwrite** an overlay PDB for a trio that is marked `locked: true` (BXLF1 must be locked; copy PDBs from the TK browser instead of recomputing).

## BXLF1 lock

```text
core: EBV 291–561
cutoff: 3.5 Å iterative
expected: KSHV ~0.93 Å / 263 Cα; HSV-1 ~1.44 Å / 170 Cα
ligands: 1KIM thymidine; 1VTK ADP (not ATP)
```

If your rebuild of BXLF1 disagrees by >0.05 Å or >5 Cα, stop and diff against the reference script. Do not “fix” the gold standard.

## Catalog construction

Build `public/data/catalog.json` first:

- Every EBV B95-8 protein
- Every KSHV GK18 protein
- Homolog edges only from a curated table (ViralZone + Davison core genes + UniProt gene names). BLAST is a suggestion list, not an edge.
- HSV-1 strain 17 attached when a core-gene homolog exists.

Fields per gene: `id, virus, gene, proteinName, uniprot, length, strain, group, homologs, hasCore, annotation, ligands`.

## Colab cells (suggested)

1. Mount drive or clone this repo.
2. Install mafft + python deps.
3. Load `catalog.json`.
4. `BUILD_GENE = "BALF5"` (one gene per run until the method is trusted).
5. Fetch FASTA + AF PDB (cache locally).
6. MSA + core + Kabsch + write artifacts.
7. Print RMSD, n Cα, identity table, section list.
8. Human checkpoint: does the core window match a paper? If not, set it in catalog and rerun.
9. Batch mode only after 5 genes look right.

## What this pipeline must not do

- Global Cα fit of a 600-aa gamma protein onto a 300-aa HSV homolog.
- Overlay EBNA1 on LANA.
- Write function sentences.
- Download random AlphaFold models for the wrong strain.
- Commit 80 huge unreleased PDBs if Git LFS is not set up — keep PDBs in `public/structures/` but gzip if needed; the Next app can unzip or you can fetch AF at first run into `.gitignore` cache with a documented bootstrap.

## Local CLI

```bash
python3 pipeline/build_trio.py --gene BXLF1 --lock
python3 pipeline/build_trio.py --gene BGLF4
python3 pipeline/build_catalog.py
```
