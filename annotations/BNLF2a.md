# EBV BNLF2a literature annotation

Priority chain: EBV B95-8 BNLF2a, UniProt P0C739, 60 aa.
Homolog call: **none**. HSV-1 ICP47 / US12 is a TAP inhibitor analog only. BNLF2a and ICP47 are not sequence homologs and are not overlaid.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. ICP47 biology is cited only as an analog comparison grounded in the BNLF2a papers.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BNLF2a | P0C739 | B95-8 | 60 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: HSV-1 ICP47 / US12 (UniProt P03170, strain 17, 88 aa), **not superimposed**.

Why the call is none:

- Catalog `homologs` for BNLF2a lists only `ebv: BNLF2a`. `homologSource` is null.
- Hislop et al. 2007: BNLF2a blocks TAP peptide and ATP binding. The same paper uses ICP47 as a TAP-inhibitor control. That comparison does not create a homolog edge. DOI 10.1084/jem.20070256

Current trio JSON `BNLF2a.json`: `fit` is null. UniProt-seeded sections with empty function text. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on P0C739:

- Hislop et al. 2007: 60-aa BNLF2a interacts with TAP and inhibits peptide and ATP binding; blocks HLA-A, -B, and -C recognition. DOI 10.1084/jem.20070256
- Horst et al. 2009: BNLF2a lacks an N-terminal signal sequence; hydrophobic C-terminus; colocalizes with TAP in the ER; TAP2 required for peptide-loading-complex association; tapasin dispensable. DOI 10.4049/jimmunol.0803218
- Horst et al. 2011: tail-anchored protein; hydrophilic N-terminus cytosolic; hydrophobic C-terminus inserted post-translationally by Asna1/TRC40; C-terminal tail anchor for membrane integration and ER retention; cytosolic N-terminus inhibits TAP. DOI 10.4049/jimmunol.1002656
- UniProt: disordered 14–34; transmembrane 41–59.

Recommended overlay core for a later rebuild: none. No experimental BNLF2a structure. RCSB UniProt search for P0C739 returned no hit.

## Ligands

No experimental BNLF2a complex.

## Sections (EBV BNLF2a numbering)

Ranges are inclusive on P0C739. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| ncyto | 1–40 | Cytosolic N-terminus / TAP-inhibitory domain | literature |
| polar | 14–34 | Polar disordered stretch (nested in ncyto) | uniprot |
| tail | 41–60 | C-terminal tail anchor | literature |

### ncyto 1–40 — Cytosolic N-terminus / TAP-inhibitory domain

function: Horst et al. 2011: cytosolic N-terminus accomplishes TAP inhibition; C-terminal tail anchor is separable. Hislop et al. 2007: BNLF2a blocks both peptide and ATP binding to TAP. UniProt disordered 14–34 sits inside this cytosolic stretch. No published point mutant of a named residue in 1–40 was read here.

homologNote: No homolog window. Hislop et al. 2007 used an ICP47 peptide as a TAP-inhibition control. ICP47 active domain is HSV-1 US12 residues 2–35 (Neumann et al. 1997) and is not superimposed. ICP47 blocks peptide binding to TAP; Hislop et al. 2007 report that BNLF2a blocks peptide and ATP binding. Those are different published mechanisms.

### polar 14–34 — Polar disordered stretch (nested)

function: UniProt disordered 14–34; compositional bias 14–26 polar. Nested inside the cytosolic domain. Confidence `uniprot` for the bounds.

homologNote: No homolog window.

### tail 41–60 — C-terminal tail anchor

function: UniProt transmembrane 41–59. Horst et al. 2009: hydrophobic C-terminus. Horst et al. 2011: tail anchor inserted by Asna1/TRC40; required for ER retention. Sequence 41–60 is LRLLLVVLCVLFGLLCLLLI.

homologNote: No homolog window. ICP47 is a cytosolic TAP inhibitor without this EBV tail-anchor mechanism (York et al. 1994; Frueh et al. 1995). That is an analog comparison, not an overlay.

## Whole-protein EBV function

BNLF2a is an early lytic TAP inhibitor that reduces HLA class I antigen presentation (Hislop et al. 2007; Horst et al. 2009). Membrane insertion uses the host tail-anchor pathway (Horst et al. 2011).

## Gaps

- Homolog call is none. ICP47 is an analog only.
- No experimental structure.
- No residue-level alanine scan of the cytosolic domain was read in this pass.
- Current trio JSON sections are UniProt seeds with empty function text. This file does not rewrite `public/data/trios/BNLF2a.json`.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Frueh et al. 1995. A viral inhibitor of peptide transporters for antigen presentation. Nature 375:415–418. DOI 10.1038/375415a0. Analog comparison only.
- Hislop et al. 2007. A CD8+ T cell immune evasion protein specific to Epstein-Barr virus and its close relatives in Old World primates. J Exp Med 204:1863–1873. DOI 10.1084/jem.20070256. PMID 17620360.
- Horst et al. 2009. Specific targeting of the EBV lytic phase protein BNLF2a to the transporter associated with antigen processing results in impairment of HLA class I-restricted antigen presentation. J Immunol 182:2313–2324. DOI 10.4049/jimmunol.0803218. PMID 19201886.
- Horst et al. 2011. EBV protein BNLF2a exploits host tail-anchored protein integration machinery to inhibit TAP. J Immunol 186:3594–3605. DOI 10.4049/jimmunol.1002656. PMID 21296983.
- Neumann et al. 1997. The active domain of the herpes simplex virus protein ICP47: a potent inhibitor of the transporter associated with antigen processing. J Mol Biol 272:484–492. DOI 10.1006/jmbi.1997.1282. Analog comparison only.
- York et al. 1994. A cytosolic herpes simplex virus protein inhibits antigen presentation to CD8+ T lymphocytes. Cell 77:525–535. DOI 10.1016/0092-8674(94)90215-1. Analog comparison only.
