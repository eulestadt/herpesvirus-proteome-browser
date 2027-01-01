# KSHV ORF35 — lytic reactivation factor

Priority chain: KSHV GK18 ORF35, UniProt F5HCD4, 150 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF35`.
Annotation confidence for this pass: `literature` for the stop-virus phenotype; residue cuts are absent.

Numbering: F5HCD4 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF35 | F5HCD4 | GK18 | 150 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: MHV-68 ORF35. Hikita, Yanagi & Ohno 2015 is an MHV-68 paper and is not used as KSHV residue biology.

Current trio JSON `ORF35.json`: pipeline `fit.core` `[4, 81]` with note “No shared globular core — models are not overlaid.” This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental structure and no KSHV residue map were read. Overlay core: none. `hasCore` stays false.

- Masa, Lando & Sarid 2008: transcriptional regulation of KSHV ORF35 in the overlapping ORF34–ORF38 cluster.
- Bergson et al. 2016: BAC16-ORF35-stop, designed so ORF34 and uORF2 coding is preserved, reduces lytic gene expression, viral DNA replication, and progeny virus. ORF35-Flag complementation reverses the defect. The paper states that ORF35 function is otherwise unknown.
- Nabiee et al. 2020: ORF35 recovered inside the virion envelope after trypsin treatment of intact particles.

## Ligands

No experimental ORF35 complex was found.

## Sections (KSHV ORF35 numbering, F5HCD4)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–150 | Full chain; no published KSHV residue cut | predicted |

### chain 1–150 — Full chain; no published KSHV residue cut

function: Bergson et al. 2016 show that loss of ORF35 impairs lytic reactivation. No domain or point mutant was reported in the text read here. Live `fit.core` is 4–81. Models are not overlaid.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

ORF35 is required for efficient KSHV lytic reactivation (Bergson et al. 2016). Masa, Lando & Sarid 2008 map the ORF35 transcript. Nabiee et al. 2020 detect ORF35 in virions.

## Gaps

- Thin residue-level literature.
- No experimental structure.
- Pipeline `fit.core` is `[4, 81]`. Models are not overlaid.
- This file does not rewrite `public/data/trios/ORF35.json`.

## Citations

- Bergson et al. 2016. The Kaposi's sarcoma-associated herpesvirus orf35 gene product is required for efficient lytic virus reactivation. Virology 499:91–98. DOI 10.1016/j.virol.2016.09.008.
- Masa, Lando & Sarid 2008. Transcriptional regulation of the open reading frame 35 encoded by Kaposi's sarcoma-associated herpesvirus. Virology 371:14–31. DOI 10.1016/j.virol.2007.08.023.
- Nabiee et al. 2020. An update of the virion proteome of Kaposi sarcoma-associated herpesvirus. Viruses 12:1382. DOI 10.3390/v12121382.
