# EBV BBLF2 literature annotation

Priority chain: EBV B95-8 BBLF2/BBLF3, UniProt P30118, 709 aa (sequence version 2).
Homologs: KSHV GK18 ORF40, UniProt Q2HR92, 669 aa; HSV-1 strain 17 UL8, UniProt P10192, 750 aa.
This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes.

Catalog ids: BBLF2 (geneNames BBLF2/BBLF3, trioId BBLF2), KSHV ORF40, HSV-1 UL8. There is no catalog entry ORF40-41 or ORF41.

## Homolog call

Helicase-primase accessory factor. EBV BBLF2 and BBLF3 are spliced into one product.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BBLF2/BBLF3 | P30118 | B95-8 | 709 |
| KSHV | ORF40 (literature ORF40/41) | Q2HR92 | GK18 | 669 |
| HSV-1 | UL8 | P10192 | 17 | 750 |

Sources:

- Fixman, Hayward & Hayward 1992: BBLF2/3 is the likely HSV UL8 homolog; spliced product. DOI 10.1128/JVI.66.8.5030-5039.1992. PMID 1321285.
- Fixman, Hayward & Hayward 1995: BBLF2 is expressed as a spliced transcript with BBLF3, not as an independent product. EBV does not encode an HSV UL9 equivalent. DOI 10.1128/JVI.69.5.2998-3006.1995. PMID 7707526.
- Yokoyama et al. 1999: BBLF2/3 co-assembles with BBLF4 and BSLF1. DOI 10.1099/0022-1317-80-11-2879.
- Wu et al. 2001: KSHV ORF40/41 spliced PAF shares over 20% amino-acid identity with EBV BBLF2/3. DOI 10.1128/JVI.75.3.1487-1506.2001.
- Zmasek et al. 2019 DAIO Table 2 lists UL8 / BBLF2/BBLF3 / ORF41. Catalog pairs ORF40. DOI 10.1016/j.virol.2019.01.005.

MSA: EBV–KSHV 23.5% id / 41.3% sim, n=600; EBV–HSV 21.6% id / 33.7% sim, n=587; KSHV–HSV 19.7% id / 36.5% sim, n=594.

## Domain / core cut

No published mutational domain cut of BBLF2/3. UniProt P30118 has no PDB cross-reference. Pipeline fit is null. Models are not overlaid. The strain-17 UL8 model is shown as an unfitted homolog ribbon.

Thierry et al. 2015 Fig. 5 marked four conserved alignment motifs on BBLF2/3: motif 1 residues 240–250, motif 2 residues 270–310, motif 3 residues 350–360, and motif 4 residues 620–640. Catalog sequence at those windows is KILEPAGGFES, IYASCYANHRG inside 270–310, LGLDARSGQRR, and RFWALPRAWLQRLRR. The paper did not mutate those windows. Motif 4 was predicted to be rather disordered. DOI 10.1007/s11262-015-1233-6.

Published EBV observations that are not residue cuts:

- Fixman, Hayward & Hayward 1992: BBLF2/3 is required for oriLyt replication.
- Fixman, Hayward & Hayward 1995: spliced BBLF2/3, not a UL9-like origin-binding protein.
- Gao et al. 1998: Myc-BBLF2/3 is mixed nuclear and cytoplasmic alone; with BSLF1, Zta moves the primase subcomplex to the nucleus.
- Yokoyama et al. 1999: tripartite assembly; each pair interacts.
- Fujii et al. 2000: BBLF2/3 contacts BALF5.
- Liao, Huang, Fixman & Hayward 2005: BBLF2/3 binds ZBRK1 and KAP-1; ZBRK1 binds an oriLyt enhancer site; deleting that site impairs oriLyt replication. No BBLF2/3 residue map. DOI 10.1128/JVI.79.1.245-256.2005. PMID 15596820.
- Thierry et al. 2015: purified BBLF2/3 is a monomer; SAXS envelope is compatible with B-family polymerases. No crystal and no residue cut. DOI 10.1007/s11262-015-1233-6.

UniProt P30118: chain 1–709; disordered 141–176 (MobiDB-lite). FUNCTION and SUBUNIT lines are HAMAP. Do not import HSV-1 UL8–UL9 binding as EBV fact. Fixman, Hayward & Hayward 1995 found no EBV UL9 equivalent.

HSV-1 UL8 cryo-EM domain numbers stay on UL8.md.

## Ligands

None. Do not seat HSV-1 helicase-primase inhibitors or Zn on BBLF2.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–709 | Full BBLF2/3 chain | literature |
| disordered | 141–176 | Disordered region | uniprot |
| motif1 | 240–250 | Thierry et al. 2015 motif 1 | literature |
| motif2 | 270–310 | Thierry et al. 2015 motif 2 | literature |
| motif3 | 350–360 | Thierry et al. 2015 motif 3 | literature |
| motif4 | 620–640 | Thierry et al. 2015 motif 4 | literature |

### chain 1–709

function: Fixman, Hayward & Hayward 1992 and Fixman, Hayward & Hayward 1995: spliced BBLF2/3 is required for oriLyt replication and is not a UL9-like origin-binding protein. Yokoyama et al. 1999: co-assembly with BBLF4 and BSLF1. Gao et al. 1998: Zta relocalizes the BSLF1–BBLF2/3 subcomplex. Fujii et al. 2000: contact with BALF5. Liao, Huang, Fixman & Hayward 2005: origin tethering through ZBRK1 and KAP-1. Thierry et al. 2015: monomeric SAXS envelope compatible with a B-family polymerase shape. No published EBV residue domain cut.

homologNote: HSV-1 UL8 cryo-EM shows a polymerase-like fold (Yao et al. 2025; Baranovskiy et al. 2025). That fold is HSV-1 evidence. Thierry et al. 2015 SAXS is the EBV low-resolution envelope. Wu et al. 2001: KSHV ORF40/41 shares over 20% identity with BBLF2/3.

### motif1–motif4

function: Thierry et al. 2015 Fig. 5 named these BBLF2/3 windows from a herpesvirus alignment and did not mutate them. HSV UL8 mutants A23 and A49 were noted by that paper as mapping into motif 1 and motif 4; those mutant numbers are HSV.

### disordered 141–176

function: UniProt MobiDB-lite disordered 141–176. No EBV paper naming this window was read.

homologNote: UniProt Q2HR92 disordered window is 502–526. Do not copy EBV 141–176 onto ORF40.

## Gaps

- No experimental BBLF2/3 structure.
- No published EBV residue domain cut.
- Pipeline found no shared core and did not overlay homologs.
- Catalog id is BBLF2; the protein is the BBLF2/BBLF3 splice product.

## Citations

- Baranovskiy et al. 2025. DOI 10.1126/sciadv.adz1989. HSV structure only.
- Fixman, Hayward & Hayward 1992. DOI 10.1128/JVI.66.8.5030-5039.1992. PMID 1321285.
- Fixman, Hayward & Hayward 1995. DOI 10.1128/JVI.69.5.2998-3006.1995. PMID 7707526.
- Fujii et al. 2000. DOI 10.1128/JVI.74.6.2550-2557.2000.
- Gao et al. 1998. DOI 10.1128/JVI.72.11.8559-8567.1998.
- Liao, Huang, Fixman & Hayward 2005. DOI 10.1128/JVI.79.1.245-256.2005. PMID 15596820.
- Thierry et al. 2015. DOI 10.1007/s11262-015-1233-6. PMID 26292944.
- Wu et al. 2001. DOI 10.1128/JVI.75.3.1487-1506.2001. PMID 11152521.
- Yao et al. 2025. DOI 10.1038/s41564-025-02168-4.
- Yokoyama et al. 1999. DOI 10.1099/0022-1317-80-11-2879. PMID 10580049.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
