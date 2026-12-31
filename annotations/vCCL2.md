# KSHV vCCL2 / vMIP-II literature annotation

Priority chain: KSHV GK18 vCCL2 / vMIP-II, UniProt Q98157, 94 aa.
Homolog call: **none**. K4 and K6 are other KSHV chemokines, not catalog homologs of vCCL2.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | vCCL2 / vMIP-II | Q98157 | GK18 | 94 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for vCCL2 lists only `kshv: vCCL2`. `homologSource` is null.
- Kledal et al. 1997: vMIP-II is a broad-spectrum chemokine antagonist. Host-receptor pharmacology. DOI 10.1126/science.277.5332.1656

Current trio JSON `vCCL2.json`: `fit.core` is `[32, 93]` with note “No shared globular core — models are not overlaid.” That window is a pLDDT island. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false.

Published experimental cuts on Q98157:

- UniProt: signal 1–20; mature chain 21–94; disulfides 34–58 and 35–74.
- Kledal et al. 1997: antagonist of CCR1, CCR2, CCR5, and CXCR4. DOI 10.1126/science.277.5332.1656
- Fernandez et al. 2000: crystal of vMIP-II (PDB 1CM9). DOI 10.1021/bi001166f
- Qin et al. 2015: CXCR4–vMIP-II crystal (PDB 4RWS). DOI 10.1126/science.1261064
- Lüttichau et al. 2007: vCCL2 is a broad XCR1 antagonist. DOI 10.1074/jbc.m702001200
- Szpakowska et al. 2016: vCCL2 is an ACKR3 / CXCR7 agonist. DOI 10.1016/j.bcp.2016.05.012

Recommended overlay core for a later rebuild: none.

## Ligands

Experimental complexes only.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1CM9 | X-ray 2.10 Å | none | Fernandez 2000. UniProt 21–94. |
| 1VMP / 1HHV / 1HFG / 1HFN | NMR | none | Solution structures of mature vMIP-II. |
| 1HFF | NMR | none | N-terminal peptide. |
| 2FHT / 2FJ2 | X-ray | none | Li, Liu & Cao 2007 synthetic vMIP-II. DOI 10.1002/prot.21172 |
| 4RWS | X-ray 3.10 Å | CXCR4 | Qin 2015. UniProt 24–94. |

## Sections (KSHV vCCL2 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| sig | 1–20 | Signal peptide | uniprot |
| nmat | 21–33 | Mature N-terminus before the first disulfide | literature |
| core | 34–79 | Chemokine core with two disulfides | literature |
| ctail | 80–94 | C-terminal helix | literature |

### sig 1–20 — Signal peptide

function: UniProt signal 1–20.

homologNote: No homolog window.

### nmat 21–33 — Mature N-terminus before the first disulfide

function: UniProt mature chain starts at 21. Fernandez 1CM9 starts at 21. The N-terminal peptide is required for receptor engagement in chemokine pharmacology; a vCCL2 N-terminal deletion map was not re-read here.

homologNote: No homolog window.

### core 34–79 — Chemokine core with two disulfides

function: UniProt disulfides Cys34–Cys58 and Cys35–Cys74. Fernandez et al. 2000 crystal fold.

homologNote: No homolog window.

### ctail 80–94 — C-terminal helix

function: UniProt helix 80–88. Chain ends at 94. Qin et al. 2015 CXCR4 complex.

homologNote: No homolog window.

## Whole-protein KSHV function

vCCL2 / vMIP-II is a secreted chemokine that antagonizes several inflammatory receptors and agonizes CCR3, CCR8, and ACKR3 (Kledal et al. 1997; Sozzani et al. 1998; Szpakowska et al. 2016).

## Gaps

- Homolog call is none.
- 2FHT / 2FJ2: Li, Liu & Cao 2007, Proteins 67:243–246. DOI 10.1002/prot.21172.
- Pipeline core 32–93 is a pLDDT island.
- Current trio JSON sections are UniProt seeds with empty function text.

## Citations

- Fernandez et al. 2000. Comparison of the structure of vMIP-II with eotaxin-1, RANTES, and MCP-3 suggests a unique mechanism for CCR3 activation. Biochemistry 39:12837–12844. DOI 10.1021/bi001166f. PMID 11041848. PDB 1CM9.
- Kledal et al. 1997. A broad-spectrum chemokine antagonist encoded by Kaposi's sarcoma-associated herpesvirus. Science 277:1656–1659. DOI 10.1126/science.277.5332.1656. PMID 9287217.
- Lüttichau et al. 2007. Kaposi sarcoma-associated herpes virus targets the lymphotactin receptor with both a broad spectrum antagonist vCCL2 and a highly selective and potent agonist vCCL3. J Biol Chem 282:17794–17805. DOI 10.1074/jbc.m702001200.
- Qin et al. 2015. Crystal structure of the chemokine receptor CXCR4 in complex with a viral chemokine. Science 347:1117–1122. DOI 10.1126/science.1261064. PMID 25612609. PDB 4RWS.
- Sozzani et al. 1998. The viral chemokine macrophage inflammatory protein-II is a selective Th2 chemoattractant. Blood 92:4036–4039. DOI 10.1182/blood.v92.11.4036.
- Li, Liu & Cao 2007. Crystal structure of chemically synthesized vMIP-II. Proteins 67:243–246. DOI 10.1002/prot.21172. PDB 2FHT, 2FJ2.
- Szpakowska et al. 2016. Human herpesvirus 8-encoded chemokine vCCL2/vMIP-II is an agonist of the atypical chemokine receptor ACKR3/CXCR7. Biochem Pharmacol 114:14–21. DOI 10.1016/j.bcp.2016.05.012. PMID 27238288.

PDB DOIs: 10.2210/pdb1CM9/pdb; 10.2210/pdb4RWS/pdb; 10.2210/pdb2FHT/pdb; 10.2210/pdb2FJ2/pdb.
