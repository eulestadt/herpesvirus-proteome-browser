# KSHV ORF75 — tegument FGARAT-family protein

Priority chain: KSHV GK18 ORF75, UniProt Q9QR70, 1296 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF75`. ViralZone and several papers call ORF75 the BNRF1 homolog; the catalog does not list that edge. This file writes ORF75 as a KSHV protein. ORF75 is not overlaid on BNRF1, and no homolog edge is added.
Annotation confidence for this pass: `literature` for the Full 2014 and He 2015 claims; residue cuts remain `predicted`.

Numbering: Q9QR70 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF75 | Q9QR70 | GK18 | 1296 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: EBV BNRF1. Full et al. 2014 and Tsai, Messick & Lieberman 2015 discuss viral FGARAT-family proteins across gammaherpesviruses. BNRF1 binds Daxx and does not degrade PML components in the assays reviewed by Tsai et al. 2015. Those are EBV measurements. They are not superimposed here.

Current trio JSON `ORF75.json`: pipeline `fit.core` `[792, 1128]` with note “No shared globular core — models are not overlaid.” This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental KSHV ORF75 structure was found. Overlay core: none. `hasCore` stays false.

- Full et al. 2014: ORF75 is a tegument protein. An ORF75 stop virus fails lytic replication and immediate-early gene expression. Incoming ORF75 depletes ATRX and disperses Daxx. Isolated ORF75 expression relocalizes PML and disperses Sp100. PML and Sp100 knockdown increase KSHV infection of fibroblasts. ATRX knockdown did not restrict infection in that study. ND10 antagonism is independent of vIRF3.
- He et al. 2015: KSHV ORF75 expression induces RIG-I deamidation and NF-κB activation; EBV BNRF1 did not deamidate RIG-I in that assay. The paper’s detailed deamidation-site map is on RIG-I, not on ORF75.
- Nair et al. 2025: ORF75 is highly expressed in KS lesions; a GC-rich promoter element drives that expression.
- UniProt Q9QR70: virion tegument. No FUNCTION comment.

Recommended overlay core: none. Live `fit.core` 792–1128 is not a paper cut and is not a BNRF1 fit window.

## Ligands

No experimental ORF75 complex was found on RCSB for Q9QR70.

## Sections (KSHV ORF75 numbering, Q9QR70)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–1296 | Full chain; no published KSHV residue cut | predicted |

### chain 1–1296 — Full chain; no published KSHV residue cut

function: Full et al. 2014 use a stop codon at the start of ORF75 and tagged full-length viruses. No ORF75 domain deletion or point mutant was read here. Live `fit.core` is 792–1128. Models are not overlaid.

homologNote: No homolog window. BNRF1 is not superimposed. Confidence `predicted`.

## Whole-protein KSHV function

ORF75 is a KSHV tegument protein required for lytic replication and immediate-early expression after de novo infection (Full et al. 2014). It depletes ATRX and disperses ND10 components (Full et al. 2014) and can drive RIG-I deamidation / NF-κB activation (He et al. 2015). UniProt records tegument localization.

## Gaps

- No KSHV ORF75 residue map or experimental structure.
- BNRF1 homology language in ViralZone and reviews is recorded and not used as an overlay edge.
- Pipeline `fit.core` is `[792, 1128]`. Models are not overlaid.
- This file does not rewrite `public/data/trios/ORF75.json`.
- Catalog edges are unchanged.

## Citations

- Full et al. 2014. Kaposi's sarcoma associated herpesvirus tegument protein ORF75 is essential for viral lytic replication and plays a critical role in the antagonization of ND10-instituted intrinsic immunity. PLoS Pathog 10:e1003863. DOI 10.1371/journal.ppat.1003863. PMID 24453968.
- He et al. 2015. Viral pseudo-enzymes activate RIG-I via deamidation to evade cytokine production. Mol Cell 58:134–146. DOI 10.1016/j.molcel.2015.01.036. PMID 25752576.
- Nair et al. 2025. The elevated expression of ORF75, a KSHV lytic gene, in Kaposi sarcoma lesions is driven by a GC-rich DNA cis element in its promoter region. PLoS Pathog 21:e1012984. DOI 10.1371/journal.ppat.1012984.
- Tsai, Messick & Lieberman 2015. Disruption of host antiviral resistances by gammaherpesvirus tegument proteins with homology to the FGARAT purine biosynthesis enzyme. Curr Opin Virol 14:30–40. DOI 10.1016/j.coviro.2015.07.008. PMID 26256000. Review; analog comparison only.
