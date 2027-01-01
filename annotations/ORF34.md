# KSHV ORF34 — scaffold of the late-gene transcription complex

Priority chain: KSHV GK18 ORF34, UniProt Q2HR98, 327 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF34`. UniProt family name UL95 is not a catalog overlay edge.
Annotation confidence for this pass: `literature` for the named central and C-terminal regions; exact deletion bounds were not printed in the text read here.

Numbering: Q2HR98 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF34 | Q2HR98 | GK18 | 327 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: EBV BGLF3. Catalog does not list that edge.

Current trio JSON `ORF34.json`: pipeline `fit.core` `[227, 327]` with note “No shared globular core — models are not overlaid.” That window overlaps the C-terminus. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental structure. Overlay core: none. `hasCore` stays false.

- Nishimura et al. 2017: ORF34-null KSHV loses late genes and virus production; DNA replication is spared. ORF34 binds ORF18, ORF24, ORF31, ORF23, and ORF66, and did not bind ORF30 in that pulldown. Central region binds ORF18, ORF31, ORF23, and ORF66. C-terminal region binds ORF24. C-terminal deletion mutants fail to rescue virus production.
- Davis et al. 2016: ORF34 is the scaffold; only ORF34 contacts ORF24 among the six transactivators in their split-luciferase map. ORF24 R328 is the ORF24 side of that contact.
- Brulois et al. 2015: ORF34 bridges ORF31 and ORF24.
- Didychuk et al. 2020 and Watanabe et al. 2020: ORF66 binds ORF34 through C-terminal cysteine motifs.
- Haque & Kousoulas 2019: ORF34 binds and stabilizes HIF-2α.
- UniProt Q2HR98: nuclear; expressed before viral DNA replication; hub for the late transcription complex.

## Ligands

No experimental ORF34 complex was found.

## Sections (KSHV ORF34 numbering, Q2HR98)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–327 | Full chain; central and C-terminal contacts named | literature |

### chain 1–327 — Full chain; central and C-terminal contacts named

function: Nishimura et al. 2017 assign ORF18/ORF31/ORF23/ORF66 binding to the central region and ORF24 binding to the C-terminal region. Figure 6a numbers the deletion endpoints, but those numbers were not recovered from the article text read here, so the windows are not given fake bounds. Live `fit.core` 227–327 must not be labeled the Nishimura C-terminal cut.

homologNote: No homolog window.

## Whole-protein KSHV function

ORF34 is required for KSHV late gene expression and virion production and acts as the scaffold that joins ORF24 to ORF18, ORF31, ORF23, and ORF66 (Nishimura et al. 2017; Davis et al. 2016; Brulois et al. 2015). Haque & Kousoulas 2019 add a HIF-2α interaction.

## Gaps

- Exact central and C-terminal residue bounds from Nishimura 2017 Figure 6a were not recovered.
- No experimental structure.
- Pipeline `fit.core` is `[227, 327]`. Models are not overlaid.
- This file does not rewrite `public/data/trios/ORF34.json`.

## Citations

- Brulois et al. 2015. Association of Kaposi's sarcoma-associated herpesvirus ORF31 with ORF34 and ORF24 is critical for late gene expression. J Virol 89:6148–6154. DOI 10.1128/jvi.00272-15. PMID 25810551.
- Davis et al. 2016. Interaction between ORF24 and ORF34 in the Kaposi's sarcoma-associated herpesvirus late gene transcription factor complex is essential for viral late gene expression. J Virol 90:599–604. DOI 10.1128/jvi.02157-15. PMID 26468530.
- Didychuk et al. 2020. Conserved CxnC motifs in Kaposi's sarcoma-associated herpesvirus ORF66 are required for viral late gene expression and are essential for its interaction with ORF34. J Virol 94:e01299-19. DOI 10.1128/jvi.01299-19. PMID 31578296.
- Haque & Kousoulas 2019. The Kaposi's sarcoma-associated herpesvirus ORF34 protein interacts and stabilizes HIF-2alpha via binding to the HIF-2alpha bHLH and PAS domains. J Virol 93:e00764-19. DOI 10.1128/jvi.00764-19. PMID 31189709.
- Nishimura et al. 2017. Kaposi's sarcoma-associated herpesvirus ORF34 is essential for late gene expression and virus production. Sci Rep 7:329. DOI 10.1038/s41598-017-00401-7. PMID 28336944.
- Watanabe et al. 2020. Kaposi's sarcoma-associated herpesvirus ORF66 is essential for late gene expression and virus production via interaction with ORF34. J Virol 94:e01300-19. DOI 10.1128/jvi.01300-19. PMID 31694948.
