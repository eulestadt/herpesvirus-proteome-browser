# KSHV ORF58 — multi-span virion membrane protein

Priority chain: KSHV GK18 ORF58, UniProt F5HAD1, 357 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF58`. UniProt family name BMRF2 is not a catalog overlay edge.
Annotation confidence for this pass: `uniprot` for the transmembrane helices; KSHV functional literature is thin.

Numbering: F5HAD1 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF58 | F5HAD1 | GK18 | 357 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: EBV BMRF2 and MHV-68 ORF58. Gill et al. 2008 measure MHV-68 ORF58 / gp48 actin fronds and also test EBV BDLF2/BMRF2. Those are not KSHV ORF58 measurements. Catalog does not list those edges.

Current trio JSON `ORF58.json`: pipeline `fit.core` `[265, 355]` with note “No shared globular core — models are not overlaid.” That window overlaps C-terminal TM helices. UniProt seeds eleven TM helices. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental structure. Overlay core: none. `hasCore` stays false.

- UniProt F5HAD1: virion membrane and host cell membrane. Predicted helical TM segments 20–40, 44–64, 78–98, 101–121, 132–152, 157–177, 219–239, 242–262, 270–290, 300–320, 333–353.
- UniProt FUNCTION: “Participates in rearrangement of cellular actin to increase intercellular contacts and thereby promotes virus cell-to-cell spreading.” The wording matches Gill et al. 2008, which is an MHV-68 / EBV paper. That sentence is not used here as a KSHV measurement.
- Majerciak et al. 2006: ORF58 transcript and gene structure in JSC-1 cells; function unknown in that paper.
- Nabiee et al. 2020: trypsin pretreatment of intact virions removes ORF58, supporting envelope assignment.
- F5HAD1 sequence contains no RGD tripeptide. Do not paste the EBV BMRF2 RGD integrin motif onto KSHV ORF58.

## Ligands

No experimental ORF58 complex was found.

## Sections (KSHV ORF58 numbering, F5HAD1)

UniProt TM bounds are used as `uniprot` cuts. Loops between TM helices are `predicted`.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| n | 1–19 | N-terminus before TM1 | uniprot |
| tm1 | 20–40 | TM helix 1 | uniprot |
| tm2 | 44–64 | TM helix 2 | uniprot |
| tm3 | 78–98 | TM helix 3 | uniprot |
| tm4 | 101–121 | TM helix 4 | uniprot |
| tm5 | 132–152 | TM helix 5 | uniprot |
| tm6 | 157–177 | TM helix 6 | uniprot |
| loop | 178–218 | Long loop between TM6 and TM7 | predicted |
| tm7 | 219–239 | TM helix 7 | uniprot |
| tm8 | 242–262 | TM helix 8 | uniprot |
| tm9 | 270–290 | TM helix 9 | uniprot |
| tm10 | 300–320 | TM helix 10 | uniprot |
| tm11 | 333–353 | TM helix 11 | uniprot |
| c | 354–357 | C-terminal residues | predicted |
| nab65 | 65–74 | Nabiee virion peptide 65–74 | literature |
| nab101 | 101–120 | Nabiee virion peptide 101–120 | literature |
| nab116 | 116–130 | Nabiee virion peptide 116–130 | literature |
| nab172 | 172–178 | Nabiee virion peptide 172–178 | literature |
| nab215 | 215–222 | Nabiee virion peptide 215–222 | literature |
| nab350 | 350–357 | Nabiee virion peptide 350–357 | literature |

Short connectors between TM helices are omitted from this table and remain part of the membrane span.

### Representative function copy

function for tm helices: UniProt predicted helical transmembrane segments. No published KSHV point mutant of any TM helix was read here.

function for loop 178–218: longest UniProt inter-TM stretch. No published KSHV extracellular-loop binding assay was read here. EBV BMRF2 RGD biology is analog only and is not transferred.

homologNote: No homolog window.

### Nested Nabiee et al. 2020 peptides

Nabiee et al. 2020 used iSLK / BAC16 virions. Each printed sequence matches catalog F5HAD1. These windows are virion-detection prints, not functional domain mutants. DOI 10.3390/v12121382.

- nab65 65–74 `CPAAQKQLDR`
- nab101 101–120 `VPFIPGLCVLNCLLLLPYPL`
- nab116 116–130 `LPYPLATATAVYQAP`
- nab172 172–178 `GGLLAFR`
- nab215 215–222 `CRREVVVF`
- nab350 350–357 `SVINKVVG`

Mismatched printed ranges 30–42, 32–38, and 54–66 were not landed. Table S3 ORF72 peptides `IESGLYDR` and `TEAVLATDV` are not ORF58 sequences.

## Whole-protein KSHV function

KSHV ORF58 is a 357-aa multi-span membrane protein detected on virions (Nabiee et al. 2020). Majerciak et al. 2006 describe its transcript. A KSHV ORF58-null actin or spread phenotype was not found in the primary papers read here.

## Gaps

- Thin KSHV functional literature.
- UniProt function text tracks MHV-68 / EBV work and is not treated as a KSHV assay.
- TM bounds are UniProt predictions.
- No experimental structure.
- Pipeline `fit.core` is `[265, 355]`. Models are not overlaid.
- This file does not rewrite `public/data/trios/ORF58.json`.

## Citations

- Gill et al. 2008. A gamma-herpesvirus glycoprotein complex manipulates actin to promote viral spread. PLoS One 3:e1808. DOI 10.1371/journal.pone.0001808. PMID 18350146. Analog comparison only.
- Majerciak et al. 2006. Gene structure and expression of Kaposi's sarcoma-associated herpesvirus ORF56, ORF57, ORF58, and ORF59. J Virol 80:11968–11981. DOI 10.1128/jvi.01394-06.
- Nabiee et al. 2020. An update of the virion proteome of Kaposi sarcoma-associated herpesvirus. Viruses 12:1382. DOI 10.3390/v12121382.
