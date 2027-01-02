# KSHV ORF49 — early lytic cofactor of RTA / AP-1 promoters

Priority chain: KSHV GK18 ORF49, UniProt Q2HR83, 302 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF49`.
Annotation confidence for this pass: `literature` for the González 2006 functional claims and the Chung et al. 2018 ΔN 2–36 window.

Numbering: Q2HR83 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF49 | Q2HR83 | GK18 | 302 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: EBV BRRF1. González et al. 2006: limited sequence homology; same relative orientation next to RTA. Catalog does not list that edge. ORF50 / RTA is a different catalog gene and is not rewritten here.

Current trio JSON `ORF49.json`: pipeline `fit.core` `[14, 132]` with note “No shared globular core — models are not overlaid.” Overlay PDBs were not edited.

## Published domain / core cut

Overlay core: none. `hasCore` stays false.

- González et al. 2006: ORF49 lies adjacent to ORF50 on the opposite strand. Unspliced transcript encodes a 30-kDa protein with early kinetics, nuclear and cytoplasmic. ORF49 alone weakly activates ORF57, vGPCR, and K8 promoters; with ORF50 it augments those AP-1-containing promoters. ORF49 induces c-Jun, JNK, and p38 phosphorylation. No cooperation with ORF50 on vIL-6, ORF50, PAN, or DNA polymerase promoters in the assays reported.
- Chung et al. 2018: ORF49 KSHV interacts with PARP-1. Printed deletion of amino acids 2–36. The ΔN mutant failed to bind PARP-1. Catalog Q2HR83 residues 2–36 are `TSRRPLKDHLFNHLFRYHYPSWDQILQELDTLSVA`. DOI 10.1107/S2052252518013854.
- Hew et al. 2017 cloned amino acids 1 to 301, reported cloning mutations Q140P and Q179E, and PDB 5IPX carries E179. Catalog Q2HR83 is 302 aa, residue 140 is already P, and residue 179 is Q. Those crystal bounds were not landed. DOI 10.1128/jvi.01947-16.
- UniProt Q2HR83: activates host JNK/p38 pathways needed for reactivation and replication; transcriptional activation through host JUN of several ORF50-responsive promoters (González et al. 2006). Similarity: herpesviridae BBRF1 family. The UniProt family name BBRF1 and the González EBV name BRRF1 are both recorded; neither is a catalog edge.

## Ligands

No experimental ORF49 complex was found.

## Sections (KSHV ORF49 numbering, Q2HR83)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–302 | Full chain | predicted |
| dn236 | 2–36 | ORF49 ΔN 2–36 | literature |

### chain 1–302 — Full chain

function: González et al. 2006 characterize the full-length protein. Nested window 2–36 is the Chung et al. 2018 deletion. Live `fit.core` is 14–132. Models are not overlaid.

homologNote: No homolog window. Confidence `predicted`.

### dn236 2–36 — ORF49 ΔN 2–36

function: Chung et al. 2018 deleted amino acids 2–36. The mutant failed to interact with PARP-1.

homologNote: MHV-68 vPIP ΔN 2–26 is murine numbering and was not copied onto ORF49.

## Whole-protein KSHV function

ORF49 is an early KSHV lytic protein that cooperates with RTA on AP-1-containing promoters and activates JNK/p38–c-Jun signaling (González et al. 2006). Chung et al. 2018: ORF49 binds PARP-1 and the N-terminal 2–36 deletion loses that interaction.

## Gaps

- Hew et al. 2017 crystal bounds were not landed because PDB 5IPX has E179 and catalog Q2HR83 has Q179.
- Pipeline `fit.core` is `[14, 132]`. Models are not overlaid.

## Citations

- Chung et al. 2018. IUCrJ 5:866–879. DOI 10.1107/S2052252518013854.
- González et al. 2006. Identification and characterization of the Orf49 protein of Kaposi's sarcoma-associated herpesvirus. J Virol 80:3062–3070. DOI 10.1128/jvi.80.6.3062-3070.2006. PMID 16501115.
- Hew et al. 2017. J Virol 91:e01947-16. DOI 10.1128/jvi.01947-16.
- Russo et al. 1996. Nucleotide sequence of the Kaposi sarcoma-associated herpesvirus (HHV8). Proc Natl Acad Sci USA 93:14862–14867. DOI 10.1073/pnas.93.25.14862.
