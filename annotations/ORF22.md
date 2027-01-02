# KSHV ORF22 literature annotation

Priority chain: KSHV GK18 ORF22 / gH, UniProt F5HAK9, 730 aa (sequence version 1).
Homologs: EBV B95-8 BXLF2, UniProt P03231, 706 aa; HSV-1 strain 17 UL22, UniProt P06477, 838 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

Catalog id confirmed: ORF22, trioId BXLF2.

## Homolog call

Same glycoprotein H ortholog set as BXLF2.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF22 (gH) | F5HAK9 | GK18 | 730 |
| EBV | BXLF2 | P03231 | B95-8 | 706 |
| HSV-1 | UL22 | P06477 | 17 | 838 |

Sources: Zmasek et al. 2019 DAIO Table 2, Glycoprotein H_ABG = UL22 / BXLF2 / ORF22, DOI 10.1016/j.virol.2019.01.005; McGeoch & Davison 1986 HSV-1 gH homologues, DOI 10.1093/nar/14.10.4281; UniProt F5HAK9 recommended name Envelope glycoprotein H.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 27.0% id / 47.0% sim, n=692
- KSHV–HSV-1: 23.3% id / 42.1% sim, n=656

## Domain / core cut

Su et al. 2020 crystal of KSHV gH/gL bound to EphA2 LBD. The paper states this was the first reported KSHV gH/gL structure. Domain cuts from that paper, KSHV numbering:

- D-I: A22–I87
- D-II: R88–N365
- D-III: H366–I552
- D-IV: P553–A703

DOI 10.1038/s41467-020-19617-9. PMID 33235207.

The Su 2020 KSHV crystal is PDB 7CZF. RCSB maps 7CZF gH to UniProt Q98142, not catalog F5HAK9. Q98142 is unreviewed TrEMBL, gene ORF22, 730 aa, sequence identical to F5HAK9 in this pass. 7CZF is therefore a KSHV gH structure whose accession is not the catalog accession.

Catalog-accession structure:

- 9Z3Q, cryo-EM 3.51 Å, gH chain E = 23–698, UniProt F5HAK9. Wan et al. 2026. DOI 10.1371/journal.ppat.1013772. PMID 41499715. Complex with MLKH3 and MLKH10 Fabs. No deposited small-molecule ligand.

UniProt F5HAK9 topology: signal 1–21; chain 22–730; virion surface 22–706; transmembrane 707–727; intravirion 728–730. Region 190–254 Interaction with gL (HAMAP). Glycosylation sites listed by HAMAP; this pass did not re-map those Asn residues onto 9Z3Q.

Published experimental cuts:

- Pertel 2002: HHV-8 gB, gH, and gL mediate cell fusion. DOI 10.1128/jvi.76.9.4390-4400.2002. PMID 11932406.
- Hahn et al. 2012: EphA2 is a cellular receptor for KSHV; gH/gL binds EphA2. DOI 10.1038/nm.2805. PMID 22635007.
- Großkopf et al. 2018: conserved KSHV gH motif E-L-E-F-N; E52A/F53A and E52K abolish EphA2 binding; recombinant virus gH-ELAAN. The same paper printed KSHV L60A and W62A: those single point mutations abrogated binding of Eph receptors while apparently causing only a minor decrease in gL association. DOI 10.1371/journal.ppat.1006912. PMID 29432452.
- Chen, Schaller, Jardetzky & Longnecker 2020: ELEFN 50–54 to ELAAN lowers KSHV fusion. DOI 10.1128/jvi.01454-20. PMID 32847853.
- Su et al. 2020: EphA2 LBD binds the tip of gH D-I and gL; KSHV gH/gL KD ~17.5 nM versus EBV ~4.12 µM. Buried surface 1180 Å². Su listed KSHV gH contact residues E52, F53, and N54.
- Light et al. 2021: KSHV gH/gL–EphA2 structure 7B7N. DOI 10.1371/journal.pbio.3001392. PMID 34499637. 7B7N gH also maps to Q98142, not F5HAK9.
- Wan et al. 2026: neutralizing mAbs map to five epitope clusters on KSHV gH/gL; MLKH1 and MLKH5 block EphA2 binding. 9Z3Q is MLKH3/MLKH10, not the EphA2-site antibodies.

No published KSHV gH core cut other than the Su 2020 domain bounds was found. Pipeline fit.json core on the EBV-priority trio is BXLF2 20–672, not a KSHV paper cut.

## Ligands

Catalog accession F5HAK9: RCSB search returned only 9Z3Q. That entry has no nonpolymer ligand.

Q98142-mapped complexes, recorded because the sequence matches F5HAK9 but the UniProt accession does not:

| PDB | Method | Resolution | Ligand | Notes |
| --- | --- | --- | --- | --- |
| 7CZF | X-ray | 3.20 Å | NAG | gH UniProt Q98142, residues 22–698. EphA2 LBD. Su et al. 2020. PDB DOI 10.2210/pdb7CZF/pdb. |
| 7B7N | X-ray | 2.69 Å | NAG; NA; CL | gH UniProt Q98142, residues 26–704. gL maps to F5HDB7. Light et al. 2021. PDB DOI 10.2210/pdb7B7N/pdb. |

Do not seat EBV gp42 or an HSV-1 gH glycan on ORF22. Antibodies are not counted as ligands.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–21 | Signal peptide | uniprot |
| di | 22–87 | D-I | literature |
| elefn | 50–54 | ELEFN Eph-binding motif | literature |
| e52 | 52 | Glu52, EphA2 contact | literature |
| f53 | 53 | Phe53, EphA2 contact | literature |
| l60 | 60 | Leu60, Eph-binding adjacent residue | literature |
| w62 | 62 | Trp62, Eph-binding adjacent residue | literature |
| dii | 88–365 | D-II | literature |
| gl | 190–254 | gL interaction region | uniprot |
| diii | 366–552 | D-III | literature |
| div | 553–703 | D-IV | literature |
| stem | 704–706 | Ectodomain C-terminus after Su D-IV | uniprot |
| tm | 707–727 | Transmembrane helix | uniprot |
| ctail | 728–730 | Intravirion tail | uniprot |

This table is written to `segmentsByPriority.kshv` on `BXLF2.json`. The EBV primary table is unchanged. Live KSHV D-I is 22–87, not the MSA map 32–87 of EBV 19–65.

### di 22–87

function: Su et al. 2020 D-I A22–I87. gL binds D-I. EphA2 LBD contacts the tip of D-I and gL. Hahn et al. 2012: EphA2 is a KSHV receptor. Catalog F5HAK9 residue 87 is L; Su et al. 2020 printed I87. The numbered window stays 22–87. Großkopf et al. 2018 nested ELEFN 50–54 inside this window.

homologNote: MSA pairs KSHV 22–87 with EBV 15–65. Matsuura 2010 EBV D-I is gH 20–65. Do not paste EBV L65/L69 onto ORF22.

### elefn 50–54, e52 52, f53 53

function: Großkopf et al. 2018 named KSHV gH motif E-L-E-F-N. E52A/F53A abolished EphA2 binding without affecting gL association; E52K also abolished EphA2 binding. Recombinant KSHV gH-ELAAN carries E52A and F53A. Catalog residues 50–54 are ELEFN. Chen, Schaller, Jardetzky & Longnecker 2020 mutated ELEFN 50–54 to ELAAN and measured lower KSHV fusion. Su et al. 2020 listed E52, F53, and N54 among KSHV gH contacts with EphA2 LBD. Light et al. 2021: gH E52 salt-bridges EphA2 R103.

homologNote: MSA pairs KSHV 50–54 with EBV 28–32. Chen, Schaller, Jardetzky & Longnecker 2020 named EBV DIEGH 28–32 as the corresponding stretch and found that swapping in ELEFN did not raise EBV fusion. That EBV result stays on BXLF2. No HSV-1 residue was paired to KSHV 50–54 in this MSA.

### l60 60 and w62 62

function: Großkopf et al. 2018 printed KSHV gH L60A and W62A as single point mutations adjacent to the E-L-E-F-N motif. Those mutants abrogated binding of Eph receptors while apparently causing only a minor decrease in gL association. The KSHV scan used EphA2. Catalog F5HAK9 residue 60 is L and residue 62 is W. The paper’s next sentence says this might indicate additional, direct interaction with EphA2 at those positions; that is the paper’s suggestion, not a crystal contact.

homologNote: MSA pairs KSHV Leu60 with EBV Ile38 and HSV-1 Ile109, and KSHV Trp62 with EBV Trp40 and HSV-1 Lys111. Do not paste KSHV L60A or W62A onto EBV BXLF2 or HSV-1 UL22. Großkopf et al. 2018 named V51A, R59A, and Y60A as RRV mutants. Those RRV residues were not copied onto KSHV ORF22. Catalog F5HAK9 residue 51 is L, residue 59 is F, and residue 60 is L.

### dii 88–365, gl 190–254

function: Su et al. 2020 D-II R88–N365. UniProt HAMAP gL-interaction region 190–254. No KSHV paper naming a KGD motif on ORF22 was read in this pass.

homologNote: EBV KGD 188–190 is an EBV result (Matsuura et al. 2010). MSA pairs that triplet with KSHV 213–215. That pairing is not a KSHV integrin paper.

### diii 366–552 and div 553–703

function: Su et al. 2020 D-III H366–I552 and D-IV P553–A703. Wan et al. 2026 9Z3Q models gH 23–698 with Fabs; domain assignment of the MLKH3/MLKH10 epitopes was not re-extracted from the cryo-EM paper beyond the PLoS Pathogens abstract and RCSB title.

homologNote: Matsuura 2010 EBV D-III/D-IV numbers stay on BXLF2.

### stem, tm, ctail

function: UniProt virion surface 22–706; TM 707–727; intravirion 728–730. Su D-IV ends at A703.

homologNote: EBV TM 683–703 and HSV-1 TM 804–824 are homolog topology, not KSHV measurements.

## Whole-protein KSHV function

UniProt F5HAK9 FUNCTION: gH/gL required for fusion with gB; targets host EPHA2. Pertel 2002: gB, gH, and gL mediate cell fusion. Hahn et al. 2012: EphA2 is a KSHV receptor engaged by gH/gL. Su et al. 2020: EphA2 LBD binds KSHV gH/gL mainly through gL. Wan et al. 2026: infection-elicited mAbs neutralize KSHV and define gH/gL vulnerability sites.

## Gaps

- 7CZF and 7B7N map to UniProt Q98142, not catalog F5HAK9. Sequences are identical; accessions are not.
- 9Z3Q has no deposited glycan.
- Großkopf et al. 2018 is the KSHV gH mutagenesis table used here: ELEFN 50–54, E52, F53, L60, and W62. RRV V51A, R59A, and Y60A were not copied onto ORF22.
- Pipeline core on the EBV-priority trio is BXLF2 20–672.
- HSV overlay n = 172, RMSD 1.69 Å.

## Citations

- Chen, Schaller, Jardetzky & Longnecker 2020. J Virol 94:e01454-20. DOI 10.1128/jvi.01454-20. PMID 32847853.
- Großkopf et al. 2018. PLoS Pathog 14:e1006912. DOI 10.1371/journal.ppat.1006912. PMID 29432452.
- Hahn et al. 2012. Nat Med 18:961–966. DOI 10.1038/nm.2805. PMID 22635007.
- Light et al. 2021. PLoS Biol 19:e3001392. DOI 10.1371/journal.pbio.3001392. PMID 34499637. PDB 7B7N.
- Matsuura et al. 2010. Proc Natl Acad Sci U S A 107:22641–22646. DOI 10.1073/pnas.1011806108. PMID 21149717.
- McGeoch & Davison 1986. Nucleic Acids Res 14:4281–4292. DOI 10.1093/nar/14.10.4281. PMID 3012465.
- Pertel 2002. J Virol 76:4390–4400. DOI 10.1128/jvi.76.9.4390-4400.2002. PMID 11932406.
- Su et al. 2020. Nat Commun 11:5964. DOI 10.1038/s41467-020-19617-9. PMID 33235207. PDB 7CZF / 7CZE.
- Wan et al. 2026. PLoS Pathog 22:e1013772. DOI 10.1371/journal.ppat.1013772. PMID 41499715. PDB 9Z3Q.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
