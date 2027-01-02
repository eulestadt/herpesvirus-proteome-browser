# KSHV ORF27 — virion glycoprotein VP27

Priority chain: KSHV GK18 ORF27, UniProt F5HDY6, 290 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF27`.
Annotation confidence for this pass: `literature` for virion detection and for the nested Zhu et al. 2005 and Nabiee et al. 2020 virion peptides; the full-chain row remains `predicted`.

Numbering: F5HDY6 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF27 | F5HDY6 | GK18 | 290 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: EBV BDLF2 and MHV-68 ORF27 / gp48. May et al. 2005 and Gill et al. 2008 measure MHV-68 gp48, not KSHV ORF27. Catalog does not list those edges.

Current trio JSON `ORF27.json`: `fit` is null; parent `chain` 1–290 remains `predicted`; nine nested Zhu et al. 2005 and Nabiee et al. 2020 literature peptide rows are already on the live table. Overlay PDBs were not edited.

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
| chain | 1–290 | Full chain; nested virion peptides | predicted |
| nab1 | 1–26 | Nabiee virion peptide 1–26 | literature |
| nab35 | 35–60 | Nabiee virion peptide 35–60 | literature |
| nab44 | 44–60 | Nabiee virion peptide 44–60 | literature |
| nab104 | 104–110 | Nabiee virion peptide 104–110 | literature |
| nab169 | 169–189 | Nabiee virion peptide 169–189 | literature |
| nab179 | 179–191 | Nabiee virion peptide 179–191 | literature |
| zhu48 | 48–60 | Zhu virion peptide 48–60 | literature |
| zhu65 | 65–76 | Zhu virion peptide 65–76 | literature |
| zhu238 | 238–247 | Zhu virion peptide 238–247 | literature |

### chain 1–290 — Full chain; nested virion peptides

function: Zhu et al. 2005 and Nabiee et al. 2020 detect ORF27 in KSHV virions and print catalog-matching peptides nested below. Those windows are virion-detection prints, not functional domain mutants. No KSHV ORF27-null or point-mutant paper was read in this pass.

homologNote: No homolog window. Confidence `predicted`.

### Nested virion peptides

Each printed sequence matches catalog F5HDY6. These windows are virion-detection prints, not functional domain mutants.

Nabiee et al. 2020, iSLK / BAC16, DOI 10.3390/v12121382:

- nab1 1–26 `MASSDILSVARTDDGSVCEVSLRGGR`
- nab35 35–60 `DTEPWVVETDAIKDAFLSDGIVDMAR`
- nab44 44–60 `DAIKDAFLSDGIVDMAR`
- nab104 104–110 `TPSSIEF`
- nab169 169–189 `SMALRRAFAVMVNTSCAGVTL`
- nab179 179–191 `MVNTSCAGVTLCR`

Zhu et al. 2005, BCBL-1, DOI 10.1128/jvi.79.2.800-811.2005:

- zhu48 48–60 `DAFLSDGIVDMAR`
- zhu65 65–76 `GALPSNSHNGLR`
- zhu238 238–247 `DYGLFISQPR`

Zhu et al. 2005 peptide 29–47 `TTVYLPDTEPWVVETDATK` does not match catalog 29–47 `TTVYLPDTEPWVVETDAIK` and was not landed.

## Whole-protein KSHV function

KSHV ORF27 is a 290-aa virion protein classified as a glycoprotein by virion proteomics (Zhu et al. 2005; Nabiee et al. 2020). A KSHV-specific cell-spread or actin phenotype was not found in the primary papers read here.

## Gaps

- Thin KSHV functional literature.
- No UniProt transmembrane annotation on F5HDY6.
- No experimental structure.
- Live `ORF27.json` already carries the nested virion peptide rows listed above. `fit` is null.

## Citations

- Gill et al. 2008. A gamma-herpesvirus glycoprotein complex manipulates actin to promote viral spread. PLoS One 3:e1808. DOI 10.1371/journal.pone.0001808. PMID 18350146. Analog comparison only.
- May et al. 2005. The murine gammaherpesvirus 68 ORF27 gene product contributes to intercellular viral spread. J Virol 79:5059–5068. DOI 10.1128/jvi.79.8.5059-5068.2005. Analog comparison only.
- Nabiee et al. 2020. An update of the virion proteome of Kaposi sarcoma-associated herpesvirus. Viruses 12:1382. DOI 10.3390/v12121382.
- Zhu et al. 2005. Virion proteins of Kaposi's sarcoma-associated herpesvirus. J Virol 79:800–811. DOI 10.1128/jvi.79.2.800-811.2005.
