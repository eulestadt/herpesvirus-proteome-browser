# HSV-1 US3 literature annotation

Priority chain: HSV-1 strain 17 US3, UniProt P04413, 481 aa.
Homolog call: **none**. EBV BGLF4 and HSV-1 UL13 are CHPK-family kinases, not catalog homologs of US3.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is HSV-1-priority. US3 is not UL13.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| HSV-1 | US3 | P04413 | 17 | 481 | single chain |
| EBV | — | — | — | — | no homolog |
| KSHV | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for US3 lists only `hsv: US3`. `homologSource` is null.
- US3 is an alphaherpesvirus kinase distinct from UL13. Catalog does not pair US3 with BGLF4 or UL13.

Current trio JSON `US3.json`: `fit` is null; nested literature row s147 147 with non-empty function text.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false. No experimental HSV-1 US3 structure. RCSB UniProt search for P04413 returned no hit.

Published experimental cuts on P04413:

- UniProt: disordered 12–63; kinase domain 191–478; ATP-binding 197–205 and Lys220; proton acceptor Asp305. Mutagenesis S147: loss of autophosphorylation; K220 and D305 abolish kinase activity.
- Purves et al. 1991: US3 mediates post-translational modification of phosphoproteins. DOI 10.1128/jvi.65.11.5757-5764.1991
- Leopardi et al. 1997: US3 required for protection from virus-induced apoptosis. DOI 10.1073/pnas.94.15.7891
- Kato et al. 2005: US3 phosphorylates UL31 and UL34. DOI 10.1128/jvi.79.14.9325-9331.2005
- Kato et al. 2008: physiological phosphorylation site Ser-147; S147A; codons 144 to 149 (RRRSRD). Used HSV-1(F). Kato stated Ser-147 is conserved among HSV-1 strains and aligned HSV-1(F) with strain 17. Catalog P04413 residue 147 is S. DOI 10.1128/jvi.00044-08
- Sagou et al. 2009: autophosphorylation regulates US3 activity. DOI 10.1128/jvi.00103-09
- Wang et al. 2013: US3 hyperphosphorylates IRF3 and inhibits IFN-β. DOI 10.1128/jvi.02355-13
- Wang et al. 2014: US3 hyperphosphorylates p65 and dampens NF-κB. DOI 10.1128/jvi.03394-13

Recommended overlay core for a later rebuild: none. The ordered island is the kinase domain 191–478. That island has no catalog homolog to fit.

## Ligands

No experimental US3 nucleotide complex.

## Sections (HSV-1 US3 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–11 | N-terminus before the disordered stretch | predicted |
| ndis | 12–63 | N-terminal disordered stretch | uniprot |
| nreg | 64–190 | N-terminal regulatory region, including S147 | literature |
| s147 | 147 | Autophosphorylation site S147 / S147A (nested) | literature |
| kinase | 191–478 | Protein kinase domain | literature |
| atp | 197–205 | ATP-binding stretch (nested) | uniprot |
| k220 | 220 | Catalytic lysine K220 (nested) | literature |
| d305 | 305 | Proton acceptor D305 (nested) | literature |
| ctail | 479–481 | C-terminal residues after the kinase domain | predicted |

### nterm 1–11 — N-terminus before the disordered stretch

function: UniProt disordered starts at 12. No published point mutant of 1–11 was read here.

homologNote: No homolog window. Confidence `predicted`.

### ndis 12–63 — N-terminal disordered stretch

function: UniProt disordered 12–63. Confidence `uniprot`.

homologNote: No homolog window.

### nreg 64–190 — N-terminal regulatory region, including S147

function: UniProt mutagenesis S147: complete loss of autophosphorylation. Sagou et al. 2009 autophosphorylation. Nested literature row s147 is Kato et al. 2008 S147 / S147A on HSV-1(F) numbering that matches strain 17 at residue 147. Kinase domain starts at 191.

homologNote: No homolog window.

### kinase 191–478 — Protein kinase domain

function: UniProt kinase 191–478. Kato et al. 2005 UL31/UL34 phosphorylation. Leopardi et al. 1997 apoptosis protection. Wang et al. 2013/2014 IRF3 and p65 phosphorylation.

homologNote: No homolog window. Do not paste UL13 catalytic residues onto US3.

### atp 197–205 — ATP-binding stretch (nested)

function: UniProt binding site 197–205. Sequence LTPGSEGCV. Nested in the kinase domain. Confidence `uniprot`.

homologNote: No homolog window.

### k220 220 — Catalytic lysine K220 (nested)

function: UniProt binding site 220; mutagenesis abolishes kinase activity. P04413 residue 220 is Lys.

homologNote: No homolog window.

### d305 305 — Proton acceptor D305 (nested)

function: UniProt active site 305; mutagenesis abolishes kinase activity. P04413 residue 305 is Asp.

homologNote: No homolog window.

### ctail 479–481 — C-terminal residues after the kinase domain

function: UniProt kinase ends at 478. Residues 479–481 are QQK. No published point mutant was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein HSV-1 function

US3 is a serine/threonine kinase required for nuclear egress phosphorylation of UL31/UL34 (Purves et al. 1991; Kato et al. 2005), protection from apoptosis (Leopardi et al. 1997), and dampening of IRF3 and NF-κB signaling (Wang et al. 2013; Wang et al. 2014).

## Gaps

- Homolog call is none.
- No experimental structure.
- Live trio JSON `US3.json` has nested literature row s147 147 with non-empty function text.
- Leader 1988 was not re-read; kinase-family citation is UniProt.

## Citations

- Kato et al. 2005. Identification of proteins phosphorylated directly by the Us3 protein kinase encoded by herpes simplex virus 1. J Virol 79:9325–9331. DOI 10.1128/jvi.79.14.9325-9331.2005. PMID 15994828.
- Leopardi, Van Sant & Roizman 1997. The herpes simplex virus 1 protein kinase US3 is required for protection from apoptosis induced by the virus. Proc Natl Acad Sci USA 94:7891–7896. DOI 10.1073/pnas.94.15.7891. PMID 9223283.
- Purves et al. 1991. The herpes simplex virus 1 protein kinase encoded by the US3 gene mediates posttranslational modification of the phosphoprotein encoded by the UL34 gene. J Virol 65:5757–5764. DOI 10.1128/jvi.65.11.5757-5764.1991. PMID 1656069.
- Kato et al. 2008. Identification of a physiological phosphorylation site of the herpes simplex virus 1-encoded protein kinase Us3 which regulates its optimal catalytic activity in vitro and influences its function in infected cells. J Virol 82:6172–6189. DOI 10.1128/jvi.00044-08. PMID 18417577.
- Sagou, Imai & Kawaguchi 2009. Regulation of the catalytic activity of herpes simplex virus 1 protein kinase Us3 by autophosphorylation and its role in pathogenesis. J Virol 83:5773–5783. DOI 10.1128/jvi.00103-09. PMID 19297494.
- Wang et al. 2013. Herpes simplex virus 1 serine/threonine kinase US3 hyperphosphorylates IRF3 and inhibits beta interferon production. J Virol 87:12814–12827. DOI 10.1128/jvi.02355-13. PMID 24049179.
- Wang et al. 2014. Herpes simplex virus 1 protein kinase US3 hyperphosphorylates p65/RelA and dampens NF-κB activation. J Virol 88:7941–7951. DOI 10.1128/jvi.03394-13. PMID 24807716.
