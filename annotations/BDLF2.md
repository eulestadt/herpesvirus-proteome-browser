# EBV BDLF2 literature annotation

Priority chain: EBV B95-8 BDLF2, UniProt P03225, 420 aa, reviewed.
Homolog call: **none** in the catalog.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. The trio sequence matches UniProt P03225.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BDLF2 |
| UniProt | P03225 (BDLF2_EBVB9), 420 aa, reviewed |
| Protein | Protein BDLF2 |
| Sequence source | UniProt P03225; proteome UP000153037 |

UniProt FUNCTION: rearranges cellular actin to increase intercellular contacts and promote cell-to-cell spreading; induces actin-based, RhoA-dependent plasma-membrane fronds. SUBUNIT: interacts with BMRF2. SUBCELLULAR LOCATION: virion membrane. DOMAIN: plasma-membrane remodeling is mediated by the cytoplasmic tail. SIMILARITY: herpesviridae BDLF2 family. That family comment is not a catalog homolog edge.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BDLF2 | P03225 | B95-8 | 420 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BDLF2`. `homologSource` is null.

Analog note, not a homolog edge: Gill et al. 2008 treat MHV-68 gp48 / ORF27 and ORF58 as the positional counterparts of EBV BDLF2 / BMRF2. Walston et al. 2023 state that BDLF2 is a positional homologue of MHV-68 gp48 and that sequence homology is limited. Catalog does not list those MHV-68 genes, and this browser does not overlay them.

Current trio JSON `BDLF2.json`: `fit` is null; one EBV chain. Nested literature windows `abn` 1–169 and `abc` 213–420 record the Gore & Hutt-Fletcher 2009 antibody cuts. UniProt topology sections stay UniProt. Overlay PDBs were not rewritten.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published EBV cuts:

- UniProt P03225: topological domain 1–184 intravirion; transmembrane 185–205, signal-anchor for a type II membrane protein; topological domain 206–420 virion surface; disordered 1–21 and 64–129; N-linked glycosylation at 258, 264, 300, 304, 371, 384.
- Gore & Hutt-Fletcher 2009: predicted transmembrane domain 182–208; six potential N-linked sites in the C-terminal half; antibodies raised to residues 1–169 and 213–420. Full-length BDLF2 is a type II glycosylated envelope glycoprotein whose processing depends on coexpression with BMRF2. Cleavage products of about 29 kDa (N-terminal, unglycosylated) and a C-terminal glycosylated piece were seen. The paper discusses a possible cleavage near glycosylation sites 300 and 304 and states that this placement is an interpretation. DOI 10.1016/j.virol.2008.10.010. PMID 18995876.
- Gore 2009 also states that the BDLF2 cytoplasmic domain is 182 residues on their predicted topology. UniProt places the transmembrane helix at 185–205, which would make the N-terminal cytoplasmic stretch 1–184. Both numberings are recorded; this note does not collapse them.
- Gill et al. 2008: BDLF2/BMRF2 coexpression is sufficient to induce membrane fronds. DOI 10.1371/journal.pone.0001808. PMID 18350146.
- Loesing et al. 2009: coexpression moves BDLF2 to the Golgi and plasma membrane and produces RhoA-dependent protrusions. DOI 10.1099/vir.0.009571-0. PMID 19264620.
- Walston et al. 2023: a ΔBDLF2 recombinant infected B cells and HEK293 cells and immortalized primary B cells, but produced fewer infected cells and mostly isolated infected cells in organotypic epithelium. DOI 10.1128/jvi.01528-22. PMID 36688650.
- Johannsen et al. 2004 detected BDLF2 in purified EBV and listed it among probable tegument components. DOI 10.1073/pnas.0407320101. PMID 15534216. Gore 2009 later argued that BDLF2 is an envelope glycoprotein.
- Djavadian, Hayes & Johannsen 2018: BDLF2 transcripts were among late transcripts that did not depend on vPIC. DOI 10.1371/journal.ppat.1007114. PMID 29864140.

AlphaFold pLDDT on the local model: mean 36.2. The only island ≥ 70 is 192–201, inside the transmembrane helix. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P03225 returned no entry.

## Sections (EBV BDLF2 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| cyto | 1–184 | N-terminal cytoplasmic / intravirion domain | uniprot |
| abn | 1–169 | N-terminal antibody window | literature |
| tm | 185–205 | Type II signal-anchor | uniprot |
| lumen | 206–420 | Virion-surface ectodomain | uniprot |
| abc | 213–420 | C-terminal antibody window | literature |
| roy365 | 365–392 | Roy 2026 28-mer 365–392 | literature |
| roy379 | 379–406 | Roy 2026 28-mer 379–406 | literature |
| roy393 | 393–420 | Roy 2026 28-mer 393–420 | literature |
| gly1 | 258–264 | N-linked sites 258 and 264 | uniprot |
| gly2 | 300–304 | N-linked sites 300 and 304 | uniprot |

### cyto 1–184 — N-terminal cytoplasmic / intravirion domain

function: UniProt places the intravirion topological domain at 1–184 and states that plasma-membrane remodeling is mediated by the cytoplasmic tail, citing Gill 2008. Gore et al. 2009 raised an N-terminal antibody to residues 1–169 and describe the cytoplasmic domain as long and proline-rich. UniProt marks disordered stretches 1–21 and 64–129.

homologNote: No catalog homolog. MHV-68 gp48 is an analog note only.

### abn 1–169 — N-terminal antibody window

function: Gore & Hutt-Fletcher 2009 raised αBDLF2-N to GST fused to residues 1–169, flanking the predicted transmembrane domain. No point mutant of 1–169 was recorded.

homologNote: No catalog homolog. MHV-68 gp48 is an analog note only.

### tm 185–205 — Type II signal-anchor

function: UniProt transmembrane helix 185–205, signal-anchor for a type II membrane protein. Gore et al. 2009 predicted 182–208 and then showed type II envelope topology experimentally.

homologNote: No homolog window.

### lumen 206–420 — Virion-surface ectodomain

function: UniProt virion-surface domain 206–420. Gore et al. 2009: the C-terminal half carries N-linked sugars; authentic processing and surface transport require BMRF2. Walston et al. 2023: loss of BDLF2 restricts spread in stratified epithelium.

homologNote: No homolog window.

### abc 213–420 — C-terminal antibody window

function: Gore & Hutt-Fletcher 2009 raised αBDLF2-C to GST fused to residues 213–420, flanking the predicted transmembrane domain. The carboxyterminal antibody also reacted with a cellular protein. No point mutant of 213–420 was recorded.

homologNote: No homolog window.


### Nested Roy 28-mers

Roy et al. 2026 Table S2 printed three BDLF2 28-mers and no residue numbers. Catalog positions are unique sequence matches.

| id | EBV | catalog sequence |
| --- | --- | --- |
| roy365 | 365–392 | RPSLVTNCTAPLKTSVKGPNWSGAAGGM |
| roy379 | 379–406 | SVKGPNWSGAAGGMKRKQCRVDRLTDRS |
| roy393 | 393–420 | KRKQCRVDRLTDRSFPAYLEEVMYVMVQ |

### gly1 258–264 — N-linked sites 258 and 264

function: UniProt N-linked glycosylation at Asn258 and Asn264. Gore et al. 2009 list these among six potential N-linked sites and suggest, as an interpretation of cleavage data, that sites 258 and 264 may be inaccessible.

homologNote: No homolog window.

### gly2 300–304 — N-linked sites 300 and 304

function: UniProt N-linked glycosylation at Asn300 and Asn304. Gore et al. 2009 discuss a possible cleavage near these sites. That cleavage coordinate was not mapped to a single peptide bond in the text read here.

homologNote: No homolog window.

## Gaps

- UniProt TM 185–205 and Gore predicted TM 182–208 differ.
- Johannsen 2004 called BDLF2 tegument; Gore 2009 called it envelope.
- No experimental structure.

## Citations

- Johannsen et al. 2004. Proteins of purified Epstein-Barr virus. Proc Natl Acad Sci USA 101:16286–16291. DOI 10.1073/pnas.0407320101. PMID 15534216.
- Gill et al. 2008. A gamma-herpesvirus glycoprotein complex manipulates actin to promote viral spread. PLoS One 3:e1808. DOI 10.1371/journal.pone.0001808. PMID 18350146.
- Gore & Hutt-Fletcher 2009. The BDLF2 protein of Epstein-Barr virus is a type II glycosylated envelope protein whose processing is dependent on coexpression with the BMRF2 protein. Virology 383:162–167. DOI 10.1016/j.virol.2008.10.010. PMID 18995876.
- Loesing et al. 2009. Epstein-Barr virus BDLF2-BMRF2 complex affects cellular morphology. J Gen Virol 90:1440–1449. DOI 10.1099/vir.0.009571-0. PMID 19264620.
- Djavadian et al. 2018. CAGE-seq analysis of Epstein-Barr virus lytic gene transcription. PLoS Pathog 14:e1007114. DOI 10.1371/journal.ppat.1007114. PMID 29864140.
- Walston et al. 2023. The Epstein-Barr virus glycoprotein BDLF2 is essential for efficient viral spread in stratified epithelium. J Virol 97:e01528-22. DOI 10.1128/jvi.01528-22. PMID 36688650.
- Roy et al. 2026. Med 7:100925. DOI 10.1016/j.medj.2025.100925. PMID 41260224.
