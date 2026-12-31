# KSHV ORF74 / vGPCR literature annotation

Priority chain: KSHV GK18 ORF74 / vGPCR, UniProt Q98146, 342 aa.
Homolog call: **none**. EBV BILF1 is a viral GPCR analog only. ORF74 and BILF1 are not catalog homologs and are not overlaid.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is KSHV-priority. BILF1 constitutive Gi signaling is EBV biology and is not pasted onto ORF74.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF74 / vGPCR | Q98146 | GK18 | 342 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: EBV BILF1 (UniProt P0DXO9, B95-8, 312 aa), **not superimposed**.

Why the call is none:

- Catalog `homologs` for ORF74 lists only `kshv: ORF74`. `homologSource` is null.
- Arvanitakis et al. 1997: ORF74 is a constitutively active GPCR related to IL-8 receptors and binds chemokines. BILF1 ligands remain unknown in Tsutsumi et al. 2021. DOI 10.1038/385347a0

Current trio JSON `ORF74.json`: `fit.core` is `[46, 241]` with note “No shared globular core — models are not overlaid.” That window is a pLDDT island. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false.

Published experimental cuts on Q98146:

- UniProt topology: extracellular 1–51; TM1 52–72; IC1 73–92; TM2 93–113; EC1 114–121; TM3 122–142; IC2 143–159; TM4 160–180; EC2 181–217; TM5 218–238; IC3 239–251; TM6 252–272; EC3 273–293; TM7 294–314; cytoplasmic 315–342. N-glycans Asn18, Asn22, Asn31.
- Cesarman et al. 1996: ORF74 is a GPCR homolog expressed in PEL. DOI 10.1128/jvi.70.11.8218-8223.1996
- Arvanitakis et al. 1997: constitutive signaling and chemokine binding. DOI 10.1038/385347a0
- Cannon et al. 2003/2004: broad signaling in endothelial cells. DOI 10.1128/jvi.77.1.57-67.2003; DOI 10.1038/sj.onc.1207021
- Feng et al. 2008: K7 targets vGPCR for degradation. DOI 10.1371/journal.ppat.1000157
- Hunte et al. 2018: CADM1 required for chronic NF-κB activation. DOI 10.1371/journal.ppat.1006968
- Liu et al. 2024: cryo-EM of ORF74–Gi with and without CXCL1 (PDB 8K4P 2.81 Å; 8K4O 3.01 Å); ECL2 contributes to constitutive activation. DOI 10.1073/pnas.2403217121. UniProt maps 8K4O chain E to Q98146 5–337 and 8K4P chain A to 47–340.
- Park et al. 2025: cryo-EM of apo dimer and CXCL1 complex (PDB 8W1A, 9EJC); open extracellular cavity; CWxP / DRY / NPxxY switches. DOI 10.1038/s41467-025-63457-4. RCSB Mutation(s): Yes on 8W1A.

Recommended overlay core for a later rebuild: none.

## Ligands

Experimental complexes only. Do not seat a docked pose.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 8K4P | cryo-EM 2.81 Å | Gi | Liu 2024. UniProt Q98146 47–340. |
| 8K4O | cryo-EM 3.01 Å | CXCL1 + Gi | Liu 2024. UniProt 5–337. |
| 8W1A | cryo-EM 2.89 Å | none (apo dimer) | Park 2025. Mutation(s): Yes. |
| 9EJC | cryo-EM 2.98 Å | CXCL1 + Gi + scFv16 | Park 2025. |

## Sections (KSHV ORF74 numbering)

UniProt topology is the section scaffold. Homolog windows: none.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–51 | Extracellular N-terminus | literature |
| tm1 | 52–72 | TM1 | literature |
| icl1 | 73–92 | Intracellular loop 1 | literature |
| tm2 | 93–113 | TM2 | literature |
| ecl1 | 114–121 | Extracellular loop 1 | literature |
| tm3 | 122–142 | TM3 | literature |
| icl2 | 143–159 | Intracellular loop 2 | literature |
| tm4 | 160–180 | TM4 | literature |
| ecl2 | 181–217 | Extracellular loop 2 | literature |
| tm5 | 218–238 | TM5 | literature |
| icl3 | 239–251 | Intracellular loop 3 | literature |
| tm6 | 252–272 | TM6 | literature |
| ecl3 | 273–293 | Extracellular loop 3 | literature |
| tm7 | 294–314 | TM7 | literature |
| ctail | 315–342 | Cytoplasmic C-terminus | uniprot |

### nterm 1–51 — Extracellular N-terminus

function: UniProt extracellular 1–51; N-glycans 18, 22, 31. Liu et al. 2024: CXCL1 recognition uses the receptor N-terminus at CRS1.

homologNote: No homolog window. BILF1 N-terminus is BILF1 numbering and is not superimposed.

### ecl2 181–217 — Extracellular loop 2

function: UniProt EC2 181–217. Liu et al. 2024: ECL2 contributes to constitutive activation of ligand-free ORF74–Gi.

homologNote: No homolog window. Tsutsumi et al. 2021: BILF1 ECL2 lids the chemokine vestibule. That is an EBV structure result, not an ORF74 residue map.

### icl2 143–159 — Intracellular loop 2

function: UniProt IC2 143–159. Park et al. 2025: ICL2 and ICL3 chimeras modulate basal and agonist-induced activity.

homologNote: No homolog window.

### icl3 239–251 — Intracellular loop 3

function: UniProt IC3 239–251. Park et al. 2025 ICL3 chimera result.

homologNote: No homolog window.

### TM and loop sections inside the Liu maps

Windows tm1 52–72, icl1 73–92, tm2 93–113, ecl1 114–121, tm3 122–142, tm4 160–180, tm5 218–238, tm6 252–272, ecl3 273–293, and tm7 294–314 sit entirely inside the Liu et al. 2024 UniProt maps (8K4O 5–337; 8K4P 47–340). PDBe residue listing records every residue in those two maps. Same modeled-span rule as BORF2 mid1/mid2.

function: UniProt topology bounds. Liu et al. 2024 maps include every residue in the named window. Park et al. 2025 discuss CWxP, DRY, and NPxxY microswitches of constitutive activity. Exact Q98146 residue numbers of those motifs were not re-extracted from the 2025 figures in this pass.

homologNote: No homolog window.

### ctail 315–342 — Cytoplasmic C-terminus

function: UniProt cytoplasmic 315–342. 8K4O ends at 337 and 8K4P ends at 340, so 341–342 sit outside both Liu maps. Confidence stays `uniprot`.

homologNote: No homolog window.

## Whole-protein KSHV function

ORF74 is a constitutively active chemokine-binding GPCR that drives proliferation, angiogenesis, and inflammatory signaling (Arvanitakis et al. 1997; Cannon et al. 2003). CXCL1 is an agonist (Liu et al. 2024; Park et al. 2025). K7 can target vGPCR for degradation (Feng et al. 2008).

## Gaps

- Homolog call is none. BILF1 is an analog only.
- Pipeline core 46–241 is a pLDDT island.
- 8W1A is marked Mutation(s): Yes.
- Microswitch residue numbers were not remapped from Park 2025 in this pass.
- C-tail 315–342 stays UniProt because 341–342 are outside the Liu maps.

## Citations

- Arvanitakis et al. 1997. Human herpesvirus KSHV encodes a constitutively active G-protein-coupled receptor linked to cell proliferation. Nature 385:347–350. DOI 10.1038/385347a0. PMID 9002520.
- Cannon et al. 2003. The Kaposi's sarcoma-associated herpesvirus G protein-coupled receptor has broad signaling effects in primary effusion lymphoma cells. J Virol 77:57–67. DOI 10.1128/jvi.77.1.57-67.2003. PMID 12477810.
- Cannon & Cesarman 2004. The KSHV G protein-coupled receptor signals via multiple pathways to induce transcription factor activation in primary effusion lymphoma cells. Oncogene 23:514–523. DOI 10.1038/sj.onc.1207021. PMID 14724579.
- Cesarman et al. 1996. Kaposi's sarcoma-associated herpesvirus contains G protein-coupled receptor and cyclin D homologs which are expressed in Kaposi's sarcoma and malignant lymphoma. J Virol 70:8218–8223. DOI 10.1128/jvi.70.11.8218-8223.1996. PMID 8892957.
- Feng et al. 2008. Kaposi's sarcoma-associated herpesvirus K7 induces viral G protein-coupled receptor degradation and reduces its tumorigenicity. PLoS Pathog 4:e1000157. DOI 10.1371/journal.ppat.1000157.
- Hunte et al. 2018. CADM1 is essential for KSHV-encoded vGPCR- and vFLIP-mediated chronic NF-kappaB activation. PLoS Pathog 14:e1006968. DOI 10.1371/journal.ppat.1006968. PMID 29698475.
- Liu et al. 2024. Structural insights into KSHV-GPCR constitutive activation and CXCL1 chemokine recognition. Proc Natl Acad Sci USA 121:e2403217121. DOI 10.1073/pnas.2403217121. PMID 39378089. PDB 8K4O, 8K4P.
- Park et al. 2025. Structural basis for ligand promiscuity and high signaling activity of Kaposi's sarcoma-associated herpesvirus-encoded GPCR. Nat Commun 16:8403. DOI 10.1038/s41467-025-63457-4. PMID 40998787. PDB 8W1A, 9EJC.
- Tsutsumi et al. 2021. Structural basis for the constitutive activity and immunomodulatory properties of the Epstein-Barr virus-encoded G protein-coupled receptor BILF1. Immunity 54:1405–1416. DOI 10.1016/j.immuni.2021.06.001. Analog comparison only.

PDB DOIs: 10.2210/pdb8K4O/pdb; 10.2210/pdb8K4P/pdb; 10.2210/pdb8W1A/pdb; 10.2210/pdb9EJC/pdb.
