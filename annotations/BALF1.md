# EBV BALF1 literature annotation

Priority chain: EBV B95-8 BALF1, UniProt P0CK58, 220 aa.
Homolog call: **none**. KSHV and HSV-1 have no catalog homolog. BHRF1 is a second EBV Bcl-2 homolog, not a KSHV or HSV-1 overlay partner.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. BHRF1 biology is cited only as an EBV partner note.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BALF1 | P0CK58 | B95-8 | 220 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for BALF1 lists only `ebv: BALF1`. `homologSource` is null.
- Marshall et al. 1999 identify BALF1 as a Bcl-2-family sequence homolog of cellular Bcl-2 and of viral Bcl-2 proteins. That is host-family homology, not a KSHV or HSV-1 ortholog edge. DOI 10.1128/jvi.73.6.5181-5185.1999
- Bellows et al. 2002 compare BALF1 with BHRF1 and with KSHV KSBcl-2 in transfection assays. KSBcl-2 is not a catalog homolog of BALF1 and is not overlaid. DOI 10.1128/jvi.76.5.2469-2479.2002

Current trio JSON `BALF1.json`: `fit` is null. Models are not overlaid. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental facts on P0CK58:

- Marshall et al. 1999: BALF1 transfection confers apoptosis resistance; GFP-BALF1 associates with Bax and Bak. The paper does not name BH-motif residue cuts on the 220-aa chain. DOI 10.1128/jvi.73.6.5181-5185.1999
- Bellows et al. 2002: BALF1 inhibits the antiapoptotic activity of BHRF1 and of KSBcl-2 and does not inhibit Bcl-xL; BALF1 lacks the proapoptotic activity of cellular BH3-only antagonists; co-IP and immunofluorescence found little BHRF1–BALF1 colocalization. DOI 10.1128/jvi.76.5.2469-2479.2002
- Altmann & Hammerschmidt 2005: BALF1 and BHRF1 are a redundant complementation group; inactivation of both abolishes transformation of resting B cells; either gene is dispensable after latency is established. DOI 10.1371/journal.pbio.0030404
- Cabras et al. 2005: BALF1 transcripts in Burkitt lymphoma lines and nasopharyngeal carcinoma biopsies. DOI 10.1016/j.jcv.2004.12.016
- UniProt P0CK58 lists no BH1/BH2 motifs, no transmembrane helix, and no PDB cross-reference.

Recommended overlay core for a later rebuild: none. Live trio JSON `fit` is null. No experimental BALF1 structure was found on UniProt P0CK58 or by RCSB UniProt search.

## Ligands

No experimental BALF1 complex. Do not seat a docked BH3 peptide.

## Sections (EBV BALF1 numbering)

Ranges are inclusive on P0CK58. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–121 | N-terminal half before the pLDDT island | predicted |
| island | 122–220 | C-terminal pLDDT island | predicted |
| m39g | 39 | BALF0 M39G start-methionine replacement | literature |

### nterm 1–121 — N-terminal half before the pLDDT island

function: Nested Bellows et al. 2002 BALF0 M39G replaces catalog residue 39 M. Marshall et al. 1999 and Bellows et al. 2002 otherwise assay full-length BALF1. Holds the N-terminus relative to the C-terminal island. AlphaFold pLDDT is the pipeline reason for the 122 cut; pLDDT is not used to name a motif.

homologNote: No KSHV or HSV-1 homolog. Do not map BALF1 1–121 onto BHRF1 BH motifs.

### island 122–220 — C-terminal pLDDT island

function: Live trio JSON `fit` is null. No published BALF1 crystal, NMR, or BH3-groove map was found. Bellows et al. 2002: BALF1 antagonizes BHRF1 survival function. Marshall et al. 1999: BALF1 associates with Bax and Bak. Those are whole-protein results, not residue cuts inside 122–220.

homologNote: No homolog window.

### m39g 39 — BALF0 M39G start-methionine replacement

function: Bellows et al. 2002 cloned BALF1 from M-ABA and stated the sequence is identical to B958. They replaced the BALF1 start methionine at amino acid 39 with glycine to force BALF0 expression; Figure 7 labels that construct BALF0 (M39G). Catalog P0CK58 residue 39 is M. ΔN50 is numbered on the 182-aa BALF1 that starts at catalog Met39 and is not landed on catalog residues 2–50. Marshall et al. 1999 S149 is an alignment position; catalog residue 149 is L.

homologNote: No homolog window.

## Whole-protein EBV function

BALF1 is the second EBV Bcl-2 homolog. Marshall et al. 1999 report antiapoptotic activity and Bax/Bak association. Bellows et al. 2002 report the opposite functional reading: BALF1 antagonizes BHRF1 and KSBcl-2 survival activity and is not itself a death agonist. Altmann & Hammerschmidt 2005 place BALF1 and BHRF1 in one redundant genetic group required for resting-B-cell transformation. The Marshall versus Bellows debate is recorded, not settled.

## Gaps

- Homolog call is none. Bcl-2 family membership is host-family homology.
- No experimental BALF1 structure. UniProt lists no BH motifs.
- Marshall 1999 antiapoptotic reading versus Bellows 2002 antagonist reading remains unresolved in this pass.
- Trio JSON `fit` is null. Models are not overlaid.
- Nested literature row m39g is the Bellows et al. 2002 M39G replacement on catalog residue 39.
- Cabras 2005 is expression evidence, not a residue map.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Altmann & Hammerschmidt 2005. Epstein-Barr virus provides a new paradigm: a requirement for the immediate inhibition of apoptosis. PLoS Biol 3:e404. DOI 10.1371/journal.pbio.0030404. PMID 16277553.
- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Bellows et al. 2002. Epstein-Barr virus BALF1 is a BCL-2-like antagonist of the herpesvirus antiapoptotic BCL-2 proteins. J Virol 76:2469–2479. DOI 10.1128/jvi.76.5.2469-2479.2002. PMID 11836425.
- Cabras et al. 2005. Epstein-Barr virus encoded BALF1 gene is transcribed in Burkitt's lymphoma cell lines and in nasopharyngeal carcinoma. J Clin Virol 34:26–34. DOI 10.1016/j.jcv.2004.12.016. PMID 16087121.
- Marshall et al. 1999. Epstein-Barr virus encodes a novel homolog of the bcl-2 oncogene that inhibits apoptosis and associates with Bax and Bak. J Virol 73:5181–5185. DOI 10.1128/jvi.73.6.5181-5185.1999. PMID 10233985.
