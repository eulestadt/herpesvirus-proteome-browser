# HSV-1 US8.5 literature annotation

Priority chain: HSV-1 strain 17 US8.5, UniProt O09802, 159 aa (sequence version 1).
Homolog call: **none**. Catalog `homologs` lists only `hsv: US8.5`. `homologSource` is null.
This file is HSV-1-priority. Overlay PDBs were not edited. US8 / gE is a neighboring envelope gene assigned elsewhere and is not rewritten here.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| HSV-1 | US8.5 | O09802 | 17 | 159 | single chain |
| EBV | — | — | — | — | no homolog |
| KSHV | — | — | — | — | no homolog |

Catalog `catalog.json` lists US8.5 as an HSV-only singleton. UniProt strain F entry Q86625 is 151 aa; that is a strain-length difference, not a catalog homolog.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1 (HHV-1), strain 17 |
| Gene | US8.5 |
| UniProt | O09802 (US8A_HHV11), 159 aa, reviewed, sequence version 1 |
| Protein | Protein US8.5 |
| Sequence source | UniProt O09802; strain 17 proteome UP000009294 |

UniProt PE 1. UniProt SUBCELLULAR LOCATION Host nucleus, host nucleolus, citing Georgopoulou et al. 1995. UniProt PTM Phosphorylated, same paper. UniProt REGION 27–107 disordered (MobiDB-lite). UniProt VARIANT 82, 109, 122, 149 in HF10. UniProt O09802 has no PDB cross-reference and no AlphaFoldDB cross-reference. RCSB UniProt search returned HTTP 204. AlphaFold API returned HTTP 404. This repo holds a ColabFold `public/structures/US8.5/priority.pdb` of 159 residues. Trio JSON `US8.5.json` has `fit` null.

Georgopoulou et al. 1993 predicted a 151-aa HSV-1 product. Catalog and UniProt O09802 are 159 aa. Numbering on this page is the 159-aa strain 17 chain.

## Published domain / core cut

No experimental structure of HSV-1 US8.5.

Published experimental observations:

- Georgopoulou et al. 1993: US8.5 ORF between US8 and US9; tagged product localized to nucleoli. DOI 10.1128/jvi.67.7.3961-3968.1993
- Georgopoulou et al. 1995: 19 kDa phosphoprotein in HSV-1(F)-infected cells; γ1 kinetics; nucleolar immunofluorescence. DOI 10.1007/bf01323242
- Sciortino et al. 2001: US8.5 RNA was among viral RNAs reproducibly detected in purified HSV-1 virions. DOI 10.1128/jvi.75.17.8105-8116.2001
- Sciortino et al. 2002: US8.5 riboprobe bound virion proteins; packaged chimeric US8.5–GFP RNA could be expressed after infection. DOI 10.1073/pnas.122231699
- Davison 2010: the 1993 tagged construct was frameshifted at the C-terminus; sequence properties of US8A resemble a tail-anchored type II membrane protein. DOI 10.1016/j.vetmic.2010.02.014. Comparative sequence, not a strain-17 topology experiment.

Database cuts:

- UniProt disordered 27–107. Computational.
- O09802 C-terminus 130–159 contains a hydrophobic stretch. No paper read here mapped a TM helix on the 159-aa chain.

Recommended overlay core: none. `hasCore` stays false.

## Ligands

None. No US8.5 PDB.

## Sections (HSV-1 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–26 | N-terminus before the disordered window | predicted |
| dis | 27–107 | UniProt disordered window | uniprot |
| mid | 108–129 | Body after the disordered window | predicted |
| ctail | 130–159 | C-terminal stretch, including a hydrophobic segment | predicted |

### all sections

function: No published US8.5 point mutant with a residue number was read. Georgopoulou 1993/1995 localization and phosphorylation are whole-protein observations. Davison 2010 questioned the 1993 tagged localization because of a C-terminal frameshift, and noted tail-anchor sequence properties. Those statements are recorded without converting them into a residue-level TM cut on O09802.

homologNote: none.

## Whole-protein HSV-1 function

Georgopoulou et al. 1993 identified the gene and a nucleolar tagged product. Georgopoulou et al. 1995: authentic 19 kDa phosphoprotein, γ1, nucleolar by immunofluorescence with antiserum to a fusion protein. Sciortino et al. 2001/2002: US8.5 RNA is packaged in virions. Reviews state that US8.5 is dispensable in culture and of unknown function; the primary dispensability paper was not re-read in this pass. Function remains thin.

## Gaps

- No experimental structure and no experimental ligand.
- Strain 17 is 159 aa; Georgopoulou 1993 predicted 151 aa; UniProt F Q86625 is 151 aa.
- Davison 2010 flags the 1993 tagged localization.
- No residue-level functional cut.
- Thin literature.

## Citations (DOI or PubMed verified)

1. McGeoch et al. 1985. J Mol Biol 181:1–13. DOI 10.1016/0022-2836(85)90320-1. PMID 2984429.
2. McGeoch et al. 1988. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.
3. Georgopoulou, Michaelidou, Roizman & Mavromara-Nazos 1993. J Virol 67:3961–3968. DOI 10.1128/jvi.67.7.3961-3968.1993. PMID 8389914.
4. Georgopoulou et al. 1995. Arch Virol 140:2227–2241. DOI 10.1007/bf01323242. PMID 8572943.
5. Dolan et al. 1998. J Virol 72:2010–2021. DOI 10.1128/jvi.72.3.2010-2021.1998. PMID 9499055.
6. Sciortino, Suzuki, Taddeo & Roizman 2001. J Virol 75:8105–8116. DOI 10.1128/jvi.75.17.8105-8116.2001. PMID 11483756.
7. Sciortino et al. 2002. PNAS 99:8318–8323. DOI 10.1073/pnas.122231699.
8. Davison 2010. Vet Microbiol 143:52–69. DOI 10.1016/j.vetmic.2010.02.014. PMID 20346601.
