# HSV-1 US7 literature annotation

Priority chain: HSV-1 strain 17 US7 / gI, UniProt P06487, 390 aa (sequence version 1).
Homolog call: **none**. Catalog lists only `hsv: US7`. gI functions with gE / US8.
Overlay PDBs were not edited.

## Homolog call

**none.** Partner protein gE is US8, not a homolog overlay.

No experimental structure mapped to P06487. RCSB search for P06487 returned no entry. PDB 2GJ7 is the gE–gI/Fc complex paper structure, but the deposited ATOM records contain Fc chains A/B and gE chains E/F only. gI coordinates are not present in the downloaded 2GJ7 PDB. UniProt P06487 lists no PDB xref.

## Domain / core cut

UniProt P06487:

- Signal 1–20; chain 21–390; virion surface 21–276; TM 277–297; intravirion 298–390
- Disordered 200–261 and 334–390
- Predicted N-sites 156, 175, 257

Published observations:

- Johnson et al. 1988: Fc receptor activity depends on the gE–gI complex. DOI 10.1128/jvi.62.4.1347-1354.1988. PMID 2831396.
- Johnson et al. 2001: gE/gI sorts virions to epithelial junctions. DOI 10.1128/jvi.75.2.821-833.2001. PMID 11134295.
- Sprague, Martin & Bjorkman 2004: gE–gI binds Fc with nanomolar KD; release at acidic pH. DOI 10.1074/jbc.m313281200. PMID 14734541.
- Rizvi & Raghavan 2001: NgE, not CgE, forms a stable complex with soluble gI. DOI 10.1128/jvi.75.23.11897-11901.2001. PMID 11689673.
- Farnsworth & Johnson 2006: gE/gI must reach the TGN and then cell junctions. DOI 10.1128/jvi.80.7.3167-3179.2006. PMID 16537585.
- Sprague et al. 2006: 2GJ7 Fc complex; deposited coordinates lack gI chains. DOI 10.1371/journal.pbio.0040148. PMID 16646632.
- Loret et al. 2008. DOI 10.1128/jvi.00904-08.

No published gI point mutant that maps an Fc-contact residue was found in this pass. No published gI structure with coordinates was found.

## Ligands

None on a P06487 structure. Fc is a ligand of the gE–gI complex; 2GJ7 ATOM records do not include gI.

## Sections (HSV-1 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| signal | 1–20 | Signal peptide | uniprot |
| ecto | 21–276 | Virion-surface ectodomain | uniprot |
| disorder | 200–261 | Disordered ectodomain stretch | uniprot |
| stalk221 | 221–227 | Stalk repeat 221–227 deleted in the soluble gI construct | literature |
| tm | 277–297 | Transmembrane helix | uniprot |
| ctail | 298–390 | Cytoplasmic tail | uniprot |
| cdis | 334–390 | Disordered cytoplasmic stretch | uniprot |

### all sections

function: UniProt topology. Whole-protein papers establish gI as the gE partner for Fc binding and cell-junction sorting. Nested stalk221 records the Sprague et al. 2004 deletion of residues 221–227. Basu et al. 1997 named gI windows 43–192 and 128–145 in the abstract. The publisher full text was not retrieved. UniProt P06487 does not cite Basu et al. 1997. Catalog P06487 43–50 is PDGVVEED and 128–145 is QQPLLRVQRATRDYAGVY, but those strings do not confirm the Basu construct strain. The windows were not landed.

### stalk221 221–227 — Stalk repeat deleted in the soluble gI construct

function: Sprague et al. 2004 deleted gI residues 221–227, the last copy of a seven-amino-acid XXXPSTT repeat in the putative stalk. The deletion did not affect Fc binding of the gE–gI heterodimer and increased insect-cell expression. The paper describes HSV-1 gI as 390 amino acids, matching catalog P06487. Catalog 221–227 is IPAPSTT. The soluble construct used residues 21–246 of gI.

homologNote: none.

## Whole-protein HSV-1 function

gI heterodimerizes with gE. The complex is an IgG Fc receptor and a cell-junction sorting device (Johnson 1988, 2001; Sprague 2004).

## Gaps

- Basu et al. 1997 Fc-mapping windows 43–192 and 128–145 were not landed. The abstract names those windows. The full text and strain numbering were not confirmed on P06487.
- 2GJ7 paper describes gE–gI/Fc, but deposited coordinates omit gI.
- No P06487 structure.

## Citations

- Farnsworth & Johnson 2006. DOI 10.1128/jvi.80.7.3167-3179.2006. PMID 16537585.
- Johnson et al. 1988. DOI 10.1128/jvi.62.4.1347-1354.1988. PMID 2831396.
- Johnson et al. 2001. DOI 10.1128/jvi.75.2.821-833.2001. PMID 11134295.
- Rizvi & Raghavan 2001. DOI 10.1128/jvi.75.23.11897-11901.2001. PMID 11689673.
- Basu et al. 1997. DOI 10.4049/jimmunol.158.1.209. PMID 8977192.
- Sprague, Martin & Bjorkman 2004. DOI 10.1074/jbc.m313281200. PMID 14734541.
- Sprague et al. 2006. DOI 10.1371/journal.pbio.0040148. PMID 16646632. PDB 2GJ7.
