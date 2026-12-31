# EBV RPMS1 literature annotation

Priority chain: EBV B95-8 RPMS1, UniProt Q9Q2P0, 103 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for published protein claims from transfected or recombinant RPMS1; endogenous detection is unsettled.

This file is EBV-priority. The trio sequence matches UniProt Q9Q2P0.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | RPMS1 |
| UniProt | Q9Q2P0 (RPMS1_EBVB9), 103 aa, reviewed |
| Protein | Uncharacterized protein RPMS1 |
| Sequence source | UniProt Q9Q2P0; proteome UP000153037 |

UniProt lists no FUNCTION comment. SIMILARITY: Epstein-Barr virus RPMS1 family. Features: disordered 1–103; compositional bias windows. No PDB cross-reference.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | RPMS1 | Q9Q2P0 | B95-8 | 103 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: RPMS1`. `homologSource` is null.

Current trio JSON `RPMS1.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Chen, Smith, Ambinder & Hayward 1999: the RPMS1 ORF encodes a 15-kD nuclear protein in transfected cells. BART RNAs with RPMS1 splice patterns were detected in peripheral-blood CD19+ B cells. PMID 10216099. No DOI on the PubMed record.
- Smith et al. 2000: RPMS1 is a nuclear protein that can bind CBF1 and inhibit NotchIC- or EBNA-2-driven CBF1 activation. DOI 10.1128/jvi.74.7.3082-3092.2000. PMID 10708423.
- Zhang, Chen, Weinmaster & Hayward 2001: RPMS interacts with CBF1 and with corepressors CIR and Sin3A, represses transcription as a Gal4 fusion, and interferes with SKIP–CIR interaction. DOI 10.1128/JVI.75.6.2946-2956.2001. PMID 11222720.
- Al-Mozaini et al. 2009: monoclonal antibodies detected recombinant RPMS1 but not endogenous RPMS1 in the cell lines tested. DOI 10.1099/vir.0.006551-0. PMID 19141439.
- Li et al. 2005: RPMS1 ORF expression in HEK293 cells increased anchorage-independent growth and produced tumors in nude mice. PMID 15725729. No DOI on the PubMed record.
- Later papers describe RPMS1 sequence polymorphism, circRPMS1 RNA, and BART transcript diversity. Those papers are not used here as protein-function sources.

No paper read here publishes a residue-level domain cut on Q9Q2P0.

AlphaFold pLDDT on the local model: mean 53.8. Only short stretches reach ≥ 70. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for Q9Q2P0 returned no entry.

## Sections (EBV RPMS1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–103 | Full RPMS1 chain | literature |

### chain 1–103 — Full RPMS1 chain

function: Smith 2000 and Zhang 2001 report nuclear RPMS1 / RPMS binding to CBF1 and CIR and repression of NotchIC and EBNA2 activity in experimental expression systems. Al-Mozaini 2009 did not detect endogenous RPMS1 with their antibodies. UniProt marks the whole chain disordered. No published point mutant names a residue on Q9Q2P0 in the papers read here.

homologNote: No catalog homolog.

## Search note

PubMed searches used: `RPMS1` with Epstein-Barr or EBV; `RPMS1` with protein, CBF1, Notch, or CIR. RCSB searches used UniProt Q9Q2P0 and the text query `RPMS1`.

## Gaps

- Endogenous RPMS1 protein was not detected by Al-Mozaini 2009.
- Chen 1999 reports a 15-kD product; catalog Q9Q2P0 is 103 aa. This pass does not recompute a molecular weight from the sequence.
- No experimental structure.
- No published residue cut.

## Citations

- Chen et al. 1999. Blood 93:3026–3032. PMID 10216099. No DOI on the PubMed record.
- Smith et al. 2000. J Virol 74:3082–3092. DOI 10.1128/jvi.74.7.3082-3092.2000. PMID 10708423.
- Zhang et al. 2001. J Virol 75:2946–2956. DOI 10.1128/JVI.75.6.2946-2956.2001. PMID 11222720.
- Li et al. 2005. Cell Cycle 4:304–309. PMID 15725729. No DOI on the PubMed record.
- Al-Mozaini et al. 2009. J Gen Virol 90:307–316. DOI 10.1099/vir.0.006551-0. PMID 19141439.
- de Jesus et al. 2003. J Gen Virol 84:1443–1450. DOI 10.1099/vir.0.19054-0. PMID 12771413.
