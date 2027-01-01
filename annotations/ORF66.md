# KSHV ORF66 — late-gene transactivator with C-terminal CxnC motifs

Priority chain: KSHV GK18 ORF66, UniProt F5HG20, 429 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF66`. UniProt family name UL49 is not a catalog overlay edge. HSV-1 UL49 / VP22 biology is not transferred.
Annotation confidence for this pass: `literature` where a paper names the cut.

Numbering: F5HG20 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF66 | F5HG20 | GK18 | 429 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: EBV BFRF2 and HSV-1 UL49. Catalog does not list those edges. HSV-1 VP22 tegument biology is not KSHV ORF66 function.

Current trio JSON `ORF66.json`: pipeline `fit.core` `[251, 322]` with note “No shared globular core — models are not overlaid.” This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental structure. Overlay core: none. `hasCore` stays false.

- Didychuk et al. 2020: ORF66-null virus fails late genes and infectious virions. ORF66 constructs aa 1–200 and 200–429. ORF34 binding maps exclusively to the C-terminal domain. Four conserved CxnC motifs. Eight of nine conserved cysteines are required for late-gene reporter activity: C295, C298, C341, C344, C393, C399, C424, C427. C301A does not block late transcription. C295A and C341A reduce ORF34 binding; C393A and C424A abolish it. F5HG20 residues match those numbers.
- Watanabe et al. 2020: ORF66 is essential for late genes and virus production via ORF34. C295A, C298A, C341A, C344A, C424A, C427A fail to bind ORF34. L412 and L413 also contribute. TPEN reduces ORF66–ORF34 binding, which the paper treats as a zinc requirement. F5HG20 412–413 is LL.
- Nishimura et al. 2017: ORF66 binds the central region of ORF34.
- UniProt F5HG20: early lytic expression; deletion attenuates late genes and virus production; DNA replication unaffected.

## Ligands

No experimental ORF66 complex was found. Zinc is implicated by TPEN (Watanabe et al. 2020); no zinc-bound structure is available.

## Sections (KSHV ORF66 numbering, F5HG20)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ntd | 1–199 | N-terminal domain | literature |
| ctd | 200–429 | C-terminal ORF34-binding domain | literature |
| m1 | 295–301 | CxnC motif I C295 C298 C301 | literature |
| m2 | 341–344 | CxnC motif II C341 C344 | literature |
| m3 | 393–399 | CxnC motif III C393 C399 | literature |
| ll | 412–413 | Leucine pair L412 L413 | literature |
| m4 | 424–427 | CxnC motif IV C424 C427 | literature |

### ntd 1–199 — N-terminal domain

function: Didychuk et al. 2020 split ORF66 at residue 200. The N-terminal construct retains partial ORF18 and ORF31 binding and does not carry the ORF34 contact.

homologNote: No homolog window.

### ctd 200–429 — C-terminal ORF34-binding domain

function: Didychuk et al. 2020: ORF34 interaction maps exclusively to the C-terminal domain. The four CxnC motifs sit in this half.

homologNote: No homolog window.

### m1 295–301 — CxnC motif I C295 C298 C301

function: Didychuk et al. 2020: C295A and C298A block late-gene reporter activity; C301A does not. Watanabe et al. 2020: C295A and C298A lose ORF34 binding. F5HG20 295–301 is CMECGHC.

homologNote: No homolog window.

### m2 341–344 — CxnC motif II C341 C344

function: Didychuk et al. 2020: C341A and C344A block late genes; C341A reduces ORF34 binding. Watanabe et al. 2020: C341A and C344A lose ORF34 binding. F5HG20 341–344 is CSYC.

homologNote: No homolog window.

### m3 393–399 — CxnC motif III C393 C399

function: Didychuk et al. 2020: C393A and C399A block late genes; C393A abolishes ORF34 binding. F5HG20 residue 393 is Cys and 399 is Cys.

homologNote: No homolog window.

### ll 412–413 — Leucine pair L412 L413

function: Watanabe et al. 2020: L412 and L413 are important for ORF34 association. F5HG20 412–413 is LL.

homologNote: No homolog window.

### m4 424–427 — CxnC motif IV C424 C427

function: Didychuk et al. 2020: C424A and C427A block late genes; C424A abolishes ORF34 binding. Watanabe et al. 2020: C424A and C427A lose ORF34 binding. F5HG20 424–427 is CGKC.

homologNote: No homolog window.

## Whole-protein KSHV function

ORF66 is required for KSHV late gene expression and virion production and joins the late-gene complex mainly through ORF34 (Didychuk et al. 2020; Watanabe et al. 2020; Nishimura et al. 2017). Promoter occupancy by ORF24 is stabilized by the assembled complex, including ORF66 (Didychuk et al. 2020).

## Gaps

- No experimental structure.
- Pipeline `fit.core` is `[251, 322]`. Models are not overlaid.
- UniProt GO lists viral tegument; the late-gene papers localize ORF66 to nucleus and cytoplasm.
- This file does not rewrite `public/data/trios/ORF66.json`.

## Citations

- Didychuk et al. 2020. Conserved CxnC motifs in Kaposi's sarcoma-associated herpesvirus ORF66 are required for viral late gene expression and are essential for its interaction with ORF34. J Virol 94:e01299-19. DOI 10.1128/jvi.01299-19. PMID 31578296.
- Nishimura et al. 2017. Kaposi's sarcoma-associated herpesvirus ORF34 is essential for late gene expression and virus production. Sci Rep 7:329. DOI 10.1038/s41598-017-00401-7. PMID 28336944.
- Watanabe et al. 2020. Kaposi's sarcoma-associated herpesvirus ORF66 is essential for late gene expression and virus production via interaction with ORF34. J Virol 94:e01300-19. DOI 10.1128/jvi.01300-19. PMID 31694948.
