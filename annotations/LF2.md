# EBV LF2 literature annotation

Priority chain: EBV catalog LF2, UniProt P0C725, 429 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for published gene-level functions and for Heilmann et al. 2010 LF2 deletion windows. Rta residue numbers from Heilmann 2010 belong to BRLF1, not LF2.

This file is EBV-priority. The trio sequence matches UniProt P0C725. Catalog strain is B95-8. UniProt CAUTION: the protein is encoded by Raji DNA that restores the B95-8 deletion. Calderwood et al. 2008 state that LF2 is deleted from reference strain B95-8.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), catalog strain B95-8 |
| Gene | LF2 |
| UniProt | P0C725 (LF2_EBVB9), 429 aa, reviewed |
| Protein | Protein LF2 |
| Sequence source | UniProt P0C725; proteome UP000153037 |

UniProt FUNCTION: blocks IRF7-mediated innate immunity; may inhibit viral replication by modulating BRLF1 activity. SUBUNIT: host IRF7 and BRLF1. Wu et al. 2009 call LF2 a tegument protein. No PDB cross-reference. No UniProt feature cut.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | LF2 | P0C725 | B95-8 catalog | 429 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: LF2`. `homologSource` is null.

Current trio JSON `LF2.json`: `fit` is null; one EBV chain; nested literature rows d1_50 through d401_429 and pep2644 with non-empty function text; predicted high-pLDDT island 32–245.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Calderwood et al. 2007: yeast two-hybrid interaction of LF2 with Rta; LF2 inhibited Rta transactivation. DOI 10.1073/pnas.0702332104. PMID 17446270.
- Calderwood, Holthaus & Johannsen 2008: LF2 associates with Rta in infected cells; inhibition is promoter-specific; LF2 induces SUMO2/3 modification of Rta; LF2 overexpression blocks lytic activation. LF2 is deleted from B95-8. DOI 10.1128/JVI.00315-08. PMID 18562535.
- Wu et al. 2009: LF2 binds the central inhibitory association domain of IRF7 and inhibits IRF7 dimerization, suppressing IFN-alpha production. DOI 10.1128/JVI.00602-08. PMID 18987133.
- Heilmann, Calderwood & Johannsen 2010: LF2 sequesters Rta to the extranuclear cytoskeleton. The LF2-binding site is Rta amino acids 476–519. Those numbers are BRLF1 / Rta coordinates, not LF2 coordinates. The paper constructed eight 50-aa deletions (Δ1-50 to Δ351-400) and one C-terminal 29-aa deletion (Δ401-429). Only Δ401-429 retained Rta repression. Anti-LF2 serum was raised against LF2 aa 26 to 44. Catalog P0C725 26–44 is RLRPTEKPDTSFMRGVWKY. Catalog LF2 is the Raji restoration; B95-8 lacks LF2. DOI 10.1128/JVI.00573-10. PMID 20631124.
- Parker et al. 1990 sequenced the Raji DNA that spans the B95-8 deletion. DOI 10.1016/0042-6822(90)90302-8. PMID 2171209.

AlphaFold pLDDT on the local model: mean 82.9. Islands ≥ 70 include 32–245, 255–281, 286–376, and 393–417. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P0C725 returned no entry.

## Sections (EBV LF2 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–429 | Full LF2 chain | literature |
| d1_50 | 1–50 | Deletion Δ1–50 (nested) | literature |
| d51_100 | 51–100 | Deletion Δ51–100 (nested) | literature |
| d101_150 | 101–150 | Deletion Δ101–150 (nested) | literature |
| d151_200 | 151–200 | Deletion Δ151–200 (nested) | literature |
| d201_250 | 201–250 | Deletion Δ201–250 (nested) | literature |
| d251_300 | 251–300 | Deletion Δ251–300 (nested) | literature |
| d301_350 | 301–350 | Deletion Δ301–350 (nested) | literature |
| d351_400 | 351–400 | Deletion Δ351–400 (nested) | literature |
| d401_429 | 401–429 | Deletion Δ401–429 (nested) | literature |
| pep2644 | 26–44 | Antiserum peptide 26–44 (nested) | literature |
| island | 32–245 | High-pLDDT island | predicted |

### chain 1–429 — Full LF2 chain

function: Calderwood et al. 2008 and Heilmann et al. 2010 show that LF2 binds Rta and inhibits lytic replication. Wu et al. 2009 show that LF2 binds IRF7 and blocks IRF7 dimerization. Nested literature rows d1_50 through d401_429 and pep2644 are Heilmann et al. 2010 LF2 deletion windows and the antiserum peptide 26–44. Full-chain 1–429 was not re-ranked. Catalog sequence follows the Raji restoration of the B95-8 deletion. B95-8 lacks LF2.

homologNote: No catalog homolog. Rta / BRLF1 is the viral binding partner, not a homolog overlay.

### island 32–245 — High-pLDDT island

function: Local AlphaFold pLDDT is ≥ 70 across 32–245. Nested literature rows d51_100, d101_150, d151_200, d201_250, and pep2644 sit inside or overlap this island. The island itself remains a pLDDT window, not a published LF2 motif.

homologNote: No homolog window.

## Gaps

- LF2 is absent from the original B95-8 deletion; catalog sequence follows the Raji restoration.
- Heilmann et al. 2010 LF2 deletions and peptide 26–44 are nested literature rows. Rta 476–519 and 500–526 were not copied onto LF2.
- No experimental structure.

## Citations

- Parker et al. 1990. Virology 179:339–346. DOI 10.1016/0042-6822(90)90302-8. PMID 2171209.
- de Jesus et al. 2003. J Gen Virol 84:1443–1450. DOI 10.1099/vir.0.19054-0. PMID 12771413.
- Calderwood et al. 2007. Proc Natl Acad Sci USA 104:7606–7611. DOI 10.1073/pnas.0702332104. PMID 17446270.
- Calderwood et al. 2008. J Virol 82:8509–8519. DOI 10.1128/JVI.00315-08. PMID 18562535.
- Wu et al. 2009. J Virol 83:1140–1146. DOI 10.1128/JVI.00602-08. PMID 18987133.
- Heilmann et al. 2010. J Virol 84:9920–9931. DOI 10.1128/JVI.00573-10. PMID 20631124.
