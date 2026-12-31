# KSHV ORF4 / KCP literature annotation

Priority chain: KSHV GK18 ORF4 / complement control protein, UniProt Q2HRD4, 550 aa.
Homolog call: **none**. Human complement regulators are host analogs, not herpesvirus homolog edges.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF4 / KCP | Q2HRD4 | GK18 | 550 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for ORF4 lists only `kshv: ORF4`. `homologSource` is null.
- Spiller et al. 2003: ORF4 is a complement regulator with CCP / sushi modules. Host-family homology. DOI 10.1128/jvi.77.1.592-599.2003

Current trio JSON `ORF4.json`: `fit.core` is `[42, 269]` with note “No shared globular core — models are not overlaid.” That window is a pLDDT island covering sushi modules, not a crystal cut. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false. No experimental ORF4 structure.

Published facts:

- UniProt: signal 1–19; chain 20–550; sushi 1 23–83; sushi 2 84–150; sushi 3 151–209; sushi 4 210–268; TM 528–548; disordered 269–338, 387–408, 420–516.
- Spiller et al. 2003: ORF4 accelerates decay of C3 convertases and is a cofactor for factor I cleavage of C4b and C3b. DOI 10.1128/jvi.77.1.592-599.2003
- Mark et al. 2004: KCP mimics human complement-regulatory mechanisms. DOI 10.1074/jbc.m407558200
- Spiller et al. 2006: dissection of virion-associated KCP regions; sushi modules and the C-terminal region contribute differently to complement regulation and heparin binding. DOI 10.1128/jvi.80.8.4068-4078.2006

Recommended overlay core for a later rebuild: none.

## Ligands

No experimental ORF4 complex.

## Sections (KSHV ORF4 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| sig | 1–19 | Signal peptide | uniprot |
| sushi1 | 20–83 | Sushi 1 / CCP1 | literature |
| sushi2 | 84–150 | Sushi 2 / CCP2 | literature |
| sushi3 | 151–209 | Sushi 3 / CCP3 | literature |
| sushi4 | 210–268 | Sushi 4 / CCP4 | literature |
| mid | 269–527 | Post-sushi extracellular / disordered stretch | literature |
| tm | 528–548 | Transmembrane helix | uniprot |
| ctail | 549–550 | C-terminal residues after TM | predicted |

### sig 1–19 — Signal peptide

function: UniProt signal 1–19.

homologNote: No homolog window.

### sushi1 20–83 — Sushi 1 / CCP1

function: UniProt sushi 1 23–83; disulfides 25–68 and 53–81; N-glycan Asn63. Spiller et al. 2003/2006 complement-regulatory activity maps to the CCP cassette.

homologNote: No homolog window.

### sushi2 84–150 — Sushi 2 / CCP2

function: UniProt sushi 2 84–150; disulfides 86–131 and 116–148; N-glycan Asn111.

homologNote: No homolog window.

### sushi3 151–209 — Sushi 3 / CCP3

function: UniProt sushi 3 151–209; disulfides 153–194 and 180–207; N-glycan Asn197.

homologNote: No homolog window.

### sushi4 210–268 — Sushi 4 / CCP4

function: UniProt sushi 4 210–268; disulfides 212–254 and 240–266; N-glycan Asn255. Spiller et al. 2006 dissect contributions of individual CCP modules.

homologNote: No homolog window.

### mid 269–527 — Post-sushi extracellular / disordered stretch

function: UniProt disordered windows 269–338, 387–408, 420–516. Spiller et al. 2006: C-terminal region contributes to heparin binding. Many N-glycan sites sit in this stretch. No published point mutant of a named residue in 269–527 was read here beyond the Spiller deletion series.

homologNote: No homolog window.

### tm 528–548 — Transmembrane helix

function: UniProt TM 528–548. ORF4 can be virion-associated (Spiller et al. 2006).

homologNote: No homolog window. Confidence `uniprot`.

### ctail 549–550 — C-terminal residues after TM

function: UniProt chain ends at 550. Residues 549–550 are Phe-Arg. No published point mutant was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

ORF4 / KCP inhibits complement by decay acceleration and factor I cofactor activity and binds heparin (Spiller et al. 2003; Mark et al. 2004; Spiller et al. 2006).

## Gaps

- Homolog call is none.
- No experimental structure.
- Pipeline core 42–269 is a pLDDT island.
- Exact Spiller 2006 deletion bounds were not remapped residue-by-residue in this pass.
- Current trio JSON sections are UniProt seeds with empty function text.

## Citations

- Mark et al. 2004. The Kaposi's sarcoma-associated herpesvirus complement control protein mimics human molecular mechanisms for inhibition of the complement system. J Biol Chem 279:45093–45101. DOI 10.1074/jbc.m407558200. PMID 15304516.
- Spiller et al. 2003. Complement regulation by Kaposi's sarcoma-associated herpesvirus ORF4 protein. J Virol 77:592–599. DOI 10.1128/jvi.77.1.592-599.2003. PMID 12477863.
- Spiller et al. 2006. Dissecting the regions of virion-associated Kaposi's sarcoma-associated herpesvirus complement control protein required for complement regulation and cell binding. J Virol 80:4068–4078. DOI 10.1128/jvi.80.8.4068-4078.2006. PMID 16571823.
