# EBV BVRF1 — capsid vertex component 2

Literature pass for the herpesvirus proteome browser. EBV structures and EBV numbering. HSV-1 UL25 papers are labeled homolog notes.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Gene | BVRF1 |
| UniProt | P03233, 570 aa, reviewed |
| Protein | Capsid vertex component 2 |
| Sequence source | UniProt P03233 |

UniProt FUNCTION: vertex-specific encapsidation component; links capsid to tegument through the large tegument protein. Region 1–54 interacts with MCP (HAMAP). Disordered 102–123.

## Homolog call

Catalog homologs: KSHV ORF19 and HSV-1 UL25.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BVRF1 | P03233 | B95-8 | 570 |
| KSHV | ORF19 | Q2HRB3 | GK18 | 549 |
| HSV-1 | UL25 | P10209 | 17 | 580 |

MAFFT: BVRF1 vs ORF19 42.8% id / 58.7% sim, n=537; BVRF1 vs UL25 24.2% id / 39.3% sim, n=524.

Current trio JSON `BVRF1.json`: `fit.core` `[10, 93]`, KSHV n=64 RMSD 1.05 Å, HSV n=37 RMSD 1.51 Å. That window is the N-terminal CATC fragment. The previous 489–566 window was a pLDDT island. Nested literature rows n1093, n2087, and mcp291 have non-empty function text.

## Published domain / core cut

- Liu et al. 2020: PDB 6W2D / 6W2E; BVRF1 chains w/x = 1–570. RCSB maps to P03233. DOI 10.1038/s41564-020-0758-1
- Li et al. 2020: PDB 7BQX / 7BR7; BVRF1 chains G/K = 1–570. RCSB maps to P03233. Printed N-terminal copies a.a. 10–93 and a.a. 20–87, and head-domain MCP contact 291–314. DOI 10.1038/s41422-020-0363-0

No dedicated EBV BVRF1 crystal of an isolated domain was found. HSV-1 UL25 2F5U is a homolog crystal of UL25 134–580.

**Recommended overlay core:** full-length BVRF1 from the capsid maps, or the C-terminal head if a later rebuild uses the HSV 2F5U window as a labeled homolog cut. Do not treat 489–566 as a literature core.

## Ligands

None on the BVRF1 chains.

## Sections (EBV BVRF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| mcp | 1–54 | MCP-interaction window | uniprot |
| n1093 | 10–93 | Upper N-terminal CATC copy 10–93 (nested) | literature |
| n2087 | 20–87 | Lower N-terminal CATC copy 20–87 (nested) | literature |
| full | 1–570 | Full-length capsid chain | literature |
| dis | 102–123 | Disordered stretch | uniprot |
| mcp291 | 291–314 | Head-domain MCP contact 291–314 (nested) | literature |

### mcp 1–54 — MCP-interaction window

function: UniProt region 1–54 interaction with MCP, HAMAP. The 2020 EBV capsid maps place BVRF1 at vertices. Nested literature rows n1093 10–93 and n2087 20–87 sit inside or overlap UniProt 1–54. No EBV point-mutant paper for 1–54 was read here.

homologNote: HSV-1 UL25 N-terminal 1–47 contacts UL17 and the capsid in Dai & Zhou 2018. That is HSV numbering.

## Gaps

- Thin EBV-specific mutagenesis literature.
- Pipeline core 10–93 is the N-terminal CATC fragment. HSV overlay n = 37, RMSD 1.51 Å. Nested literature rows did not change that overlay core.
- HSV-1 UL25 numbers were not copied onto BVRF1.

## Citations

- Li et al. 2020. DOI 10.1038/s41422-020-0363-0. PDB 7BQX, 7BR7.
- Liu et al. 2020. DOI 10.1038/s41564-020-0758-1. PDB 6W2D, 6W2E.
- Bowman et al. 2006. DOI 10.1128/jvi.80.5.2309-2317.2006. HSV comparator only. PDB 2F5U.
- Dai & Zhou 2018. DOI 10.1126/science.aao7298. HSV comparator only.
