# KSHV ORF33 — cytoplasmic envelopment protein 2

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. KSHV biology is not copied onto EBV BGLF2 or HSV-1 UL16 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF33 |
| UniProt | F5HEF2, 334 aa, reviewed, sequence version 1 |
| Protein | Cytoplasmic envelopment protein 2 |
| Sequence source | UniProt F5HEF2; GK18 proteome UP000000942 |

UniProt FUNCTION is family-level egress text. UniProt F5HEF2 has no feature table and no PDB.

## Homolog call

Catalog homologs: EBV BGLF2 and HSV-1 UL16. ViralZone pairs UL16 · BGLF2 · ORF33.

MSA on `pipeline/work/BGLF2/msa.afa`:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| ORF33 vs BGLF2 | 36.0% | 52.2% | 322 |
| ORF33 vs UL16 | 21.2% | 34.1% | 311 |

## Published domain / core cut

No ORF33 crystal. RCSB search for F5HEF2 returned no hit.

Wu et al. 2016: ORF33 is a late ~38 kDa tegument protein, ~2,000 copies per virion, tightly capsid-associated, interacts with ORF38. ORF33-null, ORF38-null, and double-null viruses drop progeny ~10-fold and lack ORF45 in virions.

Gillen et al. 2015: ORF45 C-terminal 19 aa bind ORF33; ORF45 stabilizes ORF33 via USP7. That residue map is on ORF45, not ORF33.

**Recommended overlay core:** none published on ORF33.

## Sections (KSHV ORF33 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| chain | 1–334 | Full chain; no published ORF33 domain cut | predicted |
| stop13 | 13 | Stop after codon 13, literature null | literature |

Wu et al. 2016 changed codons 14–15 from AAG/GAA to TAG/TAA, introducing stops after the 13th codon. Catalog 13–15 NKE. Landed as a literature null, not a domain window.

## Function and homologNote drafts

Function: Wu et al. 2016 and Gillen et al. 2015 as above. Wu et al. 2016 printed the stop-after-codon-13 null. No published ORF33 point mutant was found.

HomologNote: Hung et al. 2020 BGLF2 KKK 67–69 is EBV. Chadha et al. 2017 UL16 NTD 1–155 is HSV-1. Do not paste those cuts onto ORF33. ViralZone lists KSHV ORF45 as the BKRF4 partner; ORF45 is not a catalog homolog of BGLF2.

## Ligands

None. No PDB.

## Honest gaps

- Thin residue-level literature. No ORF33 crystal or published ORF33 domain deletion series.
- UniProt FUNCTION is family-level.

## Citations (DOI or PubMed verified)

1. Glenn et al. 1999. DOI 10.1128/JVI.73.8.6953-6963.1999. PubMed 10400794.
2. Zhu et al. 2005. DOI 10.1128/JVI.79.2.800-811.2005. PubMed 15613308.
3. Gillen et al. 2015. J Virol 89:4918–4931. DOI 10.1128/JVI.02925-14. PubMed 25694600.
4. Wu et al. 2016. DOI 10.1128/JVI.02738-15. PubMed 26637455.
5. Hung et al. 2020. DOI 10.3389/fmicb.2019.03021. Homolog comparison only.
6. Chadha et al. 2017. DOI 10.1128/JVI.01995-16. Homolog comparison only.
