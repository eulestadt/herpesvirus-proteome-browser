# EBV BHLF1 literature annotation

Priority chain: EBV B95-8 BHLF1, UniProt P03181, 660 aa, reviewed.
Homolog call: **none**.
Annotation confidence for this pass: `literature` for published protein and RNA claims; UniProt repeat bounds are labeled `uniprot`.

This file is EBV-priority. The trio sequence matches UniProt P03181.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BHLF1 |
| UniProt | P03181 (BHLF1_EBVB9), 660 aa, reviewed |
| Protein | Uncharacterized protein BHLF1 |
| Sequence source | UniProt P03181; proteome UP000153037 |

UniProt lists no FUNCTION comment. Features: disordered 1–660; four tandem 125-aa repeats at 149–273, 274–398, 399–523, and 524–648; compositional bias windows. Keywords include Early protein and Repeat. No PDB cross-reference.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BHLF1 | P03181 | B95-8 | 660 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BHLF1`. `homologSource` is null. Rennekamp & Lieberman 2011 compare the BHLF1 transcript with the KSHV K5 oriLyt transcript. That comparison is an analog note, not a catalog edge, and the chains are not overlaid.

Current trio JSON `BHLF1.json`: `fit` is null; one EBV chain. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Nuebling & Mueller-Lantzsch 1989: antisera to a bacterial fusion of two NotI-repeat units detected a 70–90 kDa protein after lytic induction; the protein showed polyanion-binding activity with a maximum for single-stranded DNA. DOI 10.1128/JVI.63.11.4609-4615.1989. PMID 2552144. The fusion used M-ABA repeats, not a B95-8 residue map.
- Lieberman, Hardwick & Hayward 1989: a BHLF1 peptide antiserum detected a protein in nuclear patches that colocalized with nucleoli. DOI 10.1128/JVI.63.7.3040-3050.1989. PMID 2542612.
- Hardwick, Lieberman & Hayward 1988: the divergent BamHI-H promoter includes the leftward NotI-repeat / BHLF1 gene. DOI 10.1128/JVI.62.7.2274-2284.1988. PMID 2836611.
- Rennekamp & Lieberman 2011: oriLyt function requires the BHLF1 transcript; truncation of the transcript or deletion of the TATA box, but not of the putative ATG, reduced oriLyt function. BHLF1 RNA was found annealed to its DNA template. DOI 10.1128/JVI.02175-10. PMID 21191028.
- Park & Miller 2018: BHLF1 long noncoding RNA was invariably found in virus-induced nodules at the periphery of replication compartments. DOI 10.1128/JVI.01254-18. PMID 30068640.
- Yetming et al. 2020: BHLF1-locus mutants ultimately shifted from latency III toward latency I and showed reduced primary B-cell immortalization; efficient protein expression from an intact BHLF1 ORF required SM. DOI 10.1128/JVI.01215-20. PMID 32581094.
- Xia et al. 2026: BHLF1 transcripts carry NSUN2-mediated m5C marks that the authors link to oriLyt DNA methylation and lytic replication. DOI 10.1016/j.celrep.2026.117562. PMID 42313563.
- UniProt repeat bounds 149–648.

AlphaFold pLDDT on the local model: mean 45.1, max 70.4. No island of length ≥ 2 sits at ≥ 70. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P03181 returned no entry. Nuebling 1989 reports polyanion binding by the induced protein; that is not a crystal ligand.

## Sections (EBV BHLF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–148 | N-terminus before the tandem repeats | uniprot |
| repeats | 149–648 | Four 125-aa tandem repeats | uniprot |
| pep163 | 163–177 | BHLF1 peptide 163–177 used as immunogen | literature |
| ctail | 649–660 | C-terminus after the repeats | uniprot |

### nterm 1–148 — N-terminus before the tandem repeats

function: UniProt places the repeat region at 149–648 and marks the whole chain disordered. Nuebling 1989 and Lieberman 1989 detect a BHLF1 protein product. Rennekamp 2011 and later RNA papers treat the BHLF1 transcript as a functional oriLyt RNA. No published point mutant names a residue in 1–148 in the papers read here.

homologNote: No catalog homolog. KSHV K5 is an analog RNA note from Rennekamp 2011, not an overlay.

### repeats 149–648 — Four 125-aa tandem repeats

function: UniProt annotates four tandem repeats of 125 aa. Nuebling 1989 expressed two NotI repeat units. Nested pep163 records the Lieberman et al. 1989 immunogen. No paper read here assigns a separate function to an individual repeat on P03181 numbering.

### pep163 163–177 — BHLF1 peptide used as immunogen

function: Lieberman et al. 1989 synthesized a peptide corresponding to amino acids 163–177 from the first repeat unit of the BHLF1 product and raised a monospecific antiserum. The antiserum detected a nuclear protein that colocalized with nucleoli. Catalog P03181 163–177 is SGAQRGHPPPGAGQR.

homologNote: No homolog window.

homologNote: No homolog window.

### ctail 649–660 — C-terminus after the repeats

function: UniProt repeat region ends at 648. No paper read here assigns a function to 649–660.

homologNote: No homolog window.

## Gaps

- Protein detection papers and RNA-function papers both exist; Yetming 2020 notes that an ORF is retained in an unknown fraction of isolates.
- No experimental structure.
- Repeat bounds are UniProt, not a new experimental cut.

## Citations

- Hardwick et al. 1988. J Virol 62:2274–2284. DOI 10.1128/JVI.62.7.2274-2284.1988. PMID 2836611.
- Lieberman et al. 1989. J Virol 63:3040–3050. DOI 10.1128/JVI.63.7.3040-3050.1989. PMID 2542612.
- Nuebling & Mueller-Lantzsch 1989. J Virol 63:4609–4615. DOI 10.1128/JVI.63.11.4609-4615.1989. PMID 2552144.
- Rennekamp & Lieberman 2011. J Virol 85:2837–2850. DOI 10.1128/JVI.02175-10. PMID 21191028.
- Park & Miller 2018. J Virol 92:e01254-18. DOI 10.1128/JVI.01254-18. PMID 30068640.
- Yetming et al. 2020. J Virol 94:e01215-20. DOI 10.1128/JVI.01215-20. PMID 32581094.
- Xia et al. 2026. NSUN2-mediated m5C modification of BHLF1 RNA facilitates the lytic replication of Epstein-Barr virus. Cell Rep 45:117562. DOI 10.1016/j.celrep.2026.117562. PMID 42313563.
