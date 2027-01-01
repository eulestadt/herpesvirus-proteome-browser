# KSHV ORF19 — capsid vertex component 2

Literature pass for the herpesvirus proteome browser. KSHV structures and KSHV numbering.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV, strain GK18 |
| Gene | ORF19 |
| UniProt | Q2HRB3, 549 aa, reviewed |
| Protein | Capsid vertex component 2 |
| Sequence source | UniProt Q2HRB3 |

UniProt FUNCTION: vertex-specific encapsidation component; tegument link through LTP. Region 1–54 MCP interaction (HAMAP).

## Homolog call

Catalog homologs: EBV BVRF1 and HSV-1 UL25. MSA: ORF19 vs BVRF1 42.8% id / 58.7% sim, n=537; ORF19 vs UL25 25.1% id / 42.3% sim, n=501.

## Published domain / core cut

- Gong et al. 2019: PDB 6PPB / 6PPH; ORF19 chains l/m = 1–549. RCSB maps to Q2HRB3. DOI 10.1016/j.cell.2019.07.035
- Naniima et al. 2021: crystal of the pentameric C-terminal domain, PDB 7NXQ, 2.42 Å, chains A–J = 123–549. RCSB maps to Q2HRB3. Acetate is a crystallization ligand, not a physiological ligand toggle. DOI 10.1371/journal.pbio.3001423

**Recommended overlay core:** ORF19 **123–549**, the crystallized C-terminal pentamer. Current EBV-priority fit uses BVRF1 10–93. This pass does not rewrite JSON.

## Ligands

Acetate in 7NXQ. Do not seat it as a functional ligand.

## Sections (KSHV ORF19 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| mcp | 1–54 | MCP-interaction window | uniprot |
| nflex | 1–122 | N-terminal segment missing from 7NXQ | literature |
| xtal | 123–549 | Crystallized C-terminal domain | literature |

### xtal 123–549 — Crystallized C-terminal domain

function: Naniima et al. 2021: pentameric C-terminal domain of ORF19; assembly of infectious progeny requires this complex. Capsid maps 6PPB/6PPH include full-length ORF19 at vertices.

homologNote: HSV-1 UL25 crystal 2F5U covers UL25 134–580. EBV BVRF1 has no isolated-domain crystal.

## Gaps

- Thin KSHV mutagenesis literature beyond the 2021 assembly paper.
- Current overlay uses BVRF1 CATC core 10–93. HSV overlay n = 37, RMSD 1.51 Å.

## Citations

- Gong et al. 2019. DOI 10.1016/j.cell.2019.07.035. PDB 6PPB, 6PPH.
- Naniima et al. 2021. PLoS Biol 19:e3001423. DOI 10.1371/journal.pbio.3001423. PDB 7NXQ.
- Bowman et al. 2006. DOI 10.1128/jvi.80.5.2309-2317.2006. HSV comparator only.

PDB DOI: 10.2210/pdb7NXQ/pdb.
