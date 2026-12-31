# KSHV ORF30 — late-gene transactivator, ORF18 partner

Priority chain: KSHV GK18 ORF30, UniProt F5HES7, 77 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF30`.
Annotation confidence for this pass: `literature` for the genetic requirement; residue cuts are absent.

Numbering: F5HES7 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF30 | F5HES7 | GK18 | 77 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: EBV BDLF3.5. Catalog does not list that edge.

Current trio JSON `ORF30.json`: `fit` is null. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental structure and no published residue map of ORF30 were read. Overlay core: none. `hasCore` stays false.

- Gong et al. 2014: ORF30 and ORF18 are essential for late gene expression; the proteins interact.
- Castañeda & Glaunsinger 2019: the ORF18–ORF30 interaction is required for late genes. ORF30-contact residues were mapped on ORF18, not on ORF30.
- Davis et al. 2016: ORF30 is one of the six KSHV late-gene transactivators; omitting ORF30 prevents K8.1 reporter activation.
- Didychuk et al. 2020: stable ORF24 occupancy of the K8.1 promoter requires ORF30 as well as ORF66.
- Bai et al. 2012: transcript cluster at the ORF30–ORF33 locus.
- Nishimura et al. 2017: ORF34 did not co-precipitate ORF30 in that pulldown.

## Ligands

No experimental ORF30 complex was found.

## Sections (KSHV ORF30 numbering, F5HES7)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–77 | Full 77-aa chain | literature |

### chain 1–77 — Full 77-aa chain

function: Gong et al. 2014 and Castañeda & Glaunsinger 2019: ORF30 is required for late gene expression and binds ORF18. No ORF30 point mutant was read here. F5HES7 sequence is `MGEPVDPGHVVNEKDFEECEQFFSQPLREQVVAGVRALDGLGLADSLCHKTERLCLLMDLVGTECFARVCRLDTGAK`.

homologNote: No homolog window.

## Whole-protein KSHV function

ORF30 is a 77-aa KSHV late-gene factor that works with ORF18 (Gong et al. 2014; Castañeda & Glaunsinger 2019) and is required for K8.1 promoter activation by the six-protein complex (Davis et al. 2016).

## Gaps

- No ORF30 residue map.
- No experimental structure.
- This file does not rewrite `public/data/trios/ORF30.json`.

## Citations

- Bai et al. 2012. A cluster of transcripts encoded by KSHV ORF30-33 gene locus. Virus Genes 44:225–236. DOI 10.1007/s11262-011-0698-1. PMID 22180077.
- Castañeda & Glaunsinger 2019. The interaction between ORF18 and ORF30 is required for late gene expression in Kaposi's sarcoma-associated herpesvirus. J Virol 93:e01488-18. DOI 10.1128/jvi.01488-18. PMID 30305361.
- Davis et al. 2016. Interaction between ORF24 and ORF34 in the Kaposi's sarcoma-associated herpesvirus late gene transcription factor complex is essential for viral late gene expression. J Virol 90:599–604. DOI 10.1128/jvi.02157-15. PMID 26468530.
- Didychuk et al. 2020. Conserved CxnC motifs in Kaposi's sarcoma-associated herpesvirus ORF66 are required for viral late gene expression and are essential for its interaction with ORF34. J Virol 94:e01299-19. DOI 10.1128/jvi.01299-19. PMID 31578296.
- Gong et al. 2014. Kaposi's sarcoma-associated herpesvirus ORF18 and ORF30 are essential for late gene expression during lytic replication. J Virol 88:11369–11382. DOI 10.1128/jvi.00793-14. PMID 25056896.
- Nishimura et al. 2017. Kaposi's sarcoma-associated herpesvirus ORF34 is essential for late gene expression and virus production. Sci Rep 7:329. DOI 10.1038/s41598-017-00401-7. PMID 28336944.
