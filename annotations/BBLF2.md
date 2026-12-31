# EBV BBLF2 literature annotation

Priority chain: EBV B95-8 BBLF2/BBLF3, UniProt P30118, 709 aa (sequence version 2).
Homologs: KSHV GK18 ORF40, UniProt Q2HR92, 669 aa; HSV-1 strain 17 UL8, UniProt P10192, 750 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

Catalog ids confirmed in `public/data/catalog.json`: BBLF2 (geneNames BBLF2/BBLF3, trioId BBLF2), KSHV id ORF40 (not ORF40-41, not ORF41), HSV-1 UL8. There is no catalog entry ORF40-41 or ORF41.

## Homolog call

Helicase-primase accessory factor / primase-associated factor. EBV BBLF2 and BBLF3 are spliced into one product.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BBLF2/BBLF3 | P30118 | B95-8 | 709 |
| KSHV | ORF40 (literature ORF40/41) | Q2HR92 | GK18 | 669 |
| HSV-1 | UL8 | P10192 | 17 | 750 |

Sources for the pairing:

- Fixman, Hayward & Hayward 1992: BBLF2/3 is the likely HSV UL8 homolog; spliced transcript encodes 709 aa versus 750 for UL8; a 55-aa stretch of BBLF2 aligns with UL8. Overall identity was not significant. DOI 10.1128/JVI.66.8.5030-5039.1992. PMID 1321285.
- Yokoyama et al. 1999: BBLF2/3 is the UL8 analogue; 710 aa in that paper; no significant overall identity with UL8 beyond the Fixman 55-aa stretch. DOI 10.1099/0022-1317-80-11-2879. PMID 10580049.
- Wu et al. 2001: KSHV ORF40/41 spliced PAF shares over 20% amino-acid identity with EBV BBLF2/3. DOI 10.1128/JVI.75.3.1487-1506.2001. PMID 11152521.
- Zmasek et al. 2019 DAIO Table 2: Helicase primase subunit_ABG.ABg lists UL8 / BBLF2/BBLF3 / ORF41, Pfam Herpes_HEPA. A separate KSHV-only SOG lists ORF40 with Herpes_HEPA--Herpes_heli_pri. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- UniProt P30118, Q2HR92, and P10192 recommended name DNA helicase/primase complex-associated protein; similarity line herpesviridae HEPA family.

Catalog homolog edge is BBLF2–ORF40–UL8, source “UniProt recommended name identity: dna helicase/primase complex-associated protein.” That catalog edge uses ORF40. Zmasek 2019 Table 2 places the nine-virus HEPA SOG member as ORF41 and puts ORF40 in a separate gamma SOG. UniProt Q2HR92 gene name is ORF40, length 669, matching the spliced PAF length in Wu 2001 and Chen 2023. This pass keeps the catalog id ORF40 and records the naming conflict. No new homolog edge was added.

Pairwise identity / similarity on `pipeline/work/BBLF2/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 23.5% id / 41.3% sim, n=600
- EBV–HSV-1: 21.6% id / 33.7% sim, n=587
- KSHV–HSV-1: 19.7% id / 36.5% sim, n=594

The MSA EBV–KSHV identity is close to the Wu 2001 “over 20%” statement. Fixman 1992 reported no significant overall identity with UL8.

## Domain / core cut

No published residue-level domain cut of BBLF2/3 was found. No experimental structure of P30118 is on RCSB.

Published EBV observations that are not residue cuts:

- Fixman et al. 1992: BBLF2/3 expression construct substitutes for the BamHI AB/AG fragment in oriLyt replication; 709 aa product.
- Yokoyama et al. 1999: BBLF4, BSLF1, and BBLF2/3 assemble; BBLF2/3 has a potential ATP-binding motif whose function is unclear. No residue numbers for that motif were extracted in this pass.
- Liao, Huang, Fixman & Hayward 2005: BBLF2/3 tethers origin-associated complexes through ZBRK1 and KAP-1. DOI 10.1128/JVI.79.1.245-256.2005. PMID 15596820.
- Thierry et al. 2015: purified BBLF2/3 is a monomer; SAXS envelope is compatible with B-family polymerases. No crystal. DOI 10.1007/s11262-015-1233-6. PMID 26292944.
- UniProt P30118: chain 1–709; disordered 141–176 (MobiDB-lite). FUNCTION and SUBUNIT lines are HAMAP, inferred from homology, not EBV papers.

HSV-1 UL8 cryo-EM domain numbers (Baranovskiy et al. 2025) are UL8 biology. They are not an EBV cut. MSA mapping of those UL8 windows onto BBLF2 is recorded in UL8.md as alignment output only.

Pipeline `fit.json`: core null; “No shared globular core — models are not overlaid.” HSV-1 chain is absent from `public/structures/BBLF2/`.

## Ligands

None. RCSB UniProt search for P30118 returned no entry. Do not seat HSV-1 helicase-primase inhibitors or Zn on BBLF2.

## Sections (EBV numbering)

No paper domain cut. Sections are UniProt chain plus the MobiDB disordered window. HAMAP function is not used as a residue cut.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–709 | Full BBLF2/3 chain | uniprot |
| disordered | 141–176 | Disordered region | uniprot |

### chain 1–709

function: UniProt chain 1–709. Fixman et al. 1992: spliced BBLF2/3 is required in the oriLyt trans-complementation set and is the candidate UL8 homolog. Yokoyama et al. 1999: BBLF2/3 co-assembles with BBLF4 and BSLF1. Liao et al. 2005: origin-tethering through ZBRK1/KAP-1. Thierry et al. 2015: monomeric SAXS envelope.

homologNote: HSV-1 UL8 cryo-EM shows a polymerase-like fold (Yao et al. 2025; Baranovskiy et al. 2025). That fold is HSV-1 evidence. Thierry 2015 SAXS is the EBV low-resolution envelope. KSHV ORF40/41 papers are in ORF40.md.

### disordered 141–176

function: UniProt MobiDB-lite disordered 141–176. No EBV paper naming this window was read.

homologNote: UniProt Q2HR92 disordered window is 502–526. Do not copy EBV 141–176 onto ORF40.

## Whole-protein EBV function

Fixman et al. 1992: BBLF2/3 is required for oriLyt replication and is the candidate UL8 homolog. Yokoyama et al. 1999: tripartite assembly with BBLF4 and BSLF1. Liao et al. 2005: origin tethering. Thierry et al. 2015: 1:1:1 helicase-primase complex; BBLF2/3 monomer. UniProt P30118 protein existence is “inferred from homology”; HAMAP FUNCTION text is not treated as an EBV measurement.

## Gaps

- No experimental BBLF2/3 structure.
- No published EBV residue domain cut.
- UniProt P30118 FUNCTION/SUBUNIT lines are HAMAP, including origin-binding-protein interaction. EBV has no UL9 ortholog in Fixman 1992 Table 1. Do not import HSV-1 UL8–UL9 binding as EBV fact.
- Catalog id is BBLF2; the protein is the BBLF2/BBLF3 splice product. UniProt length 709; Yokoyama 1999 wrote 710 aa.
- Pipeline found no shared core and did not overlay homologs. HSV-1 PDB is missing.
- Zmasek 2019 lists ORF41, not ORF40, in the HEPA SOG with BBLF2/BBLF3.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Fixman, Hayward & Hayward 1992. J Virol 66:5030–5039. DOI 10.1128/JVI.66.8.5030-5039.1992. PMID 1321285.
- Liao, Huang, Fixman & Hayward 2005. J Virol 79:245–256. DOI 10.1128/JVI.79.1.245-256.2005. PMID 15596820.
- Thierry et al. 2015. Virus Genes 51:171–181. DOI 10.1007/s11262-015-1233-6. PMID 26292944.
- Wu et al. 2001. J Virol 75:1487–1506. DOI 10.1128/JVI.75.3.1487-1506.2001. PMID 11152521.
- Yokoyama et al. 1999. J Gen Virol 80:2879–2887. DOI 10.1099/0022-1317-80-11-2879. PMID 10580049.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.

Homolog-only papers used in homologNote lines are cited in ORF40.md and UL8.md.
