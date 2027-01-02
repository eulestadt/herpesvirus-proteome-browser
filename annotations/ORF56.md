# KSHV ORF56 literature annotation

Priority chain: KSHV GK18 ORF56, UniProt F5HIN0, 843 aa.
Homologs: EBV B95-8 BSLF1, UniProt P03193, 874 aa; HSV-1 strain 17 UL52, UniProt P10236, 1058 aa.
This file is KSHV-priority.

## Homolog call

Same primase set. ICTV Table 2 names ORF56. Zmasek et al. 2019 lists UL52 / BSLF1 / ORF56. Wu et al. 2001 and Chen et al. 2023 treat ORF56 as the KSHV primase.

MSA: KSHV–EBV 37.6% id / 54.4% sim, n=811; KSHV–HSV 28.0% id / 45.1% sim, n=804.

## Domain / core cut

No experimental structure of ORF56. UniProt F5HIN0 has no PDB cross-reference.

Published KSHV facts:

- Wu et al. 2001: ORF56 is the primase component of the tripartite complex with ORF44 and ORF40/41. GFP-ORF56 nuclear translocation is limited when expressed alone.
- Chen et al. 2023: GFP-ORF56 is cytoplasmic alone. Nuclear transport requires both ORF40/41 and ORF44. ORF9, ORF59, and ORF6 did not move ORF56 into the nucleus. DOI 10.1128/spectrum.02254-23.
- Nabiee et al. 2020: BAC16 virions from iSLK producer cells. Main-text Table 2 prints ORF56 DNA primase, 843 aa, 6 trypsin and 4 chymotrypsin peptides. Supplementary Tables S2 and S5 print the residue windows. Each printed peptide matches catalog F5HIN0 at the printed window, including the flanking residues. DOI 10.3390/v12121382. PMID 33276600.

UniProt F5HIN0 HAMAP: sites 500 and 502 essential for primase activity; zinc finger 785–824. Sequence at 500 and 502 is D and D. Catalog residues 500–502 are DFD. No ORF56 point mutant was read. Do not copy Sompallae et al. 2008 EBV C819/C824 mutants onto ORF56.

The Nabiee windows are mass-spectrometry peptide windows from BAC16 virions. They are not mutants and not domain boundaries. HSV-1 UL52 and EBV BSLF1 residue numbers were not copied onto this table.

## Ligands

None.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–843 | ORF56 primase subunit | literature |
| pep40 | 40–46 | Virion peptide FSVLHDL | literature |
| pep247 | 247–254 | Virion peptide ETEAIDRT | literature |
| pep353 | 353–360 | Virion peptide VGERCVYW | literature |
| pep426 | 426–439 | Virion peptide QFFTMLQEDGLERY | literature |
| pep497 | 497–507 | Virion peptide WVLDFDLPVCR | literature |
| dxd | 500–502 | DFD, UniProt essential sites | uniprot |
| pep525 | 525–538 | Virion peptide EAILDIIQLLGPVD | literature |
| pep535 | 535–548 | Virion peptide GPVDPRTHPVYFFK | literature |
| pep595 | 595–605 | Virion peptide ALTGILNRTIK | literature |
| pep701 | 701–708 | Virion peptide NENFLENK | literature |
| pep726 | 726–735 | Virion peptide TLSGRSIEDW | literature |
| zf | 785–824 | Zinc finger, UniProt | uniprot |

function: Chen et al. 2023: ORF56 nuclear transport requires ORF44 and ORF40/41. Wu et al. 2001: ORF56 is the primase subunit. Nabiee et al. 2020 recovered ORF56 peptides from BAC16 virions. UniProt marks D500, D502, and the zinc finger. No KSHV catalytic mutant was read.

homologNote: MSA pairs KSHV D500/D502 with EBV D503/D505 and HSV D628/D630. HSV DxD mutants stay on UL52.md. EBV C819/C824 DUB mutants stay on BSLF1.md.

### pep40, pep247, pep353, pep426, pep497, pep525, pep535, pep595, pep701, pep726

function: Nabiee et al. 2020 recovered these ORF56 peptides from BAC16 virions. Table S2 prints trypsin windows 426–439 K.QFFTMLQEDGLERY.W, 497–507 R.WVLDFDLPVC(+57.02)R.D, 525–538 R.EAILDIIQLLGPVD.P, 535–548 L.GPVDPRTHPVYFFK.S, 595–605 V.ALTGILNRTIK.L, and 701–708 R.NENFLENK.T. Table S5 prints chymotrypsin windows 40–46 F.FSVLHDL.F, 247–254 L.ETEAIDRT.I, 353–360 L.VGERC(+57.02)VYW.C, and 726–735 E.TLSGRSIEDW.L. Each unmodified peptide matches catalog F5HIN0. Peptide 497–507 contains catalog D500, F501, and D502. These rows are mass-spectrometry peptide windows from BAC16 virions, not mutants or domain boundaries.

homologNote: Homolog ranges on the trio JSON are MSA maps of these KSHV windows. They are not EBV BSLF1 or HSV-1 UL52 paper cuts. HSV-1 UL52 and EBV BSLF1 residue numbers were not copied onto ORF56.

### dxd 500–502

function: UniProt F5HIN0 HAMAP: sites 500 and 502 essential for primase activity. Sequence at 500 and 502 is D and D. Catalog residues 500–502 are DFD. Nabiee et al. 2020 peptide 497–507 covers this triplet. No ORF56 point mutant was read.

homologNote: MSA pairs KSHV D500/D502 with EBV D503/D505 and HSV D628/D630. Do not copy Sompallae et al. 2008 EBV C819/C824 mutants onto ORF56.

## Gaps

- No ORF56 structure, ligand, or catalytic mutant.
- Domain ranges other than UniProt features are not KSHV paper cuts.
- Nabiee et al. 2020 windows confirm virion peptides. They do not define primase domains.

## Citations

- Chen et al. 2023. DOI 10.1128/spectrum.02254-23.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Nabiee et al. 2020. DOI 10.3390/v12121382. PMID 33276600.
- Wu et al. 2001. DOI 10.1128/JVI.75.3.1487-1506.2001.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
