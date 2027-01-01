# KSHV ORF48 — tegument protein

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Catalog homologs: none.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF48 |
| UniProt | Q2HR85, 402 aa, reviewed, sequence version 1 |
| Protein | Tegument protein ORF48 |
| Sequence source | UniProt Q2HR85; GK18 proteome UP000000942 |

UniProt Q2HR85 has a subcellular-location comment (virion tegument) and no FUNCTION comment, no feature table, and no PDB.

## Homolog call

**none** in `public/data/catalog.json`. ViralZone tegument table does not list ORF48.

Literature comparison, not a catalog edge: Veronese et al. 2024 name an N-terminal DUF832 / Herpesvirus-FRRF2-like domain, residues 1–228. EBV BRRF2 is the FRRF2-named protein. Catalog does not pair ORF48 with BRRF2. This pass does not overlay BRRF2.

Current trio JSON: one KSHV chain; `fit` is null; no shared globular core. This pass does not rewrite JSON or PDBs.

## Published domain / core cut

No ORF48 crystal. RCSB search for Q2HR85 returned no hit.

Veronese et al. 2024: ORF48 deletion or knockdown impairs lytic gene transcription, genome replication, and infectious virions. Overexpressed ORF48 binds STING. ORF48-N (domain 1–228) binds STING; ORF48-C does not. ORF48-C, not ORF48-N, blocked cGAS-STING reporter signaling comparably to full-length ORF48. Loss of ORF48 in the iSLK lytic system did not induce IFNβ, so the authors leave the replication defect incompletely explained.

Nabiee et al. 2020 virion proteome detected ORF48 inside virions.

**Recommended overlay core:** none. Live trio JSON `fit` is null. The published split is 1–228 versus the C-terminal remainder.

## Sections (KSHV ORF48 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| n228 | 1–228 | DUF832 / FRRF2-like N-terminal domain | literature |
| ctail | 229–402 | C-terminal remainder, STING-reporter inhibitory fragment | literature |

## Function and homologNote drafts

Function: Veronese et al. 2024 as above. The STING-binding versus STING-reporter split is a coarse domain result, not a point-mutant map.

HomologNote: No catalog homolog. EBV BRRF2 egress cuts (Watanabe et al. 2017) are EBV biology. MHV68 ORF48 papers are not KSHV residue maps. Do not paste BRRF2 1–180 onto ORF48 1–228.

## Ligands

None. No PDB.

## Honest gaps

- No ORF48 crystal or point-mutant map.
- UniProt has no FUNCTION text.
- Trio JSON `fit` is null.
- Thin literature beyond the 2024 paper and virion-proteome detection.

## Citations (DOI or PubMed verified)

1. Glenn et al. 1999. DOI 10.1128/JVI.73.8.6953-6963.1999. PubMed 10400794.
2. Veronese et al. 2024. ORF48 is required for optimal lytic replication of Kaposi’s sarcoma-associated herpesvirus. PLoS Pathog 20:e1012081. DOI 10.1371/journal.ppat.1012081. PubMed 39186813.
3. Nabiee et al. 2020. An Update of the Virion Proteome of Kaposi Sarcoma-Associated Herpesvirus. Viruses 12:1382. DOI 10.3390/v12121382. PubMed 33276600.
4. Watanabe et al. 2017. DOI 10.3389/fmicb.2017.00125. BRRF2 comparison only.
