# EBV EBNA2 literature annotation

Priority chain: EBV B95-8 EBNA2 / BYRF1, UniProt P12978, 487 aa.
Homolog call: **none**. Catalog `homologs` lists only `ebv: EBNA2`. `homologSource` is null.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. There is no KSHV or HSV-1 EBNA2 ortholog in the catalog. Do not overlay LANA, ORF50, or any HSV immediate-early protein on EBNA2.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | EBNA2 | P12978 | B95-8 | 487 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog lists EBNA2 as an EBV-only latency gene.
- Cohen, Wang & Kieff 1991 map EBNA2 domains on EBV sequence. DOI 10.1128/jvi.65.5.2545-2554.1991
- Ling, Rawlins & Hayward 1993: EBNA2 is targeted to DNA by cellular CBF1, not by a viral DNA-binding ortholog. DOI 10.1073/pnas.90.20.9237

No shared globular core. Overlay core: none. `hasCore` stays false. Current trio JSON has `fit` null.

## Published domain / core cut

Published experimental cuts. Cohen et al. 1991 numbered domains on W91 EBNA2; B95-8 P12978 is 487 aa. Residue calls below use P12978 sequence and later B95-8 papers where they name residues.

- Cohen et al. 1991: conserved N-terminus 1–58; polyproline 59–95; charged domain 96–134; divergent domain 135–281; proline-rich 282–330; basic / RG repeat 331–369; acidic 370–475; basic C-terminus 476–483. Deletion of both basic domains was required to prevent nuclear localization. DOI 10.1128/jvi.65.5.2545-2554.1991
- Cohen & Kieff 1991: a 37-aa acidic domain is a direct transcriptional activator. DOI 10.1128/jvi.65.11.5880-5885.1991
- Ling et al. 1993: EBNA2 aa 252–425 binds CBF1; mutation of aa 323 and 324 abolishes CBF1 binding and Cp activation. DOI 10.1073/pnas.90.20.9237
- Ling & Hayward 1995: CR6 peptide 318–327; WW323,324. DOI 10.1128/jvi.69.3.1944-1950.1995
- P12978 sequence: WW at 323–324 (GPPWWPP). Some later papers print WW319/320; that numbering is not P12978.
- Friberg et al. 2015: N-terminal dimerization domain, NMR 2N2J. DOI 10.1371/journal.ppat.1004910
- Chabot et al. 2014: acidic peptide complex with TFIIH Tfb1/p62, NMR 2MKR. DOI 10.1371/journal.ppat.1004042
- Harter et al. 2016: BS69 / ZMYND11 bound to EBNA2 PXLXP peptide, crystal 5HDA. DOI 10.1371/journal.ppat.1005414
- UniProt P12978: SMARCB1 binding 1–210; disordered 52–121 and 258–487; RG repeats 345–358; PXLXP motifs 383–387 and 437–441; mutagenesis W385 and W439 lose ZMYND11 binding.

Recommended overlay core: none. Experimental structures are peptides or the N-terminal dimer, not a full-chain globule.

## Ligands

No small-molecule ligand of full-length EBNA2.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 2N2J | NMR | none | EBNA2 N-terminal domain. UniProt chains A/B = 1–58. Friberg 2015. |
| 2MKR | NMR | host Tfb1 | EBNA2 peptide UniProt 453–465 (DLDESWDYIFETT). Chabot 2014. |
| 5HDA | X-ray 2.39 Å | host BS69; ZN on the host MYND domain | EBNA2 peptide UniProt 381–389 (SMPELSPVL). Harter 2016. Zinc is on the host protein. |
| 9D95 | X-ray 2.80 Å | HLA–TCR; NAG, SO4, P6G | EBNA2 peptide UniProt 14–23. RCSB citation “T cell recognition of a viral antigen”; no DOI on the entry. Antigen-presentation complex, not an EBNA2 fold. |
| 9D96 | X-ray 2.40 Å | HLA–KIR; NAG | Same peptide window. RCSB citation has no DOI. |

Do not seat RBP-Jκ as a ligand toggle. No EBNA2–RBP-Jκ crystal was found on UniProt P12978 or the RCSB accession search.

## Sections (EBV EBNA2 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| ntd | 1–58 | Conserved N-terminus / dimerization domain | literature |
| polypro | 59–95 | Polyproline domain | literature |
| charged | 96–134 | Conserved charged domain | literature |
| diverge | 135–251 | Divergent domain before the CBF1 window | literature |
| cbf1n | 252–317 | Start of the CBF1-binding window | literature |
| ww | 318–327 | CR6 WW peptide | literature |
| wwres | 323–324 | WW323/324 (nested) | literature |
| prorich | 328–344 | Remainder of the proline-rich / targeting stretch | literature |
| rg | 345–358 | Arginine-glycine repeats | literature |
| basic | 359–369 | Remainder of the basic domain | literature |
| acidic | 370–448 | Acidic domain before the second PXLXP | literature |
| pxlxp1 | 383–387 | First PXLXP / ZMYND11 motif (nested) | literature |
| pxlxp2 | 437–441 | Second PXLXP / ZMYND11 motif (nested) | literature |
| tad | 449–465 | Acidic activation peptide seen in 2MKR | literature |
| ctail | 466–487 | C-terminal tail | literature |

### ntd 1–58 — Conserved N-terminus / dimerization domain

function: Cohen et al. 1991: conserved, slightly negatively charged N-terminus aa 1–58. Friberg et al. 2015: this region folds as a dimer required for target-gene activation (PDB 2N2J). UniProt SMARCB1/INI1 binding starts at 1.

homologNote: No homolog window.

### polypro 59–95 — Polyproline domain

function: Cohen et al. 1991: polyproline domain aa 59–95; deletion of 19–110 abolishes transformation. UniProt disordered 52–121; compositional bias Pro 58–100.

homologNote: No homolog window.

### charged 96–134 — Conserved charged domain

function: Cohen et al. 1991: short conserved charged domain aa 96–134. Deletion 112–141 was among the mutants they tested.

homologNote: No homolog window.

### diverge 135–251 — Divergent domain before the CBF1 window

function: Cohen et al. 1991: long divergent domain aa 135–281. Ling et al. 1993 start the CBF1-binding fragment at aa 252, so 135–251 is the divergent stretch before that fragment. Type 1 and type 2 EBNA2 diverge strongly here (Cohen 1991).

homologNote: No homolog window.

### cbf1n 252–317 — Start of the CBF1-binding window

function: Ling et al. 1993: GST–EBNA2 252–425 binds CBF1. Ling & Hayward 1995: CR5 contributes to optimal CBF1 interaction. The WW peptide is cut out as its own section.

homologNote: No homolog window. CBF1 / RBP-Jκ is a host protein.

### ww 318–327 — CR6 WW peptide

function: Ling & Hayward 1995: CR6 peptide aa 318–327 competes for CBF1 binding; the WW323,324 mutant peptide does not.

homologNote: No homolog window.

### wwres 323–324 — WW323/324 (nested)

function: Ling et al. 1993: mutation of aa 323 and 324 abolishes CBF1 interaction and Cp activation. P12978 sequence at 323–324 is WW.

homologNote: No homolog window.

### prorich 328–344 — Remainder of the proline-rich / targeting stretch

function: Cohen et al. 1991 proline-rich domain 282–330 overlaps the CBF1 window. This slice is the remainder after CR6. No additional point mutant in 328–344 was required for the WW call.

homologNote: No homolog window.

### rg 345–358 — Arginine-glycine repeats

function: UniProt 345–358, 6.5 × 2 aa tandem repeats of R-G. Cohen et al. 1991 place the RG motif inside basic domain 331–369. A 1994 study found the RG domain critical but not essential for transformation; that paper was located as Europe PMC PMC237038 and was not fully re-read here.

homologNote: No homolog window.

### basic 359–369 — Remainder of the basic domain

function: Cohen et al. 1991 basic domain 331–369. Either basic domain is sufficient for nuclear localization; deletion of both is required to block nuclear localization.

homologNote: No homolog window.

### acidic 370–448 — Acidic domain before the second PXLXP

function: Cohen et al. 1991 acidic domain 370–475. Cohen & Kieff 1991: a 37-aa acidic domain is a direct activator. UniProt disordered 258–487.

homologNote: No homolog window.

### pxlxp1 383–387 — First PXLXP / ZMYND11 motif (nested)

function: UniProt motif 383–387; mutagenesis W385 complete loss of ZMYND11 interaction. Harter et al. 2016 crystal 5HDA uses peptide SMPELSPVL (UniProt 381–389).

homologNote: No homolog window.

### pxlxp2 437–441 — Second PXLXP / ZMYND11 motif (nested)

function: UniProt motif 437–441; mutagenesis W439 complete loss of ZMYND11 interaction.

homologNote: No homolog window.

### tad 449–465 — Acidic activation peptide seen in 2MKR

function: Chabot et al. 2014 NMR complex of the EBNA2 acidic peptide with TFIIH subunit Tfb1/p62 (PDB 2MKR). UniProt maps the peptide to 453–465. Cohen 1991 acidic domain includes this stretch.

homologNote: No homolog window.

### ctail 466–487 — C-terminal tail

function: Cohen et al. 1991 short basic conserved C-terminus 476–483; P12978 ends at 487. Sequence 476–487 is EGPSKRPRPSIQ. No published point mutant of 466–487 was read here beyond the domain deletion series.

homologNote: No homolog window.

## Whole-protein EBV function

EBNA2 is essential for B-cell growth transformation and transactivates LMP1, CD21, and CD23 (Cohen, Wang & Kieff 1991). It does not bind Cp DNA directly; CBF1 / RBP-Jκ targets it to DNA (Ling et al. 1993). WW323/324 are required for that contact (Ling 1993; Ling & Hayward 1995). The acidic domain recruits basal transcription factors (Cohen & Kieff 1991; Chabot et al. 2014). UniProt FUNCTION also lists EBNA-LP, LMP2A, MYC, SMARCB1, SPI1, and EBF1; those partners are UniProt / later papers and are not all re-mapped to residues here.

## Gaps

- Cohen 1991 domain numbers are W91; B95-8 P12978 is the chain used here. WW is 323–324 on P12978.
- No full-length EBNA2 crystal. No RBP-Jκ co-crystal on the UniProt PDB list.
- 9D95 / 9D96 are MHC peptide complexes with no journal DOI on the RCSB entry.
- RG-repeat 1994 paper was not fully re-read.
- Current trio JSON sections are UniProt seeds. This file does not rewrite `public/data/trios/EBNA2.json`.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0.
- Chabot et al. 2014. Structural and Functional Characterization of a Complex between the Acidic Transactivation Domain of EBNA2 and the Tfb1/p62 Subunit of TFIIH. PLoS Pathog. DOI 10.1371/journal.ppat.1004042. PMID 24675874. PDB 2MKR.
- Cohen, Wang & Kieff 1991. Epstein-Barr virus nuclear protein 2 mutations define essential domains for transformation and transactivation. J Virol 65:2545–2554. DOI 10.1128/jvi.65.5.2545-2554.1991.
- Cohen & Kieff 1991. An Epstein-Barr virus nuclear protein 2 domain essential for transformation is a direct transcriptional activator. J Virol. DOI 10.1128/jvi.65.11.5880-5885.1991.
- Friberg et al. 2015. The EBNA-2 N-Terminal Transactivation Domain Folds into a Dimeric Structure Required for Target Gene Activation. PLoS Pathog. DOI 10.1371/journal.ppat.1004910. PMID 26024477. PDB 2N2J.
- Harter et al. 2016. BS69/ZMYND11 C-Terminal Domains Bind and Inhibit EBNA2. PLoS Pathog. DOI 10.1371/journal.ppat.1005414. PMID 26845565. PDB 5HDA.
- Ling, Rawlins & Hayward 1993. The Epstein-Barr virus immortalizing protein EBNA-2 is targeted to DNA by a cellular enhancer-binding protein. Proc Natl Acad Sci USA 90:9237–9241. DOI 10.1073/pnas.90.20.9237. PMID 8415684.
- Ling & Hayward 1995. Contribution of conserved amino acids in mediating the interaction between EBNA2 and CBF1/RBPJk. J Virol 69:1944–1950. DOI 10.1128/jvi.69.3.1944-1950.1995. PMID 7853539.

PDB DOIs: 10.2210/pdb2N2J/pdb; 10.2210/pdb2MKR/pdb; 10.2210/pdb5HDA/pdb; 10.2210/pdb9D95/pdb; 10.2210/pdb9D96/pdb.
