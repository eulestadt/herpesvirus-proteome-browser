# EBV BWRF1 literature annotation

Priority chain: EBV B95-8 catalog BWRF1, UniProt A0ACM8RH27, 383 aa, unreviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for published ORF / repeat observations; no protein function is assigned.

This file is EBV-priority. The trio sequence matches UniProt A0ACM8RH27.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), catalog strain B95-8 |
| Catalog id | BWRF1 |
| UniProt | A0ACM8RH27, 383 aa, TrEMBL |
| Protein | Uncharacterized protein |
| Sequence source | UniProt A0ACM8RH27; proteome UP000153037 |

UniProt lists gene BWRF1, no FUNCTION comment, no PDB cross-reference, Region 1–383 Disordered, and Non-terminal residue 1. Residue 1 is valine. The FASTA header calls the entry a fragment.

Catalog BWRF1 is sequence-identical to BCRF2 and to BWRF1_A0ACM8RH28 through BWRF1_A0ACM8RH33. Those ids are the same polypeptide. Separate notes exist because the catalog lists separate ids. This note does not invent a second biology for the copies.

EBNA-LP (UniProt Q8AZK7, 506 aa) is a different catalog protein. The catalog BWRF1 sequence is not a substring of catalog EBNA-LP. Ba Abdullah et al. 2017 treat BWRF1 and EBNA-LP as distinct products of IR1.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BWRF1 | A0ACM8RH27 | B95-8 | 383 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BWRF1`. `homologSource` is null.

Current trio JSON `BWRF1.json`: `fit` is null; one EBV chain; UniProt disordered 1–383. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Jenson, Farrell & Miller 1987: BamHI-W / IR1 sequences form the center of a P3HR-1 heterogeneous-DNA palindrome; the rearrangement created novel ORFs related to the large ORF in standard HR-1 BamHI-W (HR-1 BWRF1). DOI 10.1128/JVI.61.5.1495-1506.1987. PMID 3033277.
- Ba Abdullah et al. 2017: BWRF1 is a large uncharacterized ORF in IR1 with no canonical start codon. ORF length was defined as the distance between in-frame stop codons. B95-8 belongs to a shorter 384-codon model. The putative BWRF1 ORF is intact in over 80% of strains examined, and IR1 deletions spare BWRF1. Conserved windows include two regions inside BWRF1. DOI 10.1128/JVI.00920-17. PMID 28904201.
- No paper retrieved under BWRF1 reports a BWRF1 protein activity.

AlphaFold pLDDT on the local model: mean 47.4, max 73.3. No island of length ≥ 2 sits at ≥ 70.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for A0ACM8RH27 returned no entry.

## Sections (EBV BWRF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–383 | Full catalog chain, UniProt disordered | uniprot |

### chain 1–383 — Full catalog chain, UniProt disordered

function: UniProt marks 1–383 disordered. Ba Abdullah et al. 2017 describe BWRF1 as an uncharacterized ORF without a canonical start codon. No published protein function was found.

homologNote: No KSHV or HSV-1 homolog. EBNA-LP is a different IR1 product and is not this chain.

## Search note

PubMed `BWRF1` with Epstein-Barr or EBV returned four records, including Ba Abdullah 2017 and Jenson 1987. RCSB searches used UniProt A0ACM8RH27 and the text query `BWRF1`. The catalog sequence was compared with BCRF2, the other BWRF1 accessions, and EBNA-LP.

## Gaps

- No BWRF1 protein-function paper.
- Catalog chain has no initiator methionine.
- No experimental structure.

## Citations

- Jenson et al. 1987. J Virol 61:1495–1506. DOI 10.1128/JVI.61.5.1495-1506.1987. PMID 3033277.
- Ba Abdullah et al. 2017. J Virol 91:e00920-17. DOI 10.1128/JVI.00920-17. PMID 28904201.
- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
