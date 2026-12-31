# EBV LMP1 literature annotation

Priority chain: EBV B95-8 LMP1 / BNLF1, UniProt P03230, 386 aa (sequence version 1).
Homolog call: **none**. KSHV K1 and K15 are signaling analogs only. They are not sequence orthologs of LMP1 and are not overlaid in this browser.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. KSHV analog notes are labeled as not superimposed.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | LMP1 | P03230 | B95-8 | 386 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges:

- KSHV K1 (UniProt Q2HRD5) is an ITAM-bearing type I membrane protein. Lagunoff et al. 1999 treat K1 as a KSHV signaling protein at the genome position of HVS STP, not as an LMP1 ortholog. **Not superimposed.**
- KSHV K15 (UniProt Q9QR69) was described by Glenn et al. 1999 as a spliced gene with similarities to EBV LMP1 and LMP2A. Similarity language is not a reciprocal ortholog call. **Not superimposed.**

Why the call is none:

- Catalog `homologs` for LMP1 lists only `ebv: LMP1`. `homologSource` is null.
- UniProt P03230 similarity line: herpesviridae LMP-1 family. No KSHV or HSV-1 accession is attached.
- Spec §7.2: unique genes ship with one chain.

Current trio JSON `LMP1.json`: `fit` is null; one EBV chain; UniProt-seeded transmembrane and CTAR sections with empty function text. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on B95-8 LMP1 (P03230 numbering):

- UniProt P03230 topology: cytoplasmic 1–23; TM 24–44, 52–72, 76–96, 107–127, 140–160, 164–184; extracellular 45–51, 97–106, 161–163; cytoplasmic 73–75, 128–139, 185–386. These TM bounds are UniProt features, not a crystal chain break.
- Huen, Henderson, Croom-Carter & Rowe 1995: CTAR1 residues 194–232; CTAR2 residues 351–386. Cytosolic N-terminus not essential in the human-cell assays. PMID 7845680. No DOI on the PubMed record.
- Izumi & Kieff 1997: TES1 is the membrane-proximal 45 residues of the cytoplasmic tail; TES2 / CTAR2 includes codons 355–386; last three residues YYD (384–386). YYD to ID abolishes TRADD binding. DOI 10.1073/pnas.94.23.12592
- Yasui et al. 2004: FWLY 38–41 in TM1 is required for intermolecular association, raft localization, TRAF3 engagement, and NF-κB activation. DOI 10.1073/pnas.2237224100
- Soni et al. 2006: TM1–2 FWLY mediates interaction with TM3–6; TM3 W98 contributes to that interaction. DOI 10.1128/jvi.01214-06
- Huang et al. 2024: cryo-EM of the transmembrane assembly. Modeled chain is UniProt P0C741 residues 24–185, not the B95-8 P03230 sequence. DOI 10.1016/j.cell.2024.06.021

Recommended overlay core for a later rebuild: none. The ordered island in the cryo-EM maps is the six-TM bundle. That island has no herpesvirus homolog to fit.

## Ligands

Experimental complexes only. Do not seat a docked pose.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1CZY | X-ray 2.00 Å | LMP1 peptide on TRAF2 | Ye 1999. UniProt P03230 map 204–210. Peptide complex, not a full-chain ligand. |
| 1ZMS | X-ray 2.80 Å | LMP1 peptide on TRAF3 | Wu 2005. RCSB maps UniProt P13198 (Raji) 203–210, not P03230. P03230 and P13198 differ at several positions; peptide window 203–210 is HPQQATDD on P03230. |
| 8XH6 | cryo-EM 3.52 Å | none | Huang 2024 dimer. UniProt P0C741 map 24–185. Cytoplasmic tails not in the model. |
| 8XH7 | cryo-EM 3.52 Å | none | Huang 2024 filamentous oligomer. Same P0C741 map 24–185. |

No small-molecule ligand is present in these entries. Host TRAF proteins are partners, not viral ligand toggles.

## Sections (EBV LMP1 numbering)

Ranges are inclusive on P03230. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| ncyto | 1–23 | Cytoplasmic N-terminus | literature |
| tm1 | 24–44 | Transmembrane helix 1 | literature |
| fwly | 38–41 | FWLY oligomerization motif (nested in tm1) | literature |
| loop1 | 45–51 | First extracellular loop | literature |
| tm2 | 52–72 | Transmembrane helix 2 | literature |
| iloop1 | 73–75 | First cytoplasmic loop | literature |
| tm3 | 76–96 | Transmembrane helix 3 | literature |
| w98 | 98 | TM3 W98 (nested near tm3/loop2) | literature |
| loop2 | 97–106 | Second extracellular loop | literature |
| tm4 | 107–127 | Transmembrane helix 4 | literature |
| iloop2 | 128–139 | Second cytoplasmic loop | literature |
| tm5 | 140–160 | Transmembrane helix 5 | literature |
| loop3 | 161–163 | Third extracellular loop | literature |
| tm6 | 164–184 | Transmembrane helix 6 | literature |
| jxm | 185–193 | Juxtamembrane cytoplasmic start | uniprot |
| ctar1 | 194–232 | CTAR1 / TES1 | literature |
| pxqxt | 204–208 | TRAF-binding PQQAT (nested in ctar1) | literature |
| mid | 233–350 | Cytoplasmic linker between CTAR1 and CTAR2 | literature |
| ctar3 | 275–330 | CTAR3 / Ubc9 window (nested in mid) | literature |
| ctar2 | 351–386 | CTAR2 / TES2 | literature |
| yyd | 384–386 | C-terminal YYD (nested in ctar2) | literature |

### ncyto 1–23 — Cytoplasmic N-terminus

function: UniProt topological domain 1–23, cytoplasmic. Huen et al. 1995: the cytosolic N-terminus is not essential for NF-κB activation or CD54/CD40 induction in the human cell types they tested. Aviel et al. 2000: LMP1 is ubiquitinated on the N-terminal residue and degraded by the proteasome. DOI 10.1074/jbc.m002052200

homologNote: No homolog window.

### tm1 24–44 — Transmembrane helix 1

function: UniProt TM 24–44. Yasui et al. 2004 place FWLY at 38–41 inside this helix. Huang et al. 2024 models begin at residue 24 of the related P0C741 chain.

homologNote: No homolog window.

### fwly 38–41 — FWLY oligomerization motif (nested)

function: Sequence FWLY. Yasui et al. 2004: alanine replacement AALA(38–41) blocks raft partitioning, intermolecular association, TRAF3 engagement, NF-κB activation, and TRAF1 induction. Soni et al. 2006: TM1–2 FWLY is required for TM1–2 to drive TM3–6-mediated NF-κB activation.

homologNote: No homolog window. Do not transfer FWLY onto K1 or K15.

### loop1 45–51 — First extracellular loop

function: UniProt extracellular topological domain 45–51. No published point mutant of a named residue in 45–51 was read in this pass.

homologNote: No homolog window.

### tm2 52–72 — Transmembrane helix 2

function: UniProt TM 52–72. Yasui et al. 2004 assayed TM1–2 as a pair; they did not assign a separate TM2 point mutant in the abstract used here.

homologNote: No homolog window.

### iloop1 73–75 — First cytoplasmic loop

function: UniProt cytoplasmic topological domain 73–75. Huen et al. 1995: intracytosolic loops are dispensable for NF-κB activation and influence CD54 and CD40 induction.

homologNote: No homolog window.

### tm3 76–96 — Transmembrane helix 3

function: UniProt TM 76–96. Huen et al. 1995: TM3 and TM4 are dispensable for NF-κB activation and influence CD54 and CD40 induction. Soni et al. 2006 implicate TM3 W98 in the FWLY-dependent interaction; W98 sits immediately after this UniProt TM bound.

homologNote: No homolog window.

### w98 98 — TM3 W98 (nested)

function: Soni et al. 2006: TM3 W98 is important for TM1–2ΔC induction of TM3–6-mediated NF-κB activation and for association. Nested at the TM3 / loop2 boundary on UniProt numbering.

homologNote: No homolog window.

### loop2 97–106 — Second extracellular loop

function: UniProt extracellular topological domain 97–106. Holds W98 at the N-edge of this window.

homologNote: No homolog window.

### tm4 107–127 — Transmembrane helix 4

function: UniProt TM 107–127. Same Huen 1995 TM3/TM4 statement as tm3.

homologNote: No homolog window.

### iloop2 128–139 — Second cytoplasmic loop

function: UniProt cytoplasmic topological domain 128–139. Same Huen 1995 loop statement as iloop1.

homologNote: No homolog window.

### tm5 140–160 — Transmembrane helix 5

function: UniProt TM 140–160. Soni et al. 2006: FWLY effects depend in part on a residue or residues in TM5 and TM6; they did not name a single TM5 residue in the abstract used here.

homologNote: No homolog window.

### loop3 161–163 — Third extracellular loop

function: UniProt extracellular topological domain 161–163. No published point mutant was read here.

homologNote: No homolog window.

### tm6 164–184 — Transmembrane helix 6

function: UniProt TM 164–184. Huang et al. 2024 P0C741 models end at residue 185 of that accession.

homologNote: No homolog window.

### jxm 185–193 — Juxtamembrane cytoplasmic start

function: UniProt cytoplasmic domain begins at 185. Huen CTAR1 starts at 194. No published point mutant of 185–193 was read here.

homologNote: No homolog window.

### ctar1 194–232 — CTAR1 / TES1

function: Huen et al. 1995: CTAR1 residues 194–232. UniProt region CTAR1 194–232. Izumi & Kieff 1997: TES1, the membrane-proximal 45 residues of the cytoplasmic tail, engages TRAFs and is sufficient for initial B-cell proliferation. Deletion of 185–211 abolishes TRAF3 interaction in the later Izumi/Kieff TRADD/RIP paper cited from PMC. Wan et al. 2006: BS69 / ZMYND11 is an adaptor in the LMP1 JNK pathway. DOI 10.1128/mcb.26.2.448-456.2006

homologNote: No homolog window. K15 TRAF-like motifs are K15 residues, not this CTAR1 window.

### pxqxt 204–208 — TRAF-binding PQQAT (nested)

function: Sequence PQQAT on P03230. UniProt motif 204–208, interaction with host TRAF proteins. Ye et al. 1999 crystal of an LMP1 peptide on TRAF2 (PDB 1CZY). Wu et al. 2005: PQQAT binds the TRAF3 crevice used by CD40; Asp210 makes a contact not seen in the CD40–TRAF3 complex (PDB 1ZMS, Raji peptide). Greenfeld et al. 2015: TRAF1 coordinates polyubiquitin signaling from LMP1. DOI 10.1371/journal.ppat.1004890

homologNote: No homolog window.

### mid 233–350 — Cytoplasmic linker between CTAR1 and CTAR2

function: No published point mutant names a residue across the whole 233–350 window in the papers read here. Holds CTAR1 relative to CTAR2. UniProt disordered region 194–386 covers this linker. UniProt chain feature p25 is 242–386. Moorthy & Thorley-Lawson 1990 describe proteolytic processing of p63/LMP. DOI 10.1128/jvi.64.2.829-837.1990

homologNote: No homolog window.

### ctar3 275–330 — CTAR3 / Ubc9 window (nested)

function: Bentz, Whitehurst & Pagano 2011: CTAR3 contributes to LMP1-mediated migration through interaction with Ubc9 / UBE2I. DOI 10.1128/jvi.05035-11. The 275–330 bounds used here follow that paper’s CTAR3 assignment as cited in later reviews; this pass did not re-extract a residue table from the PDF. Confidence stays `literature` for the named interaction and is weaker for the exact 275–330 edges.

homologNote: No homolog window.

### ctar2 351–386 — CTAR2 / TES2

function: Huen et al. 1995: CTAR2 residues 351–386; generally more important than CTAR1 for NF-κB in their assays. UniProt CTAR2 351–386. Izumi & Kieff 1997: TES2 bait 355–386 binds TRADD.

homologNote: No homolog window.

### yyd 384–386 — C-terminal YYD (nested)

function: Sequence YYD. Izumi & Kieff 1997: mutation of the two tyrosines to isoleucine cripples TRADD binding, NF-κB activation, and long-term LCL outgrowth; YYD to FFD remains functional. Nested inside CTAR2.

homologNote: No homolog window.

## Whole-protein EBV function

LMP1 is the EBV latent membrane protein that acts as a constitutively active TNFR / CD40-like receptor (Gires et al. 1997; Wu et al. 2005). Six transmembrane helices drive aggregation; CTAR1 recruits TRAFs through PQQAT; CTAR2 recruits TRADD through the C-terminal YYD. Signaling activates NF-κB and supports B-cell growth transformation (Huen et al. 1995; Izumi & Kieff 1997). LMP1 also engages IRF7, TYK2, and UBE2I in the UniProt-cited papers (Song et al. 2008; Geiger & Martin 2006; Bentz et al. 2011).

## Gaps

- Homolog call is none. K1 and K15 analog language is recorded and not used as an overlay edge.
- Huen 1995 has PMID 7845680 and no DOI on the PubMed record. Do not invent a DOI.
- Cryo-EM 8XH6 / 8XH7 map to UniProt P0C741 (366 aa), not B95-8 P03230 (386 aa). Do not treat those coordinates as the catalog chain without a sequence check.
- 1ZMS maps to Raji UniProt P13198. P03230 differs from P13198 at multiple residues.
- CTAR3 275–330 edges were not re-extracted from the Bentz 2011 PDF in this pass.
- UniProt TM bounds are database topology, not a published protease cut.
- Current trio JSON sections are UniProt seeds with empty function text. This file does not rewrite `public/data/trios/LMP1.json`.
- Huang 2024 interface residue numbers were not extracted from the paper figures in this pass.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year, except where noted.

- Aviel, Winberg, Massucci & Ciechanover 2000. J Biol Chem. DOI 10.1074/jbc.m002052200. PMID 10807912.
- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Bentz, Whitehurst & Pagano 2011. J Virol. DOI 10.1128/jvi.05035-11. PMID 21795333.
- Bentz, Shackelford & Pagano 2012. J Virol. DOI 10.1128/jvi.01407-12. PMID 22951831.
- Ersing, Bernhardt & Gewurz 2013. Viruses 5:1587–. DOI 10.3390/v5061587. PMID 23793113.
- Fennewald, van Santen & Kieff 1984. J Virol 51:411–419. DOI 10.1128/jvi.51.2.411-419.1984. PMID 6086953.
- Geiger & Martin 2006. J Virol. DOI 10.1128/jvi.01570-06. PMID 16987978.
- Gires et al. 1997. EMBO J 16:6131–. DOI 10.1093/emboj/16.20.6131.
- Glenn et al. 1999. J Virol 73:6953–6963. DOI 10.1128/jvi.73.8.6953-6963.1999. PMID 10400794. Analog note only.
- Greenfeld et al. 2015. PLoS Pathog 11:e1004890. DOI 10.1371/journal.ppat.1004890. PMID 25996949.
- Huang et al. 2024. Cell 187:4996–5009. DOI 10.1016/j.cell.2024.06.021. PMID 38996527. PDB 8XH6, 8XH7.
- Huen, Henderson, Croom-Carter & Rowe 1995. Oncogene 10:549–560. PMID 7845680. No DOI on the PubMed record.
- Ikeda et al. 2009. FEBS Lett. DOI 10.1016/j.febslet.2009.04.022. PMID 19379743.
- Ikeda et al. 2010. FEBS Lett. DOI 10.1016/j.febslet.2010.01.060. PMID 20138174.
- Izumi & Kieff 1997. Proc Natl Acad Sci USA 94:12592–12597. DOI 10.1073/pnas.94.23.12592. PMID 9356494.
- Lagunoff, Majeti, Weiss & Ganem 1999. Proc Natl Acad Sci USA 96:5704–5709. DOI 10.1073/pnas.96.10.5704. PMID 10318948. Analog note only.
- Moorthy & Thorley-Lawson 1990. J Virol 64:829–837. DOI 10.1128/jvi.64.2.829-837.1990. PMID 2153246.
- Salahuddin et al. 2019. Sci Rep. DOI 10.1038/s41598-018-36312-4. PMID 30659232.
- Song et al. 2008. Proc Natl Acad Sci USA. DOI 10.1073/pnas.0809933105. PMID 19017798.
- Soni et al. 2006. J Virol. DOI 10.1128/jvi.01214-06.
- Wan et al. 2006. Mol Cell Biol 26:448–456. DOI 10.1128/mcb.26.2.448-456.2006. PMID 16382137.
- Wu et al. 2005. J Biol Chem. DOI 10.1074/jbc.M502511200. PMID 16009714. PDB 1ZMS.
- Kaykas, Worringer & Sugden 2002. J Virol 76:11551–11560. DOI 10.1128/jvi.76.22.11551-11560.2002.
- Liebowitz & Kieff 1992. J Virol 66:4612–4616. DOI 10.1128/jvi.66.7.4612-4616.1992.
- Yasui et al. 2004. Proc Natl Acad Sci USA. DOI 10.1073/pnas.2237224100.
- Ye et al. 1999. Mol Cell. DOI 10.1016/S1097-2765(00)80334-2. PMID 10518213. PDB 1CZY.

PDB DOIs: 10.2210/pdb1CZY/pdb; 10.2210/pdb1ZMS/pdb; 10.2210/pdb8XH6/pdb; 10.2210/pdb8XH7/pdb.
