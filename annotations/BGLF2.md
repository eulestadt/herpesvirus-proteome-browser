# EBV BGLF2 — cytoplasmic envelopment protein 2

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. EBV biology is not copied onto KSHV ORF33 or HSV-1 UL16 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BGLF2 |
| UniProt | P0CK53, 336 aa, reviewed, sequence version 1 |
| Protein | Cytoplasmic envelopment protein 2 |
| Sequence source | UniProt P0CK53; B95-8 proteome UP000153037 |

UniProt FUNCTION lists cytoplasmic egress, AP-1 / p38 reactivation, type I/II/III IFN antagonism, G1/S arrest, and miRNA/RISC interference, with PMIDs. Those sentences are EBV papers, not homolog transfers.

## Homolog call

Catalog homologs: KSHV ORF33 (F5HEF2, 334 aa) and HSV-1 UL16 (P10200, 373 aa). ViralZone pairs UL16 · BGLF2 · ORF33.

MSA on `pipeline/work/BGLF2/msa.afa`:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| BGLF2 vs ORF33 | 36.0% | 52.2% | 322 |
| BGLF2 vs UL16 | 21.2% | 35.8% | 316 |
| ORF33 vs UL16 | 21.2% | 34.1% | 311 |

Catalog `hasCore` is true. Current pipeline core is EBV BGLF2 **7–186**, `coreSource: plddt_island`. HSV fit n = 66, RMSD 1.59 Å. This pass does not rewrite that fit.

## Published domain / core cut

No BGLF2 crystal. RCSB search for P0CK53 returned no hit.

Hung et al. 2020: N-terminal 155 aa of BGLF2 interact with BBLF1. C-terminal deletions from 328, 300, or 155 destabilized the protein but the remaining fragments still co-precipitated with BBLF1. N-terminal 155-aa deletion made BGLF2 extremely unstable. Basic motif KKK 69; B95-8 sequence 67–69 is KKK. UniProt mutagenesis 67–69 weakens BBLF1 interaction. BGLF2-3KA keeps MAPK activation and loses BBLF1 binding.

Liu & Cohen 2016: BGLF2 homodimer; p38 MAPK activation; reactivation.

Konishi et al. 2018: AP-1 activation on de novo infection.

Masud et al. 2017: BGLF2 interacts with BKRF4 C-terminus; interaction important for infectious virions.

**Recommended overlay core:** none published. The pLDDT island 7–186 overlaps the Hung N-terminal 1–155 BBLF1-binding region but is not a crystal cut.

## Sections (EBV BGLF2 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nbind | 1–66 | N-terminus before the KKK motif | literature |
| kkk | 67–69 | Basic KKK motif for BBLF1 binding | literature |
| n155 | 70–155 | Rest of the N-terminal BBLF1-binding region | literature |
| cbody | 156–336 | C-terminal body; deletions destabilize | literature |

## Function and homologNote drafts

### kkk (67–69) and n155

Function: Hung et al. 2020 as above. Konishi et al. 2018 and Liu & Cohen 2016 MAPK/AP-1 results are gene-level; this pass did not find a BGLF2 residue map of the kinase-pathway contact.

HomologNote: Chadha et al. 2017 mapped HSV-1 UL16 NTD 1–155 as the membrane-partner binding domain, with the first 40 residues dispensable. That is HSV-1 numbering. Wu et al. 2016: KSHV ORF33 binds ORF38 and associates tightly with capsids. Do not paste BGLF2 KKK 67–69 onto UL16 or ORF33.

### IFN / RISC sentences

Function: Liu et al. 2020 JVI, Jangra et al. 2021, Campbell et al. 2022 are UniProt-cited EBV papers. Full mutational tables were not re-read, so no residue cuts are named from those papers.

HomologNote: HSV-1 UL16 MAVS/mitophagy is Wang et al. 2026, an HSV-1 paper. Do not write that job onto BGLF2.

## Ligands

None. No PDB.

## Honest gaps

- No BGLF2 structure.
- IFN and RISC papers were used at UniProt/abstract grain; residue maps were not extracted.
- Pipeline core 7–186 remains a pLDDT island. HSV fit n = 66, RMSD 1.59 Å.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DOI 10.1038/310207a0. PubMed 6087149.
2. Chen et al. 1991. J Gen Virol 72:3047–3055. DOI 10.1099/0022-1317-72-12-3047. PubMed 1662696. UniProt citation; full text not re-read.
3. Liu & Cohen 2016. J Virol 90:1129–1138. DOI 10.1128/JVI.01410-15. PubMed 26559845.
4. Masud et al. 2017. DOI 10.1128/JVI.00975-17. PubMed 28904200.
5. Konishi et al. 2018. mSphere 3:e00138-18. DOI 10.1128/mSphere.00138-18. PubMed 29695622.
6. Hung et al. 2020. DOI 10.3389/fmicb.2019.03021. PubMed 32038519.
7. Liu et al. 2020 JVI. DOI 10.1128/JVI.00258-20. PubMed 32213613.
8. Jangra et al. 2021. DOI 10.1128/JVI.01027-21. PubMed 34319780.
9. Campbell et al. 2022. DOI 10.1371/journal.ppat.1010235. PubMed 35007297.
10. Paladino et al. 2014. DOI 10.1128/JVI.00059-14. PubMed 24501404. UniProt citation.
11. Chadha et al. 2017. DOI 10.1128/JVI.01995-16. PubMed 27847362. Homolog comparison only.
12. Wu et al. 2016. DOI 10.1128/JVI.02738-15. Homolog comparison only.
