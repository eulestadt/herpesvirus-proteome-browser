# KSHV ORF31 — late-gene transactivator in the ORF24–ORF34 complex

Priority chain: KSHV GK18 ORF31, UniProt Q2HRA1, 194 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF31`. UniProt family name UL92 is not a catalog overlay edge.
Annotation confidence for this pass: `literature` for the Brulois domain names; numeric CR/BD bounds were not printed in the text read here.

Numbering: Q2HRA1 / GK18. Brulois et al. 2015 clone full-length ORF31 from the initiator methionine.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF31 | Q2HRA1 | GK18 | 194 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: EBV BDLF4 and MHV-68 ORF31. Jia et al. 2004 show MHV-68 ORF31 is required for viral replication. That is MHV-68 biology. Catalog does not list those edges.

Current trio JSON `ORF31.json`: `fit` is null. UniProt seeds Signal 1–25. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental structure. Overlay core: none. `hasCore` stays false.

- Brulois et al. 2015: ORF31 stop virus fails late genes and infectious virus; DNA replication is spared. ORF34 bridges ORF31 and ORF24. ORF31 has an N-terminal cysteine-rich region (CR), a middle domain, and a C-terminal basic domain (BD). CR and BD are each sufficient for ORF34 association; deleting either weakens binding. The ORF24–ORF31–ORF34 complex binds the K8.1 late promoter and not ORF56 or K2 early promoters.
- Nishimura et al. 2017: ORF31 binds the central region of ORF34.
- UniProt Q2HRA1: Signal 1–25. Brulois et al. 2015 treat the full-length protein, including the Cys-rich N-terminus, as a nuclear/cytoplasmic late-gene factor. The UniProt signal peptide is not used here as a literature cut.

## Ligands

No experimental ORF31 complex was found.

## Sections (KSHV ORF31 numbering, Q2HRA1)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–194 | Full chain; CR / Mid / BD named without printed bounds | literature |

### chain 1–194 — Full chain; CR / Mid / BD named without printed bounds

function: Brulois et al. 2015 name the cysteine-rich N-terminus and basic C-terminus as ORF34-contact regions. The fetched paper text does not print the residue bounds of CR, Mid, or BD, so those windows are not numbered here. Q2HRA1 starts `MKSVASPLCQFHGVFCLYQCRQCLA` and ends `...KKYDCIAKRVRTKWMRMLSTKDT`.

homologNote: No homolog window.

## Whole-protein KSHV function

ORF31 is required for KSHV late gene expression and binds ORF34, which bridges ORF31 to ORF24 (Brulois et al. 2015). UniProt also cites Jia et al. 2004 for a possible replication role; that paper is MHV-68 ORF31.

## Gaps

- CR / Mid / BD residue bounds were not recovered from the Brulois 2015 text.
- UniProt Signal 1–25 is not supported by the Brulois full-length clone.
- No experimental structure.
- This file does not rewrite `public/data/trios/ORF31.json`.

## Citations

- Brulois et al. 2015. Association of Kaposi's sarcoma-associated herpesvirus ORF31 with ORF34 and ORF24 is critical for late gene expression. J Virol 89:6148–6154. DOI 10.1128/jvi.00272-15. PMID 25810551.
- Jia et al. 2004. Murine gammaherpesvirus 68 open reading frame 31 is required for viral replication. J Virol 78:6610–6620. DOI 10.1128/jvi.78.12.6610-6620.2004. PMID 15163752. Analog comparison only.
- Nishimura et al. 2017. Kaposi's sarcoma-associated herpesvirus ORF34 is essential for late gene expression and virus production. Sci Rep 7:329. DOI 10.1038/s41598-017-00401-7. PMID 28336944.
