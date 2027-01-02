# HSV-1 US1 — transcriptional regulator ICP22

Literature pass for the herpesvirus proteome browser. HSV-1 papers and HSV-1 numbering only. Catalog homologs: none.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1, strain 17 |
| Gene | US1 |
| UniProt | P04485 (ICP22_HHV11), 420 aa, reviewed |
| Protein | Transcriptional regulator ICP22 / IE68 |
| Sequence source | UniProt P04485 |

UniProt FUNCTION: interacts with elongation regulators to inhibit host transcription and promote viral gene expression; UL13-independent loss of Pol II Ser-2 phosphorylation; UL13-dependent intermediate Pol II form. UniProt: ICP22 and US1.5 are transcribed from two promoters on US1. US1.5 is not a separate catalog gene.

## Homolog call

**none.** Catalog lists only `hsv: US1`.

## Published domain / core cut

There is **no** experimental structure of ICP22 on RCSB.

Published HSV-1 cuts:

- Fraser & Rice 2007: ICP22 triggers loss of Ser-2-phosphorylated RNA polymerase II. DOI 10.1128/jvi.00184-07
- Zaborowska et al. 2014: ICP22 binds CDK9; UniProt maps the CDK9 / Ser-2 inhibition region to 193–296. DOI 10.1371/journal.pone.0107654
- Isa et al. 2021: L191, Y230 and C225 crosslink to both subunits of the FACT complex. Peptide 224-DCYLMGYCR-232 includes Y230. Catalog P04485 matches those residues and that peptide. Body text also writes C255; catalog residue 255 is L, so C255 was refused. PMC transcription H225/L230 was not used. DOI 10.3390/vaccines9101054
- O'Toole et al. 2003: mutation of the tyrosine-kinase consensus site; UniProt phosphotyrosine 193. DOI 10.1006/viro.2002.1746
- Purves & Roizman 1992 / Purves et al. 1993: UL13 is required for ICP22 processing. DOI 10.1073/pnas.89.16.7310; 10.1073/pnas.90.14.6701
- UniProt disordered 1–172, 315–341, 373–393.

**Recommended overlay core:** none. Current trio JSON has `fit` null.

## Ligands

None.

## Sections (HSV-1 US1 numbering)

| id | HSV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–172 | N-terminal disordered half | uniprot |
| l191 | 191 | FACT crosslink L191 | literature |
| y193 | 193 | Phosphotyrosine Y193 | literature |
| cdk9 | 193–296 | CDK9 interaction / Pol II Ser-2 inhibition window | literature |
| pep224232 | 224–232 | Crosslink peptide 224–232 DCYLMGYCR | literature |
| c225 | 225 | FACT crosslink C225 | literature |
| y230 | 230 | FACT crosslink Y230 | literature |
| cdis | 315–393 | C-terminal disordered stretches | uniprot |
| ctail | 394–420 | C-terminal tail | predicted |

### cdk9 193–296 — CDK9 interaction window

function: Zaborowska et al. 2014: ICP22 directly interacts with CDK9 and inhibits Pol II CTD phosphorylation. UniProt region 193–296. Fraser & Rice 2007: ICP22 is required for loss of Ser-2-phosphorylated Pol II. Fox et al. 2017: ICP22 promotes transcription elongation of viral transcripts. Birkenheuer et al. 2022: ICP22 decreases RNA polymerase processivity. Nested literature rows c225, y230, and pep224232 are Isa et al. 2021 FACT crosslink residues and peptide 224–232.

homologNote: No catalog homolog.

### y193 193 — Phosphotyrosine Y193

function: O'Toole et al. 2003: mutation of the tyrosine-kinase consensus site alters ICP22 modification. UniProt phosphotyrosine 193; mutagenesis 193 alters post-translational modifications. Sequence residue 193 is Tyr.

homologNote: No catalog homolog.

### Whole-protein HSV-1 function

ICP22 is an IE regulator of Pol II elongation (Fraser 2007; Zaborowska 2014; Fox 2017; Isa 2021; Birkenheuer 2022). It is required for VICE-domain formation (Bastian et al. 2010) and contributes to nuclear egress (Maruzuru et al. 2014). UL13-dependent processing was established by Purves 1992/1993. Poon & Roizman 2005: ICP22 regulates a shorter US3 mRNA and truncated US3 kinase.

## Gaps

- No ICP22 structure.
- Isa et al. 2021 L191, C225, Y230, and peptide 224–232 are nested literature rows. C255 was refused: catalog residue 255 is L.
- US1.5 is not a catalog chain.
- Catalog has no homolog.

## Citations

- Bastian et al. 2010. J Virol 84:2384–2394. DOI 10.1128/jvi.01686-09
- Birkenheuer, Dunn, Dufour & Baines 2022. J Virol 96:e02191-21. DOI 10.1128/jvi.02191-21
- Fox, Dembowski & DeLuca 2017. mBio 8:e00745-17. DOI 10.1128/mbio.00745-17
- Fraser & Rice 2007. J Virol 81:5091–5101. DOI 10.1128/jvi.00184-07
- Isa et al. 2021. Vaccines 9:1054. DOI 10.3390/vaccines9101054
- Maruzuru et al. 2014. J Virol 88:7445–7454. DOI 10.1128/jvi.01057-14
- O'Toole et al. 2003. Virology 305:153–167. DOI 10.1006/viro.2002.1746
- Poon & Roizman 2005. J Virol 79:8470–8479. DOI 10.1128/jvi.79.13.8470-8479.2005
- Purves & Roizman 1992. Proc Natl Acad Sci USA 89:7310–7314. DOI 10.1073/pnas.89.16.7310
- Purves, Ogle & Roizman 1993. Proc Natl Acad Sci USA 90:6701–6705. DOI 10.1073/pnas.90.14.6701
- Zaborowska et al. 2014. PLoS One 9:e107654. DOI 10.1371/journal.pone.0107654
