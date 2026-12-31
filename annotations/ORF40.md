# KSHV ORF40 literature annotation

Priority chain: KSHV GK18 ORF40, UniProt Q2HR92, 669 aa (sequence version 1).
Homologs: EBV B95-8 BBLF2/BBLF3, UniProt P30118, 709 aa; HSV-1 strain 17 UL8, UniProt P10192, 750 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

Catalog id confirmed: ORF40, trioId BBLF2. Literature names the spliced gene ORF40/41. There is no catalog id ORF40-41 or ORF41.

## Homolog call

Same helicase-primase accessory set as BBLF2.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF40 (ORF40/41 in papers) | Q2HR92 | GK18 | 669 |
| EBV | BBLF2/BBLF3 | P30118 | B95-8 | 709 |
| HSV-1 | UL8 | P10192 | 17 | 750 |

Sources: Wu et al. 2001, ORF40 and ORF41 transcribed as one spliced mRNA encoding PAF, >20% identity with EBV BBLF2/3, DOI 10.1128/JVI.75.3.1487-1506.2001. PMID 11152521; AuCoin & Pari 2002, ORF 40/41 encodes two transcripts, the larger a spliced ORF40–ORF41 product, DOI 10.1099/0022-1317-83-1-189. PMID 11752716; Chen et al. 2023, ORF40/41 is the KSHV primase-associated factor, 669 aa, DOI 10.1128/spectrum.02254-23. PMID 37874136; Zmasek et al. 2019 Table 2 lists ORF41 in the HEPA SOG and ORF40 in a separate KSHV SOG, DOI 10.1016/j.virol.2019.01.005. UniProt Q2HR92 gene name ORF40, recommended name DNA helicase/primase complex-associated protein.

Catalog pairing is ORF40–BBLF2–UL8. This pass does not invent an ORF41 catalog edge.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 23.5% id / 41.3% sim, n=600
- KSHV–HSV-1: 19.7% id / 36.5% sim, n=594

## Domain / core cut

No published residue-level domain cut of ORF40/41 was found. RCSB UniProt search for Q2HR92 returned no entry.

Published KSHV observations that are not residue cuts:

- Wu et al. 2001: 127-bp intron spliced out; intact cDNA; PAF requires all five other core replication proteins for efficient nuclear translocation in that assay.
- AuCoin & Pari 2002: 2.2 kb spliced transcript and a separate 0.7 kb transcript from within ORF41.
- Chen et al. 2023: ORF40/41 sits in the helicase-primase subcomplex with ORF44 and ORF56 and contacts other core replication proteins; the paper calls ORF40/41 a central connector. No crystal.
- UniProt Q2HR92: chain 1–669; disordered 502–526 (MobiDB-lite). FUNCTION/SUBUNIT lines are HAMAP. GO DNA replication cites PubMed 14972523. That PMID is AuCoin et al. 2004, an oriLyt paper on ORF50 and K8, not an ORF40 paper. DOI 10.1016/j.virol.2003.10.016. Treat the UniProt evidence tag as a catalog error.

Pipeline fit.json has no core. HSV-1 UL8 is missing from the overlay.

## Ligands

None. No RCSB entry for Q2HR92. Do not seat HSV-1 helicase-primase inhibitors on ORF40.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–669 | Full ORF40/41 splice product | uniprot |
| disordered | 502–526 | Disordered region | uniprot |

### chain 1–669

function: UniProt chain 1–669. Wu et al. 2001: spliced ORF40/41 product is PAF. Chen et al. 2023: ORF40/41 participates in the helicase-primase subcomplex and in pairwise interactions with other core replication proteins. AuCoin & Pari 2002: spliced 2.2 kb transcript.

homologNote: EBV BBLF2/3 papers are in BBLF2.md. HSV-1 UL8 cryo-EM domains are in UL8.md. Do not paste UL8 NTD/EXO/palm/thumb numbers onto ORF40.

### disordered 502–526

function: UniProt MobiDB-lite disordered 502–526. No KSHV paper naming this window was read.

homologNote: EBV UniProt disordered window is 141–176.

## Whole-protein KSHV function

Wu et al. 2001: ORF40/41 encodes PAF, a primase-helicase component. Chen et al. 2023: ORF40/41, ORF44, and ORF56 form the helicase-primase subcomplex; ORF40/41 colocalizes with several core replication proteins. UniProt Q2HR92 protein existence is inferred from homology; HAMAP FUNCTION is not treated as a KSHV measurement.

## Gaps

- No experimental ORF40 structure.
- No published KSHV residue domain cut.
- Catalog gene name ORF40 versus paper name ORF40/41 versus Zmasek ORF41.
- UniProt GO evidence cites PMID 14972523 (AuCoin et al. 2004 oriLyt / ORF50 / K8), which is not an ORF40 paper.
- HAMAP SUBUNIT line includes origin-binding protein and polymerase; KSHV papers read here emphasize ORF44/ORF56 and Chen 2023 pairwise contacts. HSV-1 UL9/UL30 contacts stay on UL8.
- Pipeline did not overlay this trio. HSV-1 chain missing.

## Citations

- AuCoin & Pari 2002. J Gen Virol 83:189–193. DOI 10.1099/0022-1317-83-1-189. PMID 11752716.
- AuCoin et al. 2004. Virology 318:542–555. DOI 10.1016/j.virol.2003.10.016. PMID 14972523. Cited only as a UniProt GO mismatch.
- Chen et al. 2023. Microbiol Spectr 11:e0225423. DOI 10.1128/spectrum.02254-23. PMID 37874136.
- Wu et al. 2001. J Virol 75:1487–1506. DOI 10.1128/JVI.75.3.1487-1506.2001. PMID 11152521.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
