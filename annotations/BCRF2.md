# EBV BCRF2 literature annotation

Priority chain: EBV B95-8 catalog BCRF2, UniProt Q8AZK8, 383 aa, unreviewed.
Homolog call: **none**.
Annotation confidence for this pass: `uniprot` for the deposited chain; protein function is not assigned.

This file is EBV-priority. The trio sequence matches UniProt Q8AZK8.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), catalog strain B95-8 |
| Catalog id | BCRF2 |
| UniProt | Q8AZK8, 383 aa, TrEMBL |
| Protein | Uncharacterized protein |
| Sequence source | UniProt Q8AZK8; proteome UP000153037 |

UniProt lists gene BCRF2, no FUNCTION comment, no PDB cross-reference, and feature Non-terminal residue 1. Residue 1 is valine, not methionine. The FASTA header calls the entry a fragment.

The catalog BCRF2 sequence is identical to catalog BWRF1 (A0ACM8RH27) and to BWRF1_A0ACM8RH28 through BWRF1_A0ACM8RH33. These ids are the same polypeptide. This note does not invent a second biology for BCRF2. BWRF1 literature is recorded on `BWRF1.md` and applies to this shared sequence.

BCRF1 (UniProt P03180, viral interleukin-10) is a different catalog protein. UniProt BcRF1 carries a caution about confusion with BCRF1. Neither name is this chain.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BCRF2 | Q8AZK8 | B95-8 | 383 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BCRF2`. `homologSource` is null. Identity with the BWRF1 catalog chains is a sequence fact inside EBV, not a KSHV or HSV-1 homolog edge.

Current trio JSON `BCRF2.json`: `fit` is null; one EBV chain; one predicted unannotated stretch 1–383. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

No paper retrieved under the name BCRF2 reports a domain cut. Sequence papers that discuss the BWRF1 ORF are cited on the BWRF1 note.

AlphaFold pLDDT on the local BCRF2 model: mean 56.5, max 81.1. Short islands ≥ 70 include 157–178. pLDDT is not used to name a motif.

## Ligands

No experimental structure. RCSB UniProt search for Q8AZK8 returned no entry. Full-text RCSB search for `BcRF1` returned BCRF1 / viral IL-10 structures 1VLK, 1Y6M, and 1Y6N (UniProt P03180). Those structures are not BCRF2.

## Sections (EBV BCRF2 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–383 | Full catalog chain, identical to BWRF1 | uniprot |

### chain 1–383 — Full catalog chain, identical to BWRF1

function: No paper named BCRF2 was found. The deposited chain is uncharacterized. Because the sequence is identical to catalog BWRF1, any later function claim must be the BWRF1 claim, not a second protein story.

homologNote: No KSHV or HSV-1 homolog.

## Search note

PubMed searches used: `BCRF2[Title/Abstract]` with Epstein-Barr or EBV (0 records); `BCRF2[Title/Abstract]` alone (0 records). RCSB searches used UniProt Q8AZK8 (no hits) and the text query `BCRF2` (no hits). UniProt Q8AZK8 was read in full. The sequence was compared with every catalog BWRF1 accession.

## Gaps

- No primary paper named BCRF2 was found.
- The chain has no initiator methionine in the catalog sequence.
- No experimental structure.

## Citations

- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149. Genome sequence only; the paper is not a BCRF2 function paper.
- Sequence identity with BWRF1 is from the catalog / UniProt sequences listed above, not from a paper.
