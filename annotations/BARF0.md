# EBV BARF0 literature annotation

Priority chain: EBV B95-8 catalog BARF0, UniProt Q8AZJ4, 471 aa, unreviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for published BARF0 / RK-BARF0 protein claims; residue mapping onto this 471-aa catalog chain is limited to sequences checked here.

This file is EBV-priority. The trio sequence matches UniProt Q8AZJ4. Residue 1 is alanine, not methionine. UniProt marks residue 1 as a non-terminal residue, so this catalog chain is a fragment as deposited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), catalog strain B95-8 |
| Catalog id | BARF0 |
| UniProt | Q8AZJ4, 471 aa, TrEMBL |
| Protein | BARF0 protein |
| Sequence source | UniProt Q8AZJ4; proteome UP000153037 |

UniProt lists no FUNCTION comment and no PDB cross-reference. Feature: Region 250–293 Disordered. The HLA A*0201 epitope LLWAARPRL reported by Kienzle et al. 1998 is present on this chain at residues 356–364.

LF1 (UniProt Q8AZJ5, 469 aa) is a different sequence. The longest identical stretch found between catalog BARF0 and catalog LF1 is 5 residues. These two catalog ids are not the same protein.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BARF0 | Q8AZJ4 | B95-8 | 471 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BARF0`. `homologSource` is null.

Current trio JSON `BARF0.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published BARF0 / RK-BARF0 observations. These papers do not number residues on Q8AZJ4:

- Fries, Sculley, Webster-Cyriaque, Rajadurai, Sadler & Raab-Traub 1997: a BARF0 peptide antiserum detected transfected BARF0 and RK-BARF0 and a 30/35-kDa membrane-associated doublet in EBV-infected lines and in NPC and BL biopsies. DOI 10.1128/JVI.71.4.2765-2771.1997. PMID 9060630.
- Kienzle, Sculley, Poulsen, Buck, Cross, Raab-Traub & Khanna 1998: BARF0 contains the HLA A*0201 epitope LLWAARPRL. DOI 10.1128/JVI.72.8.6614-6620.1998. PMID 9658107.
- Kienzle, Buck, Greco, Krauer & Sculley 1999: recombinant RK-BARF0 bound nuclear structures; the earlier 30–35-kDa membrane proteins were not RK-BARF0, and the antiserum cross-reacted with cellular proteins. DOI 10.1128/JVI.73.10.8902-8906.1999. PMID 10482651.
- Kusano & Raab-Traub 2001: RK-BARF0 interacted with Notch4 and induced LMP1 expression in EBNA2-negative cells when that interaction domain was present. DOI 10.1128/JVI.75.1.384-395.2001. PMID 11119607.
- Schroder, Kienzle, Bushell & Sculley 2002: the Fries antiserum reacted with HLA-DR beta chain. DOI 10.1007/s007050200021. PMID 12038683.
- van Beek et al. 2003: BART RNAs were abundant in several EBV-associated diseases; monoclonal antibodies detected recombinant BARF0 but not BARF0 protein in clinical samples or cell lines. DOI 10.1099/vir.0.19196-0. PMID 13679598.
- Thornburg, Kusano & Raab-Traub 2004: RK-BARF0 bound Notch, HIC, epithelin, and scramblase in two-hybrid assays; affinity-purified antiserum did not consistently detect RK-BARF0 in infected lines and tumors. DOI 10.1128/JVI.78.23.12848-12856.2004. PMID 15542637.
- Robertson, Tomkinson & Kieff 1994: a recombinant EBV lacking 58 kbp that includes BARF0 still transformed primary B lymphocytes. DOI 10.1128/JVI.68.3.1449-1458.1994. PMID 8107208.
- Smith et al. 2000: BART RNAs can encode BARF0 among other ORFs. DOI 10.1128/jvi.74.7.3082-3092.2000. PMID 10708423.
- AlphaFold pLDDT on the local model is < 50 at every residue (mean 28.1, max 45.4).

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for Q8AZJ4 returned no entry.

## Sections (EBV BARF0 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| body | 1–249 | Chain before the UniProt disordered window | predicted |
| disordered | 250–293 | UniProt disordered region | uniprot |
| epitope | 356–364 | LLWAARPRL, present on this chain | literature |
| ctail | 294–471 | Chain after the disordered window, excluding the nested epitope | predicted |

### body 1–249 — Chain before the UniProt disordered window

function: No published point mutant names a residue in 1–249 of Q8AZJ4 in the papers read here. Older BARF0 papers discuss shorter BARF0 and RK-BARF0 products and do not map those products onto this 471-aa catalog chain.

homologNote: No homolog window.

### disordered 250–293 — UniProt disordered region

function: UniProt Q8AZJ4 marks 250–293 disordered. No paper read here assigns a function to this window.

homologNote: No homolog window.

### epitope 356–364 — LLWAARPRL

function: Kienzle et al. 1998 name LLWAARPRL as an HLA A*0201-restricted BARF0 epitope. That nine-residue string is present at 356–364 of catalog Q8AZJ4. This pass did not find a paper that maps the rest of the 1998 BARF0 construct onto Q8AZJ4 numbering.

homologNote: No homolog window.

### ctail 294–471 — Chain after the disordered window

function: No published function is assigned to this window on Q8AZJ4 numbering. The nested epitope is annotated separately.

homologNote: No homolog window.

## Search note

PubMed searches used: `BARF0` with Epstein-Barr or EBV; `RK-BARF0`; `BARF0` with protein and expression. RCSB searches used UniProt Q8AZJ4 and the text query `BARF0`.

## Gaps

- Endogenous BARF0 / RK-BARF0 protein detection is disputed across Fries 1997, Kienzle 1999, Schroder 2002, van Beek 2003, and Thornburg 2004.
- Catalog Q8AZJ4 is a 471-aa fragment without an initiator methionine. Papers that describe 20–35-kDa products were not re-mapped onto this chain.
- No experimental structure.

## Citations

- Robertson et al. 1994. An Epstein-Barr virus with a 58-kilobase-pair deletion that includes BARF0 transforms B lymphocytes in vitro. J Virol 68:1449–1458. DOI 10.1128/JVI.68.3.1449-1458.1994. PMID 8107208.
- Fries et al. 1997. Identification of a novel protein encoded by the BamHI A region of the Epstein-Barr virus. J Virol 71:2765–2771. DOI 10.1128/JVI.71.4.2765-2771.1997. PMID 9060630.
- Kienzle et al. 1998. Identification of a cytotoxic T-lymphocyte response to the novel BARF0 protein of Epstein-Barr virus. J Virol 72:6614–6620. DOI 10.1128/JVI.72.8.6614-6620.1998. PMID 9658107.
- Kienzle et al. 1999. Epstein-Barr virus-encoded RK-BARF0 protein expression. J Virol 73:8902–8906. DOI 10.1128/JVI.73.10.8902-8906.1999. PMID 10482651.
- Smith et al. 2000. Structure and coding content of CST (BART) family RNAs of Epstein-Barr virus. J Virol 74:3082–3092. DOI 10.1128/jvi.74.7.3082-3092.2000. PMID 10708423.
- Kusano & Raab-Traub 2001. An Epstein-Barr virus protein interacts with Notch. J Virol 75:384–395. DOI 10.1128/JVI.75.1.384-395.2001. PMID 11119607.
- Schroder et al. 2002. Antiserum raised against the Epstein-Barr virus BARF0 protein reacts to HLA-DR beta chain. Arch Virol 147:723–729. DOI 10.1007/s007050200021. PMID 12038683.
- de Jesus et al. 2003. Updated Epstein-Barr virus (EBV) DNA sequence and analysis of a promoter for the BART (CST, BARF0) RNAs of EBV. J Gen Virol 84:1443–1450. DOI 10.1099/vir.0.19054-0. PMID 12771413.
- van Beek et al. 2003. In vivo transcription of the Epstein-Barr virus (EBV) BamHI-A region without associated in vivo BARF0 protein expression in multiple EBV-associated disorders. J Gen Virol 84:2647–2659. DOI 10.1099/vir.0.19196-0. PMID 13679598.
- Thornburg et al. 2004. Identification of Epstein-Barr virus RK-BARF0-interacting proteins and characterization of expression pattern. J Virol 78:12848–12856. DOI 10.1128/JVI.78.23.12848-12856.2004. PMID 15542637.
