# EBV LF1 literature annotation

Priority chain: EBV catalog LF1, UniProt Q8AZJ5, 469 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for published LF1 observations that name the protein. No LF1 residue cut was found. UniProt disordered 203–244 stays `uniprot`. The flanking windows stay `predicted`.

This file is EBV-priority. The trio sequence matches UniProt Q8AZJ5. Catalog strain is B95-8. UniProt CAUTION: PubMed 12771413 displays a B95-8 sequence with a deletion restored by Raji DNA; this protein is encoded by the Raji-restored sequence.

LF1 is not BARF0. Catalog BARF0 Q8AZJ4 is 471 aa and a different sequence. LF1 is not LF2.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), catalog strain B95-8 |
| Gene | LF1 |
| UniProt | Q8AZJ5 (LF1_EBVB9), 469 aa, reviewed |
| Protein | Uncharacterized LF1 protein |
| Sequence source | UniProt Q8AZJ5; proteome UP000153037 |

UniProt lists no FUNCTION comment. SIMILARITY: Epstein-Barr virus LF1 family. Feature: Region 203–244 Disordered. Protein existence: inferred from homology. No PDB cross-reference. InterPro lists Herpes_ORF11.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | LF1 | Q8AZJ5 | B95-8 catalog | 469 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: LF1`. `homologSource` is null. KSHV ORF10 is not a catalog homolog of LF1 and is not overlaid. MHV-68 ORF10 structures are not EBV LF1 structures.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations that name LF1:

- Parker et al. 1990 sequenced Raji DNA spanning the B95-8 deletion and reported three open reading frames in that deletion. The abstract does not name LF1. DOI 10.1016/0042-6822(90)90302-8. PMID 2171209.
- de Jesus et al. 2003 published the updated EBV sequence that UniProt cites for the Raji restoration. DOI 10.1099/vir.0.19054-0. PMID 12771413.
- Davison & Stow 2005: EBV LF1 and LF2 are the ORF10 and ORF11 orthologs; both lie in a region absent from B95-8 and are not required for growth in cell culture. The paper treats ORF10/ORF11 as dUTPase-related by sequence and does not report an LF1 dUTPase assay or an LF1 residue cut. DOI 10.1128/JVI.79.20.12880-12892.2005. PMID 16188990.
- Calderwood et al. 2008: LF1, LF2, and LF3 are deleted from B95-8. LF2 shares weak homology with LF1. The paper is an LF2 function paper. DOI 10.1128/JVI.00315-08. PMID 18562535.
- Wu et al. 2009: EBV LF1 (ORF10) and LF2 (ORF11) both contain a dUTPase-like domain. The IFN screen and IRF7 work in that paper are LF2 results. The authors state that LF1 and LF2 do not appear essential for replication in cell culture because B95-8 lacks that region. DOI 10.1128/JVI.00602-08. PMID 18987133.
- Tierney et al. 2015 detected LF1 transcripts at low levels in Burkitt lymphoma lines and biopsies. DOI 10.1016/j.virol.2014.10.030. PMID 25463610.
- Traylen et al. 2015 identified LF1 among EBV proteins detected by mass spectrometry in Akata cells induced into lytic replication. LF1 is marked as identified only in the EBV-specific search. The paper names no LF1 residue window. DOI 10.3390/pathogens4040739. PMID 26529022.
- Cai et al. 2017 cloned LF1 from Akata BAC DNA, expressed EYFP-LF1 in COS-7 cells, and scored localization as cytoplasmic obviously greater than nuclear. Table 2 lists LF1 as unknown function with a dUTPase-like domain, gammaherpes ORF10 family. No LF1 residue cut. DOI 10.18632/oncotarget.19549. PMID 29050259.
- Bencun et al. 2018: LF1 transcripts in M81-infected cells showed low CDS ribosome coverage and substantial leader ribosome recruitment, which the authors interpret as active repression of LF1 translation. DOI 10.1093/nar/gky129. PMID 29529302.
- Coghill et al. 2021 printed LF1 peptide sequences on a protein microarray and reported IgG reactivity, including a six-residue variant associated with lower IgG. That is serology, not a biochemical function. DOI 10.1016/j.ijid.2021.10.054. PMID 34728343.

No paper retrieved here reports an LF1 catalytic dUTPase assay, an LF1 point mutant, or an LF1 residue window on Q8AZJ5 numbering.

AlphaFold pLDDT on the local model: mean 43.6. Short islands ≥ 70 include 21–33 and 101–110. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for Q8AZJ5 returned no entry.

## Sections (EBV LF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| body | 1–202 | Chain before the UniProt disordered window | predicted |
| disordered | 203–244 | UniProt disordered region | uniprot |
| ctail | 245–469 | Chain after the disordered window | predicted |

### body 1–202 — Chain before the UniProt disordered window

function: No paper names a residue cut in 1–202. Full-length LF1 observations are recorded on the trio literature pass: Cai et al. 2017 cytoplasmic-greater-than-nuclear localization of EYFP-LF1; Traylen et al. 2015 LF1 peptide detection in lytic Akata cells. Those papers do not assign a function to this window.

homologNote: No homolog window.

### disordered 203–244 — UniProt disordered region

function: UniProt Q8AZJ5 marks 203–244 disordered. No paper assigns a function to this window.

homologNote: No homolog window.

### ctail 245–469 — Chain after the disordered window

function: No paper names a residue cut in 245–469. Davison & Stow 2005 and Wu et al. 2009 describe a dUTPase-like domain on LF1 without naming Q8AZJ5 residue bounds. No LF1 dUTPase assay was found.

homologNote: No homolog window.

## Search note

PubMed searches used: `LF1` with Epstein-Barr virus or EBV (6 records); `LF1` with Raji or deletion and Epstein. Additional primary papers that name LF1 were read from full text or abstract: Calderwood 2008, Wu 2009, Traylen 2015, Cai 2017, Bencun 2018, Davison & Stow 2005. RCSB searches used UniProt Q8AZJ5 and the text query `Epstein LF1`. UniProt Q8AZJ5 was read in full.

## Gaps

- No LF1 catalytic-function paper or point mutant.
- No published LF1 residue cut on Q8AZJ5 numbering.
- Catalog sequence depends on the Raji restoration of the B95-8 deletion.
- Cai et al. 2017 localization is from tagged overexpression of Akata LF1 in COS-7 cells.
- No experimental structure.

## Citations

- Parker et al. 1990. Virology 179:339–346. DOI 10.1016/0042-6822(90)90302-8. PMID 2171209.
- de Jesus et al. 2003. J Gen Virol 84:1443–1450. DOI 10.1099/vir.0.19054-0. PMID 12771413.
- Davison & Stow 2005. J Virol 79:12880–12892. DOI 10.1128/JVI.79.20.12880-12892.2005. PMID 16188990.
- Calderwood et al. 2008. J Virol 82:8509–8519. DOI 10.1128/JVI.00315-08. PMID 18562535.
- Wu et al. 2009. J Virol 83:1140–1146. DOI 10.1128/JVI.00602-08. PMID 18987133.
- Tierney et al. 2015. Virology 474:117–130. DOI 10.1016/j.virol.2014.10.030. PMID 25463610.
- Traylen et al. 2015. Pathogens 4:739–751. DOI 10.3390/pathogens4040739. PMID 26529022.
- Cai et al. 2017. Oncotarget 8:70006–70034. DOI 10.18632/oncotarget.19549. PMID 29050259.
- Bencun et al. 2018. Nucleic Acids Res 46:2802–2819. DOI 10.1093/nar/gky129. PMID 29529302.
- Coghill et al. 2021. Int J Infect Dis 114:65–71. DOI 10.1016/j.ijid.2021.10.054. PMID 34728343.
