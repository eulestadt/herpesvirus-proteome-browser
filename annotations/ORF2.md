# KSHV ORF2 — dihydrofolate reductase

Priority chain: KSHV GK18 ORF2, UniProt Q2HRC6, 210 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF2`. `homologSource` is null.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is KSHV-priority. Human DHFR is a cellular analog only and is not overlaid.

Numbering: residue numbers below are Q2HRC6 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF2 | Q2HRC6 | GK18 | 210 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: human DHFR. Cinquina et al. 2000 report 50% identity / 66% similarity to human DHFR and a 23-aa C-terminal tail that other DHFRs lack. That comparison is not a herpesvirus ortholog edge.

Why the call is none:

- Catalog lists no EBV or HSV-1 partner.
- Russo et al. 1996 identify ORF2 as a DHFR homolog in the KSHV genome sequence.
- Cinquina et al. 2000: KSHV is the first human virus known to encode DHFR.

Current trio JSON `ORF2.json`: one KSHV chain. Pipeline `fit.core` is `[3, 185]` with note “No shared globular core — models are not overlaid.” That window overlaps the UniProt DHFR domain and is not a published experimental cut. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

- UniProt Q2HRC6: DHFR domain 4–184. Recommended name remains “Putative Dihydrofolate reductase”; protein existence is inferred from homology. The catalytic measurements below are from Cinquina et al. 2000 on purified KSHV-DHFR, not from a Q2HRC6 crystal.
- Cinquina et al. 2000: 210-aa protein; only the first 187 residues align with other DHFRs; the 23-aa C-terminal tail is unrelated to known DHFR sequence. A 23-aa C-terminal truncation mutant remained catalytically active.
- Cinquina et al. 2000: KSHV-DHFR has Asp at residue 31, where human DHFR has Glu. The paper discusses this as the residue implicated in proton transfer in other DHFRs and cites human E31D work; no KSHV D31 mutant is reported.

Recommended overlay core for a later rebuild: none. UniProt 4–184 or Cinquina 1–187 is a single-chain ordered body with no herpesvirus homolog to fit.

## Ligands

No experimental KSHV ORF2 complex was found on RCSB for Q2HRC6. Do not seat methotrexate, NADPH, or dihydrofolate from a human or bacterial DHFR crystal.

Cinquina et al. 2000 measured inhibition of purified KSHV-DHFR by methotrexate (Ki 200 pM), aminopterin, pyrimethamine, trimethoprim, and piritrexim. Those are assay ligands, not crystal poses.

## Sections (KSHV ORF2 numbering, Q2HRC6)

Ranges are inclusive on Q2HRC6. Homolog windows: none.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ncap | 1–3 | Extreme N-terminus before the DHFR domain | predicted |
| dhfr | 4–184 | DHFR domain | uniprot |
| d31 | 31 | Asp31 discussed as the proton-transfer position | literature |
| align | 185–187 | Last residues that align with other DHFRs | literature |
| ctail | 188–210 | KSHV-specific 23-aa C-terminal tail | literature |

### ncap 1–3 — Extreme N-terminus before the DHFR domain

function: UniProt DHFR domain starts at residue 4. Sequence MDP. No published point mutant of 1–3 was read here.

homologNote: No homolog window. Confidence `predicted`.

### dhfr 4–184 — DHFR domain

function: UniProt domain 4–184. Cinquina et al. 2000: purified KSHV-DHFR reduces dihydrofolate to tetrahydrofolate and oxidizes NADPH; Km for FH2 2.4 µM versus 390 nM for recombinant human DHFR; Km for NADPH about 1 µM for both enzymes; kcat about half the human enzyme. The viral enzyme lacked slow hysteresis and showed dual pH optima at 4.5 and 8, which the paper treats as vertebrate-like kinetics. Epitope-tagged KSHV-DHFR localized to the nucleus of transfected cells. DHFR activity was not essential for viral replication in cultured PEL cells.

homologNote: No homolog window. Human DHFR kinetics in Cinquina 2000 are analog measurements.

### d31 31 — Asp31 discussed as the proton-transfer position

function: Q2HRC6 residue 31 is Asp. Cinquina et al. 2000: KSHV-DHFR has D at this position, whereas human DHFR has E; the paper notes human E31D raises Km for FH2 and NADPH. No published KSHV D31A or D31E mutant was read here.

homologNote: No homolog window.

### align 185–187 — Last residues that align with other DHFRs

function: Cinquina et al. 2000: only the first 187 residues of KSHV-DHFR align with other DHFRs. Residues 185–187 sit after the UniProt domain end at 184 and before the 23-aa tail.

homologNote: No homolog window.

### ctail 188–210 — KSHV-specific 23-aa C-terminal tail

function: Cinquina et al. 2000: the 23-aa C-terminal tail is unrelated to known DHFR sequence; its function, if any, is unknown. A truncation mutant lacking this tail remained catalytically active, with Km and kcat close to the full-length viral enzyme. Q2HRC6 188–210 is `LERPRPATPPFSETS` plus the preceding residues of that tail window; the paper’s 23-aa count is 188–210 on a 210-aa chain.

homologNote: No homolog window.

## Whole-protein KSHV function

ORF2 encodes a catalytically active DHFR (Cinquina et al. 2000). It is expressed as an early lytic gene in PEL lines, appears 6–24 h after chemical induction, and localizes to the nucleus when epitope-tagged. Activity is dispensable for replication in cultured PEL cells. Cinquina et al. 2000 propose that viral DHFR may supply reduced folate in infected cells with little endogenous enzyme; that is a hypothesis, not a measured in-vivo requirement. Curreli et al. 2002 discuss methotrexate downregulation of ORF50/RTA; that paper is about drug effect on reactivation, not an ORF2 active-site map.

## Gaps

- UniProt still labels the protein putative and inferred from homology, despite the Cinquina 2000 enzyme paper.
- No KSHV ORF2 crystal or NMR structure was found.
- No published KSHV D31 mutant.
- Pipeline `fit.core` is `[3, 185]`. Models are not overlaid. That window is not a paper cut.
- This file does not rewrite `public/data/trios/ORF2.json`.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Cinquina, Grogan, Sun, Lin, Beardsley & Miller 2000. Dihydrofolate reductase from Kaposi's sarcoma-associated herpesvirus. Virology 268:201–217. DOI 10.1006/viro.1999.0165. PMID 10683342.
- Curreli et al. 2002. Transcriptional downregulation of ORF50/Rta by methotrexate inhibits the switch of Kaposi's sarcoma-associated herpesvirus/human herpesvirus 8 from latency to lytic replication. J Virol 76:5208–5219. DOI 10.1128/jvi.76.10.5208-5219.2002.
- Russo et al. 1996. Nucleotide sequence of the Kaposi sarcoma-associated herpesvirus (HHV8). Proc Natl Acad Sci USA 93:14862–14867. DOI 10.1073/pnas.93.25.14862.
