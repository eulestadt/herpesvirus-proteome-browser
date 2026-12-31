# EBV BHRF1 literature annotation

Priority chain: EBV B95-8 BHRF1, UniProt P03182, 191 aa.
Homolog call: **none**. BALF1 is a second EBV Bcl-2 homolog, not a KSHV or HSV-1 overlay partner. KSHV ORF16 / KSBcl-2 is not a catalog homolog of BHRF1.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BHRF1 | P03182 | B95-8 | 191 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for BHRF1 lists only `ebv: BHRF1`. `homologSource` is null.
- Huang et al. 2003: BHRF1 is a Bcl-2 homolog. That is host-family homology. DOI 10.1016/j.jmb.2003.08.007
- Flanagan & Letai 2008 compare BH3 selectivity of BHRF1 and KSHV Bcl-2. Crossref issued year is 2007; the journal volume is 2008. That comparison is not a catalog overlay edge. DOI 10.1038/sj.cdd.4402292

Current trio JSON `BHRF1.json`: `fit.core` is `[2, 91]` with note “No shared globular core — models are not overlaid.” That window is a pLDDT island, not the published Bcl-2 fold cut. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on P03182:

- UniProt: BH1 89–109; BH2 142–157; TM 166–186; VRK2 regions 1–18 and 89–142.
- Huang et al. 2003: NMR of BHRF1 1–160 (PDB 1Q59). The unliganded groove is occluded. DOI 10.1016/j.jmb.2003.08.007
- Kvansakul et al. 2010: BHRF1 binds Bim and Bak BH3 peptides in a canonical groove; Arg100 salt-bridges Bim Asp67 or Bak Asp83; R100A abolishes Bak interaction (PDB 2XPX Bak complex). DOI 10.1371/journal.ppat.1001236. 2XPX BHRF1 chain includes an N-terminal His tag; UniProt maps chain A to 1–160.
- Desbien et al. 2009: BHRF1 blocks apoptosis by binding a limited amount of Bim. DOI 10.1073/pnas.0901036106
- Altmann & Hammerschmidt 2005: BHRF1 and BALF1 are redundant for resting-B-cell transformation. DOI 10.1371/journal.pbio.0030404
- Wyatt et al. 2023: BHRF1 binds BECN1 and downregulates autophagy (PDB 8SM5 Bid complex). DOI 10.1021/acs.biochem.3c00225

Recommended overlay core for a later rebuild: none. The ordered island is the Bcl-2 fold, approximately 1–160. That island has no KSHV or HSV-1 homolog to fit.

## Ligands

Experimental complexes only. Do not seat a docked pose. Ethanediol, nitrate, phosphate, magnesium, chloride, and ammonium in these crystals are additives.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1Q59 | NMR | none | Huang 2003. UniProt 1–160. |
| 2XPX | X-ray 2.05 Å | Bak BH3 peptide | Kvansakul 2010. |
| 7P33 | X-ray 2.79 Å | Bid BH3 peptide | Suraweera, Hinds & Kvansakul 2022. DOI 10.3390/v14102222. |
| 7P9W | X-ray 2.00 Å | Puma BH3 peptide | Same 2022 paper. |
| 8SM5 | X-ray 2.61 Å | Bid BH3 peptide | Wyatt 2023. UniProt 2–157. |

## Sections (EBV BHRF1 numbering)

Ranges are inclusive on P03182. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| vrk2n | 1–18 | N-terminal VRK2 interaction stretch | literature |
| fold | 19–88 | Bcl-2 fold before BH1 | literature |
| bh1 | 89–109 | BH1 motif | literature |
| r100 | 100 | BH3 salt-bridge Arg100 (nested in bh1) | literature |
| groove | 110–141 | Groove between BH1 and BH2 | literature |
| bh2 | 142–157 | BH2 motif | literature |
| linker | 158–165 | Linker after the NMR construct, before TM | predicted |
| tm | 166–186 | C-terminal transmembrane helix | uniprot |
| ctail | 187–191 | C-terminal tail after TM | predicted |

### vrk2n 1–18 — N-terminal VRK2 interaction stretch

function: UniProt region 1–18 interaction with host VRK2. Li et al. 2006: VRK2 binds BHRF1 and enhances protection from apoptosis. DOI 10.1099/vir.0.81953-0

homologNote: No homolog window.

### fold 19–88 — Bcl-2 fold before BH1

function: Huang et al. 2003 NMR fold. Kvansakul et al. 2010: groove formed by helices α2–α5; unliganded α3/α4 occlude the groove.

homologNote: No homolog window. Do not paste human Bcl-2 numbering onto BHRF1.

### bh1 89–109 — BH1 motif

function: UniProt BH1 89–109. Sequence starts EIFHRGDPSL. Kvansakul et al. 2010 groove includes this stretch.

homologNote: No homolog window.

### r100 100 — BH3 salt-bridge Arg100 (nested)

function: Kvansakul et al. 2010: BHRF1 R100 salt-bridges the conserved BH3 aspartate; R100A abolishes Bak interaction. P03182 residue 100 is Arg.

homologNote: No homolog window.

### groove 110–141 — Groove between BH1 and BH2

function: Holds BH1 relative to BH2. Kvansakul Bim/Bak complexes. Desbien et al. 2009 Bim sequestration is a whole-protein result.

homologNote: No homolog window.

### bh2 142–157 — BH2 motif

function: UniProt BH2 142–157. Sequence starts WSTLIEDNIPGSRRFS.

homologNote: No homolog window.

### linker 158–165 — Linker after the NMR construct, before TM

function: 1Q59 and 2XPX constructs end at 160. UniProt TM starts at 166. Residues 158–165 hold the fold relative to the TM. No published point mutant of 158–165 was read here.

homologNote: No homolog window. Confidence `predicted`.

### tm 166–186 — C-terminal transmembrane helix

function: UniProt transmembrane 166–186. Sequence LTLSLLVICSYLFISRGRH starts at 166 as LTLSLL. No published BHRF1 TM point mutant was read here.

homologNote: No homolog window. Confidence `uniprot`.

### ctail 187–191 — C-terminal tail after TM

function: UniProt chain continues to 191. Sequence SRGRH. No published point mutant of 187–191 was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein EBV function

BHRF1 is the EBV Bcl-2 homolog that sequesters BH3 ligands and blocks apoptosis (Kvansakul et al. 2010; Desbien et al. 2009). With BALF1 it is required for resting-B-cell transformation (Altmann & Hammerschmidt 2005). Bellows et al. 2002: BALF1 antagonizes BHRF1 survival activity. Wyatt et al. 2023: BHRF1 binds BECN1 and downregulates autophagy.

## Gaps

- Homolog call is none. KSHV Bcl-2 is an analog comparison only.
- Pipeline core 2–91 is a pLDDT island.
- 2XPX BHRF1 chain carries an N-terminal His tag.
- 7P33 / 7P9W: Suraweera, Hinds & Kvansakul 2022.
- Current trio JSON sections are UniProt seeds with empty function text. This file does not rewrite `public/data/trios/BHRF1.json`.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Altmann & Hammerschmidt 2005. Epstein-Barr virus provides a new paradigm: a requirement for the immediate inhibition of apoptosis. PLoS Biol 3:e404. DOI 10.1371/journal.pbio.0030404.
- Bellows et al. 2002. Epstein-Barr virus BALF1 is a BCL-2-like antagonist of the herpesvirus antiapoptotic BCL-2 proteins. J Virol 76:2469–2479. DOI 10.1128/jvi.76.5.2469-2479.2002.
- Desbien et al. 2009. The Epstein-Barr virus Bcl-2 homolog, BHRF1, blocks apoptosis by binding to a limited amount of Bim. Proc Natl Acad Sci USA 106:5663–5668. DOI 10.1073/pnas.0901036106. PMID 19293378.
- Flanagan & Letai 2008. BH3 domains define selective inhibitory interactions with BHRF-1 and KSHV BCL-2. Cell Death Differ 15:580–588. DOI 10.1038/sj.cdd.4402292. PMID 18084238. Analog comparison only.
- Huang et al. 2003. Solution structure of the BHRF1 protein from Epstein-Barr virus, a homolog of human Bcl-2. J Mol Biol 332:1123–1130. DOI 10.1016/j.jmb.2003.08.007. PMID 14499614. PDB 1Q59.
- Kvansakul et al. 2010. Structural basis for apoptosis inhibition by Epstein-Barr virus BHRF1. PLoS Pathog 6:e1001236. DOI 10.1371/journal.ppat.1001236. PMID 21203485. PDB 2XPX.
- Li et al. 2006. Human cellular protein VRK2 interacts specifically with Epstein-Barr virus BHRF1, a homologue of Bcl-2, and enhances cell survival. J Gen Virol 87:2869–2878. DOI 10.1099/vir.0.81953-0. PMID 16963744.
- Suraweera, Hinds & Kvansakul 2022. Crystal structures of Epstein-Barr virus Bcl-2 homolog BHRF1 bound to Bid and Puma BH3 motif peptides. Viruses 14:2222. DOI 10.3390/v14102222. PDB 7P33, 7P9W.
- Wyatt et al. 2023. Epstein-Barr virus encoded BCL2, BHRF1, downregulates autophagy by noncanonical binding of BECN1. Biochemistry 62:2934–2951. DOI 10.1021/acs.biochem.3c00225. PMID 37776275. PDB 8SM5.

PDB DOIs: 10.2210/pdb1Q59/pdb; 10.2210/pdb2XPX/pdb; 10.2210/pdb7P33/pdb; 10.2210/pdb7P9W/pdb; 10.2210/pdb8SM5/pdb.
