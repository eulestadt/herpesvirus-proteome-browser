# KSHV ORF28 — small virion membrane protein

Priority chain: KSHV GK18 ORF28, UniProt F5HI25, 102 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF28`.
Annotation confidence for this pass: `uniprot` for the transmembrane helix; virion detection is `literature`.

Numbering: F5HI25 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF28 | F5HI25 | GK18 | 102 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: EBV BDLF3 / gp150. Zhu et al. 2005: sequence homology is limited; both proteins are predicted type I membrane proteins; the KSHV extracellular domain is much shorter. Catalog does not list that edge.

Current trio JSON `ORF28.json`: `fit` is null. UniProt-seeded TM 28–48. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental structure. Overlay core: none. `hasCore` stays false.

- UniProt F5HI25: host membrane; transmembrane helix 28–48.
- Zhu et al. 2005: ORF28 is 102 aa; predicted type I membrane protein; listed as a glycoprotein-envelope candidate by similarity to EBV BDLF3, not by a KSHV glycosylation blot in the text read here.
- Nabiee et al. 2020: ORF28 is among trypsin-sensitive virion glycoproteins.

## Ligands

No experimental ORF28 complex was found.

## Sections (KSHV ORF28 numbering, F5HI25)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ecto | 1–27 | Predicted N-terminal ectodomain | uniprot |
| tm | 28–48 | Transmembrane helix | uniprot |
| cyto | 49–102 | Predicted C-terminal cytoplasmic tail | uniprot |

### ecto 1–27 — Predicted N-terminal ectodomain

function: UniProt TM starts at 28, so 1–27 is the predicted N-terminal segment. Zhu et al. 2005 describe a short predicted extracellular domain relative to EBV BDLF3. No published KSHV point mutant of 1–27 was read here.

homologNote: No homolog window. Confidence `uniprot`.

### tm 28–48 — Transmembrane helix

function: UniProt transmembrane 28–48. Sequence LITVLFLLVIGACVYCCIRVF. No published TM deletion was read here.

homologNote: No homolog window. Confidence `uniprot`.

### cyto 49–102 — Predicted C-terminal cytoplasmic tail

function: Residues after the UniProt TM. No published point mutant of 49–102 was read here.

homologNote: No homolog window. Confidence `uniprot`.

## Whole-protein KSHV function

ORF28 is a 102-aa KSHV membrane protein detected in virions (Zhu et al. 2005; Nabiee et al. 2020). UniProt places it on the host membrane and viral envelope. A KSHV ORF28-null functional paper with a verified primary journal DOI was not used in this pass.

## Gaps

- Thin KSHV functional literature.
- Glycosylation of KSHV ORF28 was not confirmed by a blot in the papers read here.
- No experimental structure.
- This file does not rewrite `public/data/trios/ORF28.json`.

## Citations

- Nabiee et al. 2020. An update of the virion proteome of Kaposi sarcoma-associated herpesvirus. Viruses 12:1382. DOI 10.3390/v12121382.
- Zhu et al. 2005. Virion proteins of Kaposi's sarcoma-associated herpesvirus. J Virol 79:800–811. DOI 10.1128/jvi.79.2.800-811.2005.
