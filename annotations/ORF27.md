# KSHV ORF27 — virion glycoprotein VP27

Priority chain: KSHV GK18 ORF27, UniProt F5HDY6, 290 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF27`.
Annotation confidence for this pass: `literature` for virion detection; functional residue cuts are absent.

Numbering: F5HDY6 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF27 | F5HDY6 | GK18 | 290 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: EBV BDLF2 and MHV-68 ORF27 / gp48. May et al. 2005 and Gill et al. 2008 measure MHV-68 gp48, not KSHV ORF27. Catalog does not list those edges.

Current trio JSON `ORF27.json`: `fit` is null; one unannotated stretch. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No KSHV experimental domain boundary was read. Overlay core: none. `hasCore` stays false.

- Zhu et al. 2005: ORF27 detected in KSHV virions as VP27, 290 aa; listed with EBV BDLF2 as the positional counterpart.
- Nabiee et al. 2020: trypsin pretreatment of intact virions removes ORF27, supporting envelope / glycoprotein assignment.
- UniProt F5HDY6 currently has no FUNCTION comment and no transmembrane feature.

Do not transfer MHV-68 type-II topology, gp48 glycosylation, or actin-frond biology onto KSHV ORF27. Those measurements are MHV-68 (May et al. 2005; Gill et al. 2008).

## Ligands

No experimental ORF27 complex was found.

## Sections (KSHV ORF27 numbering, F5HDY6)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–290 | Full chain; no published KSHV residue cut | predicted |

### chain 1–290 — Full chain; no published KSHV residue cut

function: Zhu et al. 2005 and Nabiee et al. 2020 detect ORF27 in KSHV virions. No KSHV ORF27-null or point-mutant paper was read in this pass.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

KSHV ORF27 is a 290-aa virion protein classified as a glycoprotein by virion proteomics (Zhu et al. 2005; Nabiee et al. 2020). A KSHV-specific cell-spread or actin phenotype was not found in the primary papers read here.

## Gaps

- Thin KSHV functional literature.
- No UniProt transmembrane annotation on F5HDY6.
- No experimental structure.
- This file does not rewrite `public/data/trios/ORF27.json`.

## Citations

- Gill et al. 2008. A gamma-herpesvirus glycoprotein complex manipulates actin to promote viral spread. PLoS One 3:e1808. DOI 10.1371/journal.pone.0001808. PMID 18350146. Analog comparison only.
- May et al. 2005. The murine gammaherpesvirus 68 ORF27 gene product contributes to intercellular viral spread. J Virol 79:5059–5068. DOI 10.1128/jvi.79.8.5059-5068.2005. Analog comparison only.
- Nabiee et al. 2020. An update of the virion proteome of Kaposi sarcoma-associated herpesvirus. Viruses 12:1382. DOI 10.3390/v12121382.
- Zhu et al. 2005. Virion proteins of Kaposi's sarcoma-associated herpesvirus. J Virol 79:800–811. DOI 10.1128/jvi.79.2.800-811.2005.
