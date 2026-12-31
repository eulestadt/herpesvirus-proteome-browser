# EBV BKRF2 / gL literature annotation

Priority chain: EBV B95-8 BKRF2 / envelope glycoprotein L, UniProt P03212, 137 aa.
Homologs: KSHV GK18 ORF47 / gL, UniProt F5HDB7, 167 aa; HSV-1 strain 17 UL1 / gL, UniProt P10185, 224 aa.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.

## Homolog call

Reciprocal glycoprotein L orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BKRF2 (gL) | P03212 | B95-8 | 137 |
| KSHV | ORF47 (gL) | F5HDB7 | GK18 | 167 |
| HSV-1 | UL1 (gL) | P10185 | 17 | 224 |

Sources for the pairing:

- Catalog `homologs` for BKRF2 lists `ebv: BKRF2`, `kshv: ORF47`, `hsv: UL1`. `homologSource`: UniProt recommended name identity: envelope glycoprotein l.
- ViralZone glycoprotein table: gL is UL1 (HHV-1) · BKRF2 (EBV) · ORF47 (KSHV), function “Fusion (gH chaperone)”, conservation “All”. https://viralzone.expasy.org/5816
- Li et al. 1995: BKRF2 product gp25 is the EBV gL homolog and a positional homolog of HSV UL1. DOI 10.1128/jvi.69.7.3987-3994.1995
- Li et al. 1997: EBV gL and VZV gL share chaperone function despite low sequence homology. DOI 10.1128/jvi.71.2.1667-1670.1997

Pairwise identity / similarity on `pipeline/work/BKRF2/msa.afa` (ungapped columns; BLOSUM62 > 0):

- EBV–KSHV: 28.3% id / 48.8% sim, n=127
- EBV–HSV-1: 30.5% id / 40.0% sim, n=105
- KSHV–HSV-1: 20.9% id / 31.8% sim, n=129

Catalog `hasCore` is false for the EBV BKRF2 record and true for the HSV UL1 record. Current `BKRF2` fit is null: “No shared globular core — models are not overlaid.” This pass does not rewrite that fit or any PDB.

## Published domain / core cut

- Li et al. 1995: gL is required for gH transport to the cell surface and for the E1D1 epitope on the gH complex.
- Matsuura et al. 2010: EBV gH/gL crystal 3PHF. DOI 10.1073/pnas.1011806108. Modeled gL Cα on chain B: 24–131.
- UniProt P03212: signal 1–22; chain 23–137; gH interaction 23–128; disulfides 28–56 and 29–79.
- Su et al. 2020: EBV gH/gL binds EphA2 (PDB 7CZE). DOI 10.1038/s41467-020-19617-9
- Sathiyamoorthy et al. 2016: gH/gL/gp42 tropism structures. DOI 10.1038/ncomms13557

Recommended overlay core for a later rebuild: EBV gL 24–131, the 3PHF modeled body, labeled experimental. Current fit is null. Catalog `hasCore` disagreement between BKRF2 and UL1 should be resolved before overlay.

## Ligands

No small-molecule ligand of free gL. Experimental complexes:

| PDB | Method | Partners | Notes |
| --- | --- | --- | --- |
| 3PHF | X-ray 3.58 Å | gH | gL UniProt 24–131. Matsuura 2010. No non-polymer ligand. |
| 5T1D | X-ray 3.10 Å | gH, gp42, E1D1 | gL P03212 24–135. gp42 chain is P0C6Z5. |
| 5W0K | X-ray 3.10 Å | gH, gp42 N-domain, CL40 | gL P03212. |
| 7CZE | X-ray 3.00 Å | gH, EphA2; NAG | Su 2020. |
| 7S07 / 7S1B | X-ray | gH, gp42, Fabs; NAG | Chen 2022. |
| 7YP1 | cryo-EM 3.54 Å | gH, 10E4 Fab | gL UniProt 40–127. Hong 2023. |
| 8TNN / 8TNT | X-ray | gH, gp42, Fabs; NAG | Bu 2024. |
| 6C5V | EM 4.8 Å | gH, gp42, AMMO1; NAG | gL chain is Q1HVF6, not P03212. |

NAG is an experimental glycan on several complexes. gH, gp42, EphA2, and Fabs are protein partners.

HSV-1 strain 17 UL1 / P10185 has no RCSB hit and no PDBe mapping. HSV-2 gH/gL crystal 3M1C maps to HSV-2 gL P28278, not P10185 (Chowdary et al. 2010, DOI 10.1038/nsmb.1837). Do not seat 3M1C as an HSV-1 strain 17 structure.

KSHV gL: 7B7N (EphA2 complex, Light et al. 2021) and 9Z3Q (Fab complex, Wan et al. 2026), both F5HDB7.

## Sections (EBV gL numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–22 | Signal peptide | uniprot |
| nchain | 23–27 | Mature chain before the first disulfide | literature |
| cys | 28–29 | Adjacent cysteines C28 and C29 | literature |
| ss1 | 28–56 | Disulfide C28–C56 span | literature |
| body | 30–78 | gH-binding body between disulfides | literature |
| ss2 | 29–79 | Disulfide C29–C79 | literature |
| chelix | 80–128 | C-terminal gH-interaction remainder | literature |
| ctail | 129–137 | C-terminal tail after the UniProt gH window | predicted |

### signal 1–22 — Signal peptide

function: UniProt signal 1–22. Li et al. 1995: BKRF2 encodes gp25. No point mutant in the signal was read here.

homologNote: MSA pairs EBV 1–22 with KSHV 1–20 and HSV 1–105. The HSV span is an alignment artifact of the longer UL1 chain. UniProt P10185 signal is 1–19; F5HDB7 signal is 1–20. Do not treat HSV 1–105 as the signal peptide.

### nchain 23–27 — Mature chain before the first disulfide

function: UniProt mature chain starts at 23. 3PHF modeled gL starts at 24. Sequence WAYPC begins at 23.

homologNote: MSA pairs EBV 23–28 with KSHV 21–26 and HSV 106–111. HSV numbering is not interchangeable with EBV 23–28.

### cys 28–29 — Adjacent cysteines C28 and C29

function: UniProt disulfides C28–C56 and C29–C79. Matsuura et al. 2010 EBV gH/gL structure contains these cysteines. Sequence CCHV at 28–31.

homologNote: MSA pairs EBV C28/C29 with KSHV C26/C27. HSV partners in this MSA column are A111/F112, not the UniProt HSV disulfides C44–C76 and C149–C160. The MSA does not place the EBV CC pair on the HSV cysteines. Do not copy EBV disulfide numbers onto UL1.

### ss1 28–56 — Disulfide C28–C56 span

function: UniProt disulfide 28–56. Nested with the cysteine section. Matsuura et al. 2010: 3PHF models every residue in 28–56 and observes the C28–C56 disulfide.

homologNote: MSA pairs EBV C56 with KSHV C54 and HSV L133. Cysteine is not conserved at the HSV partner.

### body 30–78 — gH-binding body between disulfides

function: UniProt region 23–128 interaction with gH. Li et al. 1995: gL coexpression is required for gH surface transport. 3PHF shows gL folded against gH. No EBV gL point-mutant series was read in this pass.

homologNote: MSA pairs EBV 29–79 with KSHV 27–74 and HSV 112–149.

### ss2 29–79 — Disulfide C29–C79

function: UniProt disulfide 29–79. Sequence C79 is conserved in the KSHV MSA partner C74 and the HSV partner C149. Matsuura et al. 2010: 3PHF models every residue in 29–79 and observes the C29–C79 disulfide.

homologNote: MSA pairs EBV C79 with KSHV C74 and HSV C149. UniProt P10185 disulfide 149–160. That HSV disulfide is HSV numbering.

### chelix 80–128 — C-terminal gH-interaction remainder

function: UniProt gH interaction continues through 128. 3PHF modeled Cα ends at 131. Matsuura et al. 2010: 3PHF models every residue in 80–128. That paper is the EBV gH/gL crystal.

homologNote: MSA pairs EBV 80–128 with KSHV 75–140 and HSV 150–205.

### ctail 129–137 — C-terminal tail after the UniProt gH window

function: UniProt chain ends at 137. 5T1D and 5W0K include gL through 135 or 137. No published point mutant of 129–137 was read here. Confidence `predicted` for the cut after the UniProt gH window.

homologNote: MSA pairs EBV 129–137 with KSHV 141–167. HSV 206–224 has no EBV pair at the last EBV residue. UniProt F5HDB7 disordered 142–167; P10185 disordered 161–224.

## Whole-protein EBV function

EBV gL (gp25) chaperones gH to the cell surface and forms the gH/gL complex required for fusion (Li et al. 1995; Matsuura et al. 2010). gH/gL plus gp42 mediates B-cell entry; gH/gL without gp42 mediates epithelial entry (Wang et al. 1998). EBV gH/gL binds EphA2 (Su et al. 2020). UniProt FUNCTION also states that gL holds gH in an inhibited form until integrin engagement; that sentence is family-level UniProt copy and was not rewritten from an EBV integrin paper in this pass.

## Gaps

- Current fit is null; catalog `hasCore` differs between BKRF2 (false) and UL1 (true).
- No HSV-1 strain 17 gL structure. 3M1C is HSV-2.
- 6C5V gL is Q1HVF6, not P03212.
- MSA cysteine pairing to HSV is poor; UniProt disulfide lists are the safer homolog comparison.
- No EBV gL point-mutant paper was read in this pass.
- C-tail 129–137 stays predicted. 5T1D maps gL 24–135; this note does not upgrade that cut.
- ORF47 KSHV priority table is on `BKRF2.json` `segmentsByPriority.kshv`. Light et al. 2021 paper cut is gL 21–128. EBV 3PHF 24–131 is not pasted onto ORF47.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0.
- Bu et al. 2024. Immunity. DOI 10.1016/j.immuni.2024.02.008. PDB 8TNN / 8TNT.
- Chen et al. 2022. Immunity. DOI 10.1016/j.immuni.2022.10.003. PDB 7S07 / 7S1B.
- Chowdary et al. 2010. Crystal structure of the conserved herpesvirus fusion regulator complex gH–gL. Nat Struct Mol Biol. DOI 10.1038/nsmb.1837. PMID 20601960. PDB 3M1C. HSV-2 comparator only.
- Hong et al. 2023. Cell Rep Med. DOI 10.1016/j.xcrm.2023.101296. PDB 7YP1.
- Li, Turk & Hutt-Fletcher 1995. J Virol 69:3987–3994. DOI 10.1128/jvi.69.7.3987-3994.1995.
- Li et al. 1997. Chaperone functions common to nonhomologous Epstein-Barr virus gL and Varicella-Zoster virus gL proteins. J Virol. DOI 10.1128/jvi.71.2.1667-1670.1997.
- Light et al. 2021. Human herpesvirus 8 molecular mimicry of ephrin ligands facilitates cell entry and triggers EphA2 signaling. PLoS Biol. DOI 10.1371/journal.pbio.3001392. PMID 34499637. PDB 7B7N. KSHV comparator only.
- Matsuura et al. 2010. Crystal structure of the Epstein-Barr virus (EBV) glycoprotein H/glycoprotein L (gH/gL) complex. Proc Natl Acad Sci USA. DOI 10.1073/pnas.1011806108. PMID 21149717. PDB 3PHF.
- Sathiyamoorthy et al. 2016. Nat Commun. DOI 10.1038/ncomms13557. PDB 5T1D.
- Sathiyamoorthy et al. 2017. Proc Natl Acad Sci USA. DOI 10.1073/pnas.1704661114. PDB 5W0K.
- Snijder et al. 2018. Immunity. DOI 10.1016/j.immuni.2018.03.026. PDB 6C5V.
- Su et al. 2020. Molecular basis of EphA2 recognition by gHgL from gammaherpesviruses. Nat Commun. DOI 10.1038/s41467-020-19617-9. PMID 33235207. PDB 7CZE.
- Wan et al. 2026. KSHV gH/gL neutralizing antibodies. PLoS Pathog. DOI 10.1371/journal.ppat.1013772. PMID 41499715. PDB 9Z3Q. KSHV comparator only.
- Wang et al. 1998. J Virol 72:5552–5558. DOI 10.1128/jvi.72.7.5552-5558.1998.

PDB DOIs: 10.2210/pdb3PHF/pdb; 10.2210/pdb7CZE/pdb; 10.2210/pdb3M1C/pdb; 10.2210/pdb7B7N/pdb.
