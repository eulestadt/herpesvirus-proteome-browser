# KSHV ORF24 — viral TBP mimic for late promoters

Priority chain: KSHV GK18 ORF24, UniProt F5HFD2, 752 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF24`. UniProt family name UL87 is not a catalog overlay edge.
Annotation confidence for this pass: `literature` where a paper names the cut.

Numbering: F5HFD2 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF24 | F5HFD2 | GK18 | 752 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: EBV BcRF1, HCMV UL87, MHV-68 ORF24. Davis et al. 2015 show those proteins also bind Pol II. Catalog does not list those edges.

Current trio JSON `ORF24.json`: pipeline `fit.core` `[220, 340]` with note “No shared globular core — models are not overlaid.” That window is not the TBP-like DNA domain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental ORF24 structure was found. Overlay core: none. `hasCore` stays false.

- Davis et al. 2015: ORF24 is 752 aa with a central 209-aa conserved domain. Pol II binding maps exclusively to the N-terminus (aa 1–401). Invariant stretch includes three leucines; RAAAG mutation of those leucines abolishes Pol II binding. F5HFD2 72–76 is RLLLG; L73–L75 are the three leucines named by Castañeda et al. 2020.
- Davis et al. 2015: purified ORF24 binds a TATT-containing K8.1 late promoter and not the ORF57 TATA early promoter. N425A/N427A and N518A/N520A abrogate K8.1 binding and late-gene rescue. F5HFD2 residues 425, 427, 518, and 520 are Asn.
- Davis et al. 2016: ORF34 binds the ORF24 N-terminus. Fragment 1–339 binds ORF34; 1–322 does not. R328A abolishes ORF34 binding and leaves Pol II binding intact. F5HFD2 residue 328 is Arg. UniProt mutagenesis 328: marked defects in late gene expression.
- Castañeda et al. 2020: ORF24 N-terminal domain contacts the Pol II CTD directly through the conserved leucine motif.

Recommended overlay core: none.

## Ligands

No experimental ORF24–DNA or ORF24–Pol II complex was found. Do not seat a TBP–TATA crystal as an ORF24 ligand.

## Sections (KSHV ORF24 numbering, F5HFD2)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ntd | 1–401 | N-terminal Pol II and ORF34 domain | literature |
| rlllg | 72–76 | RLLLG Pol II motif | literature |
| r328 | 328 | ORF34-contact arginine R328 | literature |
| mid | 402–752 | Central TBP-like domain and C-terminus | literature |
| asn1 | 425–427 | DNA-contact asparagines N425 N427 | literature |
| asn2 | 518–520 | DNA-contact asparagines N518 N520 | literature |

### ntd 1–401 — N-terminal Pol II and ORF34 domain

function: Davis et al. 2015: Pol II binding maps to aa 1–401. Davis et al. 2016: ORF34 also binds this N-terminus; RNAP II co-purifies with ORF34 only when the ORF24 N-terminus is present.

homologNote: No homolog window.

### rlllg 72–76 — RLLLG Pol II motif

function: Davis et al. 2015: mutation of the three leucines to alanine (RAAAG) abolishes Pol II binding and late-gene rescue. Castañeda et al. 2020 name L73–75. F5HFD2 72–76 is RLLLG.

homologNote: No homolog window.

### r328 328 — ORF34-contact arginine R328

function: Davis et al. 2016: R328A abrogates ORF34 binding, leaves RNAP II binding intact, and causes marked late-gene and virion defects. UniProt mutagenesis records the same residue. F5HFD2 residue 328 is Arg.

homologNote: No homolog window.

### mid 402–752 — Central TBP-like domain and C-terminus

function: Davis et al. 2015: central conserved domain binds TATT late promoters. The paper states a 209-aa conserved domain and does not print the exact start and end residues in the text read here. DNA-contact asparagines at 425/427 and 518/520 sit in this half of the chain.

homologNote: No homolog window.

### asn1 425–427 — DNA-contact asparagines N425 N427

function: Davis et al. 2015: N425A/N427A abrogates K8.1 promoter binding without impairing Pol II binding. F5HFD2 425 and 427 are Asn.

homologNote: No homolog window.

### asn2 518–520 — DNA-contact asparagines N518 N520

function: Davis et al. 2015: N518A/N520A abrogates K8.1 promoter binding. F5HFD2 518 and 520 are Asn.

homologNote: No homolog window.

## Whole-protein KSHV function

ORF24 is the KSHV TBP mimic that binds TATT late promoters and recruits RNA Pol II (Davis et al. 2015; Castañeda et al. 2020). ORF34 binding through R328 is required to assemble the late-gene complex (Davis et al. 2016). An ORF24 stop virus fails late gene expression without blocking early genes or DNA replication (Davis et al. 2015).

## Gaps

- No experimental ORF24 structure.
- Exact bounds of the 209-aa conserved domain were not printed in the Davis 2015 text read here.
- Pipeline core 220–340 overlaps R328 and is not the TBP-like DNA window.
- This file does not rewrite `public/data/trios/ORF24.json`.

## Citations

- Castañeda et al. 2020. The gammaherpesviral TATA-box-binding protein directly interacts with the CTD of host RNA Pol II to direct late gene transcription. PLoS Pathog 16:e1008843. DOI 10.1371/journal.ppat.1008843.
- Davis et al. 2015. Global mapping of herpesvirus-host protein complexes reveals a transcription strategy for late genes. Mol Cell 57:349–360. DOI 10.1016/j.molcel.2014.11.026. PMID 25544563.
- Davis et al. 2016. Interaction between ORF24 and ORF34 in the Kaposi's sarcoma-associated herpesvirus late gene transcription factor complex is essential for viral late gene expression. J Virol 90:599–604. DOI 10.1128/jvi.02157-15. PMID 26468530.
