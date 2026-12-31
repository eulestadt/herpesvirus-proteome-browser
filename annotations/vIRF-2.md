# KSHV vIRF-2 literature annotation

Priority chain: KSHV GK18 vIRF-2, UniProt Q2HR71, 680 aa.
Homolog call: **none**. Other KSHV vIRFs are not catalog homologs of vIRF-2.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | vIRF-2 | Q2HR71 | GK18 | 680 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` for vIRF-2 lists only `kshv: vIRF-2`. `homologSource` is null.

Current trio JSON `vIRF-2.json`: `fit.core` is `[7, 111]` with note “No shared globular core — models are not overlaid.” That window overlaps the published DBD and is still a pLDDT island, not a three-virus core. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false.

Published experimental cuts on Q2HR71:

- UniProt: IRF tryptophan pentad 7–103; disordered 156–201, 220–257, 343–365, 403–423. Mutagenesis R82 and R85: about 50% loss of transcriptional regulation and DNA binding.
- Hu et al. 2016: crystal of DBD 7–114 (PDB 4P55, 2.50 Å); winged HTH; Arg82 and Arg85 required for DNA binding; ChIP-seq targets include PIK3C3, HMGCR, HMGCL. DOI 10.1128/jvi.01392-15. Q2HR71 residues 82 and 85 are Arg.
- Burysek & Pitha 2001: latent vIRF-2 inhibits PKR. DOI 10.1128/jvi.75.5.2345-2352.2001
- Mutocheluh et al. 2011: vIRF-2 inhibits type I interferon signaling and targets IRF3. DOI 10.1099/vir.0.034322-0

Recommended overlay core for a later rebuild: none. The ordered island is the DBD 7–114.

## Ligands

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 4P55 | X-ray 2.50 Å | none (apo DBD) | Hu 2016. UniProt Q2HR71 7–114. RCSB primary citation was empty at fetch; the paper deposits 4P55. |

## Sections (KSHV vIRF-2 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ncap | 1–6 | N-terminus before the DBD crystal | predicted |
| dbd | 7–114 | DNA-binding domain | literature |
| r82 | 82–85 | DNA-binding arginines R82/R85 (nested) | literature |
| body | 115–679 | Body after the DBD, including disordered stretches | uniprot |
| end | 680 | C-terminal residue | predicted |

### ncap 1–6 — N-terminus before the DBD crystal

function: Hu et al. 2016 DBD starts at 7. No published point mutant of 1–6 was read here.

homologNote: No homolog window. Confidence `predicted`.

### dbd 7–114 — DNA-binding domain

function: Hu et al. 2016 crystal 4P55. UniProt pentad 7–103. Pipeline island 7–111 overlaps this published cut.

homologNote: No homolog window. vIRF-1 DBD is vIRF-1 numbering and is not superimposed.

### r82 82–85 — DNA-binding arginines R82/R85 (nested)

function: Hu et al. 2016: R82 and R85 required for DNA binding and promoter regulation. UniProt mutagenesis 82 and 85. Sequence at 82–85 is RLLR.

homologNote: No homolog window.

### body 115–679 — Body after the DBD, including disordered stretches

function: UniProt disordered windows listed above. Burysek & Pitha 2001 PKR inhibition and Mutocheluh et al. 2011 IRF3 targeting are whole-protein results. No published point mutant of a named residue in 115–679 was read here.

homologNote: No homolog window. Confidence `uniprot` for the disordered bounds.

### end 680 — C-terminal residue

function: Chain ends at Asp680. No published point mutant was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

vIRF-2 is a DNA-binding IRF-like protein that inhibits PKR and type I interferon signaling (Burysek & Pitha 2001; Mutocheluh et al. 2011; Hu et al. 2016).

## Gaps

- Homolog call is none.
- 4P55 RCSB primary citation field was empty; Hu et al. 2016 is the depositing paper.
- Current trio JSON sections are UniProt seeds with empty function text.

## Citations

- Burysek & Pitha 2001. Latently expressed human herpesvirus 8-encoded interferon regulatory factor 2 inhibits double-stranded RNA-activated protein kinase. J Virol 75:2345–2352. DOI 10.1128/jvi.75.5.2345-2352.2001. PMID 11160738.
- Hu et al. 2016. Genome-wide mapping of the binding sites and structural analysis of Kaposi's sarcoma-associated herpesvirus viral interferon regulatory factor 2 reveal that it is a DNA-binding transcription factor. J Virol 90:1158–1168. DOI 10.1128/jvi.01392-15. PMID 26537687. PDB 4P55.
- Mutocheluh et al. 2011. Kaposi's sarcoma-associated herpesvirus viral interferon regulatory factor-2 inhibits type 1 interferon signalling by targeting interferon regulatory factor 3. J Gen Virol 92:2394–2398. DOI 10.1099/vir.0.034322-0. PMID 21697347.

PDB DOI: 10.2210/pdb4P55/pdb.
