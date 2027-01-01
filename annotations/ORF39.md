# KSHV ORF39 literature annotation

Priority chain: KSHV GK18 ORF39 / gM, UniProt F5HDD0, 400 aa (sequence version 1).
Homologs: EBV B95-8 BBRF3, UniProt P03215, 405 aa; HSV-1 strain 17 UL10, UniProt P04288, 473 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same glycoprotein M ortholog set as BBRF3.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF39 (gM) | F5HDD0 | GK18 | 400 |
| EBV | BBRF3 | P03215 | B95-8 | 405 |
| HSV-1 | UL10 | P04288 | 17 | 473 |

Sources: Zmasek et al. 2019 DAIO Table 2, Glycoprotein M_ABG = UL10 / BBRF3 / ORF39, DOI 10.1016/j.virol.2019.01.005; Koyano et al. 2003, HHV-8 gM encoded by ORF39, DOI 10.1099/vir.0.18941-0, PMID 12771417; UniProt F5HDD0 recommended name Envelope glycoprotein M.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 43.9% id / 64.0% sim, n=394
- KSHV–HSV-1: 19.9% id / 41.5% sim, n=376

Akewushola & Chandran 2005 listed ORF39 as 399 aa and reported virion peptides 350–363 TPTVHQKPPPLPAK and 372–379 DISTPAPR. UniProt F5HDD0 is 400 aa. Those peptide sequences are present in the F5HDD0 sequence used here. DOI 10.1128/jvi.79.2.800-811.2005. PMID 15613308.

## Domain / core cut

No experimental structure of KSHV gM was found. RCSB UniProt search for F5HDD0 returned no entry. Topology is UniProt HAMAP MF_04035.

UniProt F5HDD0 topology (predicted):

- Intravirion 1–16; TM 17–37; virion surface 38–76; TM 77–97; intravirion 98–113; TM 114–134; virion surface 135–152; TM 153–173; intravirion 174–208; TM 209–229; virion surface 230–234; TM 235–255; intravirion 256–270; TM 271–291; virion surface 292–300; TM 301–321; intravirion 322–400
- Disulfide 44–44 interchain with gN (HAMAP)
- Disordered 348–394 (MobiDB-lite)
- PTM: N-glycosylated

Published experimental observations:

- Koyano et al. 2003: gM8 appears as 46 kDa and 80 kDa species in TPA-treated BCBL-1 cells; tunicamycin shifts those masses, supporting N-glycosylation. gM8 is a virion component. gM8 forms a complex with gN8. gN8 is required for functional processing of gM8. Coexpression of gM8 and gN8 inhibited cell fusion induced by HSV-1 glycoproteins or by Moloney MLV envelope. DOI 10.1099/vir.0.18941-0.
- Akewushola & Chandran 2005: ORF39 peptides recovered from purified KSHV virions.
- Arias et al. 2014 KSHV 2.0: ORF39 annotated as glycoprotein M, delayed-early timing 24–48 h. DOI 10.1371/journal.ppat.1003847. PMID 24453964.
- 2025 J Virol chimera paper: RRV gM or gN nonsense mutants were noninfectious; KSHV gM or gN restored RRV replication. Substitution of RRV gN into a KSHV BAC impaired KSHV assembly. DOI 10.1128/jvi.01922-24. PMID 39998253. That paper is a KSHV/RRV chimera study, not a residue scan of ORF39.

No published KSHV ORF39 point mutant or domain deletion was found.

Pipeline core remains the EBV pLDDT island 114–294. That is not a KSHV cut. HSV overlay n = 125, RMSD 1.49 Å.

## Ligands

None.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ncyto | 1–16 | Predicted N-terminal cytoplasmic segment | uniprot |
| tm1 | 17–37 | Predicted TM1 | uniprot |
| ecto1 | 38–76 | Predicted first virion-surface loop | uniprot |
| cys44 | 44 | Cys44, predicted interchain disulfide with gN | uniprot |
| tm_body | 77–321 | Predicted remaining TM bundle | uniprot |
| ctail | 322–400 | Predicted cytoplasmic tail | uniprot |
| pep350 | 350–363 | Virion peptide TPTVHQKPPPLPAK | literature |
| pep372 | 372–379 | Virion peptide DISTPAPR | literature |
| disorder | 348–394 | Disordered C-terminus | uniprot |

### cys44

function: UniProt HAMAP interchain disulfide with gN. Koyano et al. 2003 showed gM8–gN8 complex formation. No published KSHV Cys44 mutant was found.

homologNote: HSV-1 disulfide is gM Cys59–gN Cys46 (Striebinger et al. 2016). EBV UniProt lists Cys44 by HAMAP. Do not paste HSV-1 Cys59 onto ORF39.

### pep350 and pep372

function: Akewushola & Chandran 2005 recovered these ORF39 peptides from KSHV virions. They confirm virion incorporation. They are mass-spectrometry peptides, not functional motifs.

homologNote: No matching EBV or HSV-1 peptide mapping was used here.

### tm_body and ctail

function: UniProt predicted topology. Koyano et al. 2003: gN8 is required for functional processing of gM8. No published KSHV mutant of an individual helix or of the tail was found. No published mutant or structure was found for the predicted TM windows.

homologNote: EBV Lake 2000 tail hypothesis and HSV-1 Striebinger 2015 TM-core mapping are those viruses' results.

## Whole-protein KSHV function

UniProt F5HDD0 FUNCTION copies the family gM statement. Koyano et al. 2003: gM8 is N-glycosylated, virion-associated, complexed with gN8, and coexpression inhibits cell fusion in transfection assays. Akewushola 2005: gM is a KSHV virion protein. The 2025 chimera paper supports a KSHV assembly role for the gM/gN pair without mapping residues.

## Gaps

- No experimental structure.
- Topology is HAMAP prediction.
- No published ORF39 point mutant.
- Akewushola 2005 listed 399 aa; catalog F5HDD0 is 400 aa.
- Pipeline core is an EBV pLDDT island.

## Citations

- Akewushola & Chandran 2005. J Virol 79:800–811. DOI 10.1128/jvi.79.2.800-811.2005. PMID 15613308.
- Arias et al. 2014. PLoS Pathog 10:e1003847. DOI 10.1371/journal.ppat.1003847. PMID 24453964.
- Koyano, Mar, Stamey & Inoue 2003. J Gen Virol 84:1485–1491. DOI 10.1099/vir.0.18941-0. PMID 12771417.
- Striebinger et al. 2016. Viruses 8:83. DOI 10.3390/v8030083. PMID 26999189.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Golas, Park & Wong 2025. J Virol. DOI 10.1128/jvi.01922-24. PMID 39998253.
