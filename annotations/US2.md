# HSV-1 US2 literature annotation

Priority chain: HSV-1 strain 17 US2, UniProt P06485, 291 aa.
Homolog call: **none**.
Annotation confidence for this pass: thin HSV-1 literature. Most functional papers are HSV-2 or PRV.

This file is HSV-1-priority. HCMV US2 is a different protein that dislocates MHC-I heavy chains. Do not transfer HCMV US2 biology onto HSV-1 US2. HSV-1 MHC-I TAP block is ICP47 / US12, recorded on the US12 page.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| HSV-1 | US2 | P06485 | 17 | 291 | single chain |
| EBV | — | — | — | — | no homolog |
| KSHV | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for US2 lists only `hsv: US2`. `homologSource` is null.
- UniProt P06485 function comment is empty. Interaction: host KRT18.

Current trio JSON `US2.json`: `fit.core` is `[121, 180]` with note “No shared globular core — models are not overlaid.” This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false. No experimental HSV-1 US2 structure.

Published facts:

- UniProt: initiator Met removed; chain 2–291; disordered 251–270; N-acetyl Gly2.
- Jiang et al. 1998: HSV-2 US2 is a 39 kDa virion protein; US2-null HSV-2 remained virulent in mice after footpad inoculation. DOI 10.1099/0022-1317-79-11-2777. HSV-2 result.
- Goshima et al. 2001: HSV-2 US2 interacts with cytokeratin 18; N-terminal half, especially aa 42–77 of HSV-2 US2, is important. DOI 10.1007/s007050170030. HSV-2 numbering, not remapped onto P06485.
- Lyman et al. 2006: PRV Us2 binds ERK and sequesters it from the nucleus. DOI 10.1128/jvi.00592-06. PRV result, not an HSV-1 residue map.

Recommended overlay core for a later rebuild: none.

## Ligands

No experimental HSV-1 US2 complex.

## Sections (HSV-1 US2 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–250 | Body before the disordered C-terminus | predicted |
| cdis | 251–270 | Disordered C-terminal stretch | uniprot |
| ctail | 271–291 | C-terminal tail | predicted |
| e267k | 267 | Intrastrain variant E267K | literature |

### nterm 1–250 — Body before the disordered C-terminus

function: UniProt interaction with KRT18. HSV-2 cytokeratin mapping (Goshima et al. 2001) is not remapped onto P06485. No HSV-1 point mutant was read here.

homologNote: No homolog window. HCMV US2 MHC-I dislocation (Wiertz et al. 1996 is HCMV US11; HCMV US2 is a separate immunoevasin) is not HSV-1 US2 biology.

### cdis 251–270 — Disordered C-terminal stretch

function: UniProt disordered 251–270. Confidence `uniprot`.

homologNote: No homolog window.

### ctail 271–291 — C-terminal tail

function: Chain ends at 291. Nested Jones et al. 2019 E267K is a Glasgow strain 17 syn+ intrastrain sequence variant, not a functional domain mutant.

homologNote: No homolog window. Confidence `predicted`.

### e267k 267 — Intrastrain variant E267K

function: Jones et al. 2019 printed US2 E267K on a Glasgow strain 17 syn+ isolate versus reference JN555585.1. Catalog P06485 residue 267 is E. This is an intrastrain sequence variant, not a functional domain mutant. Goshima et al. 2001 HSV-2 US2 42–77 was not remapped onto P06485.

homologNote: No homolog window.

## Whole-protein HSV-1 function

HSV-1 US2 is a tegument protein with thin HSV-1-specific functional literature. UniProt records KRT18 interaction. Cytokeratin and ubiquitin-binding results in the papers read here are HSV-2. ERK sequestration is PRV. Thin-literature gene.

## Gaps

- Homolog call is none.
- HSV-1-specific mechanism is thin.
- HSV-2 and PRV papers are labeled and not remapped.
- No experimental structure.
- Current trio JSON sections are UniProt seeds with empty function text.

## Displayed model

Displayed HSV-1 US2 ribbon: strain-17 ColabFold model UniProt P06485, length 291, mean Cα pLDDT 69.15, path `public/structures/US2/priority.pdb`. AlphaFold DB prediction API for P06485 returns HTTP 404, and `AF-P06485-F1-model_v4.pdb` / `v6.pdb` return HTTP 404. UniProt P06485 still lists an AlphaFoldDB xref; that xref is not a live strain-17 model. Overlay PDBs were not rewritten.

## Citations

- Goshima et al. 2001. The US2 gene product of herpes simplex virus type 2 interacts with cytokeratin 18. Arch Virol 146:2201–2209. DOI 10.1007/s007050170030. PMID 11765921. HSV-2 paper.
- Jiang et al. 1998. Characterization of the herpes simplex virus type 2 (HSV-2) US2 gene product and a US2-deficient HSV-2 mutant. J Gen Virol 79:2777–2784. DOI 10.1099/0022-1317-79-11-2777. PMID 9820154. HSV-2 paper.
- Lyman et al. 2006. Localization of ERK/MAP kinase is regulated by the alphaherpesvirus tegument protein Us2. J Virol 80:7159–7168. DOI 10.1128/jvi.00592-06. PMID 16809321. PRV paper.
- McGeoch et al. 1985. Sequence determination and genetic content of the short unique region in the genome of herpes simplex virus type 1. J Mol Biol 181:1–13. DOI 10.1016/0022-2836(85)90320-1. PMID 2984429.
- Jones et al. 2019. Genetic and phenotypic intrastrain variation in herpes simplex virus type 1 Glasgow strain 17 syn+-derived viruses. J Gen Virol 100:1701–1713. DOI 10.1099/jgv.0.001343. PMID 31661047.
