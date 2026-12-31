# EBV EBNA4 — nuclear antigen 3B

Literature pass for the herpesvirus proteome browser. EBV papers only. Catalog gene EBNA4 is EBNA-3B. It is distinct from EBNA3 (EBNA-3A) and EBNA6 (EBNA-3C).

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Catalog id | EBNA4 |
| Common name | EBNA-3B / EBNA3B |
| UniProt | P03203, 938 aa, reviewed |
| Sequence source | UniProt P03203 |

UniProt FUNCTION: may regulate viral and cellular genes by interacting with RBPJ. UniProt SUBUNIT: N-terminus interacts with RBPJ.

## Homolog call

**none.** Catalog lists only `ebv: EBNA4`.

## Published domain / core cut

No full-length EBNA4 crystal. PDBs 7X00 and 7X1C are HLA-B*58:01 complexes with short peptides; UniProt maps them to 279–287 and 279–285. Antigen-presentation structures only.

Published EBV cuts:

- Kerdiles et al. 1990: cDNA cloning and expression of EBNA3B. DOI 10.1128/jvi.64.4.1812-1816.1990
- Robertson et al. 1996: EBNA3B aa 1–311 sufficient for RBPJ interaction; 1–109 has less or no binding. DOI 10.1128/jvi.70.5.3068-3074.1996
- Tomkinson & Kieff 1992: EBNA-3B is not important for lymphocyte infection or growth transformation in vitro. DOI 10.1128/jvi.66.5.2893-2903.1992
- Petti et al. 1990: subnuclear localization and phosphorylation of latent nuclear proteins, including EBNA3B. DOI 10.1016/0042-6822(90)90027-o

**Recommended overlay core:** none. Current trio JSON `fit.core` is `[230, 290]`, a pLDDT island, with note that models are not overlaid. That island is not a published EBNA4 domain cut. This pass does not rewrite that JSON.

## Ligands

HLA peptide complexes only.

## Sections (EBV EBNA4 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| n109 | 1–109 | N-terminal fragment with weak RBPJ binding | literature |
| rbpj | 1–311 | RBPJ-interaction window | literature |
| mid | 312–937 | Body after the RBPJ window | predicted |
| pep | 279–287 | HLA peptide window | literature |

### rbpj 1–311 — RBPJ-interaction window

function: Robertson et al. 1996: EBNA3B 1–311 sufficient for RBPJ interaction; 1–109 binds poorly. EBNA3B can inhibit RBPJ–DNA interaction in vitro.

homologNote: EBNA3A 1–138 and EBNA3C 1–183 are the corresponding Robertson windows on the other two proteins. Do not copy those numbers onto EBNA4.

### Whole-protein EBV function

EBNA-3B binds RBPJ (Robertson 1996) and is dispensable for in vitro B-cell transformation (Tomkinson & Kieff 1992). Later reviews discuss a tumor-suppressor interpretation; this pass did not re-open those later papers and does not add that claim as a residue-level function.

## Gaps

- Thinner functional literature than EBNA3A or EBNA3C.
- No full-length structure.
- Pipeline pLDDT island 230–290 is not a literature core.
- Distinct from EBNA3 and EBNA6.

## Citations

- Kerdiles et al. 1990. J Virol 64:1812–1816. DOI 10.1128/jvi.64.4.1812-1816.1990
- Petti, Sample & Kieff 1990. Virology 176:563–574. DOI 10.1016/0042-6822(90)90027-o
- Robertson, Lin & Kieff 1996. J Virol 70:3068–3074. DOI 10.1128/jvi.70.5.3068-3074.1996
- Tomkinson & Kieff 1992. J Virol 66:2893–2903. DOI 10.1128/jvi.66.5.2893-2903.1992
