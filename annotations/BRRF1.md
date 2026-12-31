# EBV BRRF1 literature annotation

Priority chain: EBV B95-8 BRRF1, UniProt P03207, 310 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for published gene-level functions; no residue cut is published on this chain.

This file is EBV-priority. The trio sequence matches UniProt P03207. BRRF1 is also called Na.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BRRF1 |
| UniProt | P03207 (BRRF1_EBVB9), 310 aa, reviewed |
| Protein | Transcriptional activator BRRF1 |
| Sequence source | UniProt P03207; proteome UP000153037 |

UniProt FUNCTION: enhances the ability of BRLF1 to induce lytic infection by cooperating with it to transcriptionally activate the BZLF1 promoter, citing Hong et al. 2004. SIMILARITY: lymphocryptovirus BBRF1 family. That family comment is not a catalog homolog edge. No PDB cross-reference. No UniProt feature cut.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BRRF1 | P03207 | B95-8 | 310 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BRRF1`. `homologSource` is null.

Current trio JSON `BRRF1.json`: `fit` is null; one EBV chain; predicted high-pLDDT island 201–274. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Segouffin-Cariou, Farjot, Sergeant & Gruffat 2000: BRRF1 mRNA initiates at promoter PNa; EB1/Zta, not R, activated that promoter. A 34-kDa protein was translated in vitro and in vivo and was predominantly nuclear in transfected HeLa cells. DOI 10.1099/0022-1317-81-7-1791. PMID 10859385.
- Hong et al. 2004: Na enhances R-mediated lytic induction in 293 and AGS cells carrying an R-KO virus, and not in BL-30 cells with the same virus. Na activates Zp; activation requires the CRE motif ZII. Na increases hyperphosphorylated c-Jun. DOI 10.1128/jvi.78.10.4983-4992.2004. PMID 15113878.
- Hagemeier, Barlow, Kleman & Kenney 2011: Na overexpression induces lytic infection in several epithelial lines; Na binds TRAF2; TRAF2 and JNK are required for that induction; Na and p53 cooperate in epithelial cells. DOI 10.1128/JVI.01856-10. PMID 21325409.
- Yoshida et al. 2017: a BRRF1-deficient recombinant showed no obvious defect in HEK293 lytic replication or primary B-cell transformation. Reporter assays suggested promoter- and cell-type-dependent transcription effects. DOI 10.1038/s41598-017-06413-7. PMID 28729695.
- Cornaby et al. 2017: BRRF1 is necessary and sufficient for EBI2 upregulation during B-cell infection. DOI 10.1099/jgv.0.000660. PMID 27902324.
- Campbell et al. 2026: BRRF1 partially localizes to processing bodies and binds the CCR4-NOT complex through CNOT9. A double-point mutant lost CNOT9 binding. The abstract does not name the two residues. DOI 10.1128/jvi.01371-26. PMID 42929519.

AlphaFold pLDDT on the local model: mean 81.1. Islands ≥ 70 include 16–38, 42–111, 145–170, and 201–274. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P03207 returned no entry.

## Sections (EBV BRRF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–310 | Full BRRF1 / Na chain | literature |
| island | 201–274 | High-pLDDT island | predicted |

### chain 1–310 — Full BRRF1 / Na chain

function: Hong et al. 2004 and Hagemeier et al. 2011 describe Na as a lytic transcription factor in epithelial and 293 settings. Yoshida et al. 2017 find the gene dispensable for HEK293 replication and B-cell transformation. Campbell et al. 2026 add CCR4-NOT binding and post-transcriptional RNA effects. No published residue cut on P03207 was recovered; the Campbell double mutant is unnamed in the abstract.

homologNote: No catalog homolog.

### island 201–274 — High-pLDDT island

function: Local AlphaFold pLDDT is ≥ 70 across 201–274. No paper names this window.

homologNote: No homolog window.

## Gaps

- No experimental structure.
- Campbell 2026 residue numbers for the CNOT9-binding mutant were not in the abstract and were not recovered from full text.
- Cell-type differences among Hong 2004, Hagemeier 2011, and Yoshida 2017 are recorded as published, not resolved here.

## Citations

- Segouffin-Cariou et al. 2000. J Gen Virol 81:1791–1799. DOI 10.1099/0022-1317-81-7-1791. PMID 10859385.
- Hong et al. 2004. J Virol 78:4983–4992. DOI 10.1128/jvi.78.10.4983-4992.2004. PMID 15113878.
- Hagemeier et al. 2011. J Virol 85:4318–4329. DOI 10.1128/JVI.01856-10. PMID 21325409.
- Yoshida et al. 2017. Sci Rep 7:6044. DOI 10.1038/s41598-017-06413-7. PMID 28729695.
- Cornaby et al. 2017. J Gen Virol 98:435–446. DOI 10.1099/jgv.0.000660. PMID 27902324.
- Campbell et al. 2026. J Virol 100:e01371-26. DOI 10.1128/jvi.01371-26. PMID 42929519.
