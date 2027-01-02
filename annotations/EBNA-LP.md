# EBV EBNA-LP — nuclear antigen leader protein

Literature pass for the herpesvirus proteome browser. EBV papers only. Catalog homologs: none. Also called EBNA5.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV, strain B95-8 |
| Gene | EBNA-LP |
| UniProt | Q8AZK7 (EBNA5_EBVB9), 506 aa, reviewed |
| Protein | Epstein-Barr nuclear antigen leader protein |
| Sequence source | UniProt Q8AZK7 |

UniProt FUNCTION: EBNA2 coactivator; preferentially enhances LMP1; SP100 interaction correlates with coactivation and SP100 relocalization. Q8AZK7 contains seven W-repeat copies of the GPTRPGPP cassette in this catalog sequence, then a unique Y-encoded C-terminus. Repeat number varies by isolate. Residue numbers below are Q8AZK7 unless a paper’s 2-repeat construct numbering is quoted.

## Homolog call

**none.** Catalog lists only `ebv: EBNA-LP`.

## Published domain / core cut

No full-length EBNA-LP structure. PDB 5X8N is mouse importin-alpha1 bound to an EBNA-LP NLS peptide; UniProt maps the viral peptide to 425–446. Nakada et al. 2017. DOI 10.1002/pro.3173. That peptide numbering is on this 506-aa chain and falls in a later W repeat, not in residues 43–50 of a 2-repeat construct.

Published EBV cuts, mostly on a 2-W-repeat protein:

- Peng, Tan & Ling 2000: CR1–CR3 in the repeats are required for EBNA2 cooperativity; CR2 aa 43–50 is a strong NLS; CR1c 29–36 plus CR2 form a bipartite NLS; S35 and CR3 affect activity. DOI 10.1128/jvi.74.21.9953-9963.2000
- Peng et al. 2000 (J Virol 74:379): five conserved regions CR1–CR5 across primate lymphocryptovirus EBNA-LP. DOI 10.1128/jvi.74.1.379-389.2000
- Tanaka et al. 2002: CR2 mediates self-association and nuclear-matrix association. DOI 10.1128/jvi.76.3.1025-1032.2002
- Kato et al. 2003: phosphorylation; UniProt phosphoserine 35. DOI 10.1099/vir.0.19454-0
- Ling et al. 2005: Sp100 mediates EBNA-LP coactivation. DOI 10.1038/sj.emboj.7600820

Peng, Tan & Ling 2000 CR numbers are 2-repeat coordinates. They recur in each W copy of Q8AZK7. Do not treat 43–50 as the only NLS on the 506-aa chain.

**Recommended overlay core:** none. UniProt disordered 1–470 and 485–506. Current trio JSON has `fit` null.

## Ligands

PDB 5X8N is an NLS peptide on host importin, not a full-chain ligand.

## Sections (EBV EBNA-LP numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| wrep | 1–461 | W1/W2 repeat cassette | literature |
| nls | 43–50 | CR2 NLS on the first W copy (Peng, Tan & Ling 2000 2-repeat numbering) | literature |
| yuniq | 462–506 | Unique Y-encoded C-terminus | literature |
| pep | 425–446 | Importin-bound peptide in PDB 5X8N | literature |

On Q8AZK7 the unique Y-encoded sequence begins at residue 462 (PLRPRPRPP...). Residues 1–461 are the W-repeat cassette.

### wrep 1–461 — W1/W2 repeat cassette

function: Peng, Tan & Ling 2000: at least two W repeats are required for EBNA2 cooperation; a single-repeat protein is cytoplasmic and inactive. CR1–CR3 mutations map inside the repeats. Repeat count on Q8AZK7 is seven.

homologNote: No catalog homolog.

### nls 43–50 — CR2 NLS on the first W copy

function: Peng, Tan & Ling 2000: strong NLS at aa 43–50 of the 2-repeat protein (PRRVRRRV); the same motif recurs at 109–117 in the second repeat of that construct. On Q8AZK7 the first-copy CR2 is residues 43–50. Later copies repeat the motif. Nakada 2017 crystallized a later-copy peptide 425–446.

homologNote: No catalog homolog.

### yuniq 462–506 — Unique Y-encoded C-terminus

function: Peng et al. 2000 (primate comparison): CR4 and CR5 lie in Y2. Ling et al. 2005: Sp100 interaction. Dufva et al. 2001: HAX-1 interaction. Han et al. 2001: DNA-PK and HA95. No residue-level Y-domain mutant series was remapped onto Q8AZK7 in this pass.

homologNote: No catalog homolog.

## Gaps

- Repeat-number and isoform differences: Peng, Tan & Ling 2000 numbering is not 1:1 with 506-aa Q8AZK7 except inside each W copy.
- No full-length structure.
- Catalog has no homolog.

## Citations

- Dufva, Olsson & Rymo 2001. J Gen Virol 82:1581–1587. DOI 10.1099/0022-1317-82-7-1581
- Han et al. 2001. J Virol 75:2475–2481. DOI 10.1128/jvi.75.5.2475-2481.2001
- Kato et al. 2003. J Gen Virol 84:3381–3392. DOI 10.1099/vir.0.19454-0
- Ling et al. 2005. EMBO J 24:3565–3575. DOI 10.1038/sj.emboj.7600820
- Nakada & Matsuura 2017. Protein Sci 26:1231–1235. DOI 10.1002/pro.3173. PDB 5X8N.
- Peng, Tan & Ling 2000. J Virol 74:9953–9963. DOI 10.1128/jvi.74.21.9953-9963.2000
- Peng et al. 2000. J Virol 74:379–389. DOI 10.1128/jvi.74.1.379-389.2000
- Peng et al. 2007. Blood 109:5447–5454. DOI 10.1182/blood-2006-08-040634
- Tanaka et al. 2002. J Virol 76:1025–1032. DOI 10.1128/jvi.76.3.1025-1032.2002

PDB DOI: 10.2210/pdb5X8N/pdb.
