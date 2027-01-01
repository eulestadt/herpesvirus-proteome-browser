# KSHV ORF49 — early lytic cofactor of RTA / AP-1 promoters

Priority chain: KSHV GK18 ORF49, UniProt Q2HR83, 302 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF49`.
Annotation confidence for this pass: `literature` for the González 2006 functional claims; residue cuts are absent.

Numbering: Q2HR83 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF49 | Q2HR83 | GK18 | 302 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: EBV BRRF1. González et al. 2006: limited sequence homology; same relative orientation next to RTA. Catalog does not list that edge. ORF50 / RTA is a different catalog gene and is not rewritten here.

Current trio JSON `ORF49.json`: pipeline `fit.core` `[14, 132]` with note “No shared globular core — models are not overlaid.” This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental structure and no residue map were read. Overlay core: none. `hasCore` stays false.

- González et al. 2006: ORF49 lies adjacent to ORF50 on the opposite strand. Unspliced transcript encodes a 30-kDa protein with early kinetics, nuclear and cytoplasmic. ORF49 alone weakly activates ORF57, vGPCR, and K8 promoters; with ORF50 it augments those AP-1-containing promoters. ORF49 induces c-Jun, JNK, and p38 phosphorylation. No cooperation with ORF50 on vIL-6, ORF50, PAN, or DNA polymerase promoters in the assays reported.
- UniProt Q2HR83: activates host JNK/p38 pathways needed for reactivation and replication; transcriptional activation through host JUN of several ORF50-responsive promoters (González et al. 2006). Similarity: herpesviridae BBRF1 family. The UniProt family name BBRF1 and the González EBV name BRRF1 are both recorded; neither is a catalog edge.

## Ligands

No experimental ORF49 complex was found.

## Sections (KSHV ORF49 numbering, Q2HR83)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–302 | Full chain; no published residue cut | predicted |

### chain 1–302 — Full chain; no published residue cut

function: González et al. 2006 characterize the full-length protein. No domain deletion or point mutant was read here. Live `fit.core` is 14–132. Models are not overlaid.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

ORF49 is an early KSHV lytic protein that cooperates with RTA on AP-1-containing promoters and activates JNK/p38–c-Jun signaling (González et al. 2006).

## Gaps

- Thin residue-level literature.
- No experimental structure.
- Pipeline `fit.core` is `[14, 132]`. Models are not overlaid.
- This file does not rewrite `public/data/trios/ORF49.json`.

## Citations

- González et al. 2006. Identification and characterization of the Orf49 protein of Kaposi's sarcoma-associated herpesvirus. J Virol 80:3062–3070. DOI 10.1128/jvi.80.6.3062-3070.2006. PMID 16501115.
- Russo et al. 1996. Nucleotide sequence of the Kaposi sarcoma-associated herpesvirus (HHV8). Proc Natl Acad Sci USA 93:14862–14867. DOI 10.1073/pnas.93.25.14862.
