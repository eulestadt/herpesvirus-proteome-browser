# KSHV ORF73 / LANA literature annotation

Priority chain: KSHV GK18 ORF73 / LANA1, UniProt Q9QR71, 1129 aa.
Homolog call: **none**. EBV EBNA1 is a genome-maintenance analog only. LANA and EBNA1 are not sequence orthologs and are not overlaid in this browser. Do not superimpose the two ribbons.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is KSHV-priority. EBNA1 biology is cited only as an analog note and is labeled as not superimposed.

Numbering: residue numbers below are Q9QR71 / GK18 unless a paper’s 1162-aa numbering is quoted and remapped. Many LANA papers use a 1162-aa reference (UniProt Q76SB0). Pairwise alignment of Q76SB0 to Q9QR71: residues 1–51 identical; Q76SB0 912–1162 matches Q9QR71 879–1129 (offset −33). Internal repeat numbers are not interchangeable.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF73 / LANA | Q9QR71 | GK18 | 1129 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: EBV genome-maintenance analog EBNA1 (UniProt P03211, B95-8, 641 aa), **not superimposed**.

Why the call is none:

- Spec §7.2: LANA / EBNA1 are not orthologs in sequence or fold; do not overlay them.
- Catalog `homologs` for ORF73 lists only `kshv: ORF73`. `homologSource` is null.
- Garber, Shu, Hu & Renne 2001: LANA fulfills functions similar to EBNA-1 by different mechanisms; LANA represses transcription from a TR site, whereas EBNA-1 activates from oriP. DOI 10.1128/jvi.75.17.7882-7892.2001
- Domsic et al. 2013: LANA DBD dimeric core is structurally similar to EBNA1 (reported Cα RMSD 5.1 Å) despite very little sequence homology; LANA has a lysine patch opposite the DNA face that EBNA1 lacks. DOI 10.1371/journal.ppat.1003672
- Hellert et al. 2015: LANA DNA recognition of LBS1 is highly asymmetric, unlike EBNA-1. DOI 10.1073/pnas.1421804112

Those papers support an analog comparison. They do not create a reciprocal ortholog edge, and the models are not overlaid.

Current trio JSON `ORF73.json`: one KSHV chain; UniProt-seeded sections with empty function text. `fit.core` is `[619, 881]` with note “No shared globular core — models are not overlaid.” That 619–881 window is a pLDDT island inside the acidic/EQE repeats, not a published globular core. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts, remapped onto Q9QR71 where the paper used 1162-aa numbering:

- Piolot et al. 2001: chromosome-binding site aa 5–22; NLS aa 24–30. N-terminal numbering matches Q9QR71. DOI 10.1128/jvi.75.8.3948-3959.2001
- Barbera et al. 2004: alanine scan of LANA 5–22; 5GMR7, 8LRS10, and 11GRS13 eliminate chromosome association, DNA replication, and episome persistence. DOI 10.1128/jvi.78.1.294-301.2004
- Shinohara et al. 2002: deletion of N-terminal 22 aa abolishes mitotic chromosome binding and long-term episome maintenance. DOI 10.1128/jvi.76.24.12917-12924.2002
- Barbera et al. 2006: N-terminal LANA docks on the H2A–H2B acidic patch; crystal of LANA residues 1–23 on the nucleosome (PDB 1ZLA). DOI 10.1126/science.1120541
- Cherezova et al. 2011: NLS motif RKRNRSP at aa 24–30; bipartite region II discussed at 41–47. DOI 10.1371/journal.pone.0018920
- De León Vázquez, Carey & Kaye 2013 (1162-aa numbering): NLS region I 24–30; chromosome motif 5–13; C-terminal TR-binding / self-association / chromosome region 996–1139. On Q9QR71, 996–1139 maps to 963–1106. Internal deletions 33–273 map 1:1; 332–929 maps to 332–896. DOI 10.1128/jvi.01243-13
- Juillard et al. 2020 (1162-aa numbering): acidic domain reader deletions Δ262–320 and Δ288–320; those N-terminal / early-repeat windows map 1:1 onto Q9QR71. DOI 10.1073/pnas.2004809117
- UniProt Q9QR71: DNA-binding domain 1008–1129; disordered 1–988 and 1110–1129. Pfam-style DBD start at 1008 matches the start of FLGKDGRR on this sequence.
- Hellert et al. 2015 construct LANA(1008–1146) is Q76SB0 numbering; UniProt maps PDB 4UZB to Q9QR71 975–1113. DNA-contact residues in that paper (H1011, P1012, R1013, K1030, Y1066) map to Q9QR71 H978, P979, R980, K997, Y1033.
- Domsic et al. 2013 construct 1011–1153 is 1162-aa numbering; maps to Q9QR71 978–1120. Oligomer-interface residues F1037, F1041, M1117 map to F1004, F1008, M1084. BRD lysines K1138/K1140/K1141 map to K1105/K1107/K1108.

Recommended overlay core for a later rebuild: none. The ordered island is the C-terminal DBD, approximately 975–1113 (Hellert 4UZB map) or UniProt 1008–1129. That island has no herpesvirus homolog to fit. Pipeline core 619–881 must not be labeled a paper cut.

## Ligands

Experimental complexes only. Do not seat a docked pose. Chloride and formate in apo crystals are crystallization additives, not ligands.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1ZLA | X-ray 2.90 Å | nucleosome + LANA peptide | Barbera 2006. LANA chain maps to UniProt Q9DUM3, not Q9QR71. Peptide is the N-terminal chromosome dock. |
| 4K2J | X-ray 2.05 Å | none (apo DBD decamer) | Domsic 2013. UniProt Q9DUN0, author numbering 1011–1149. |
| 2YPY / 2YPZ / 2YQ0 | X-ray | none (apo CTD) | Hellert 2013. UniProt Q76SB0. |
| 4UZB | X-ray 2.87 Å | LBS1 DNA | Hellert 2015. Nine-point surface mutant; RCSB Mutation(s): Yes. UniProt Q9QR71 map 975–1113. |
| 4UZC | X-ray 3.70 Å | none | Hellert 2015 spiral / hexagonal form. UniProt Q9QR71 map 980–1116. |
| 2ND0 | NMR | LANA peptide 1098–1116 on BRD4 ET | UniProt Q9QR71 cross-ref. Peptide complex. |
| 5GTC, 8Q3M, 8Q3X | X-ray | LANA N-terminal peptides | UniProt Q9QR71 maps 5–15 or 4–17. Host partner complexes. |
| 7BCY | X-ray 1.50 Å | LANA peptide 23–32 | UniProt Q9QR71; tax_id 435895 on PDBe. NLS-region peptide. |

DNA is the physiological ligand of the C-terminal DBD. The nucleosome is the physiological partner of the N-terminal chromosome peptide.

## Sections (KSHV ORF73 / LANA numbering, Q9QR71)

Ranges are inclusive on Q9QR71. Homolog windows: none.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ncap | 1–4 | Extreme N-terminus before the chromosome motif | literature |
| cbs | 5–22 | Chromosome-binding site | literature |
| cbm | 5–13 | H2A–H2B contact motif (nested in cbs) | literature |
| gap23 | 23 | Residue between CBS and NLS | predicted |
| nls | 24–30 | NLS RKRNRSP | literature |
| nunique | 31–40 | Between NLS I and NLS II | predicted |
| nls2 | 41–47 | Bipartite NLS region II | literature |
| segreg | 48–193 | Segregation window | literature |
| persist | 194–273 | Persistence window | literature |
| adr | 262–320 | RFC / acidic-reader deletion window (nested) | literature |
| uniq | 274–331 | Unique stretch after the persistence window | literature |
| adr2 | 332–455 | Acidic-domain reader persistence window | literature |
| reader | 330–410 | SET-homologous acidic reader (nested) | literature |
| qstart | 456–486 | Repeat start cut by Δ465–497 | literature |
| repeats | 487–896 | Internal repeats required for genome persistence | literature |
| adrc | 822–873 | C-terminal acidic-reader homology window (nested) | literature |
| cadj | 897–962 | Unique sequence after the repeats, before the DBD arm | literature |
| narm | 963–1007 | Approach and N-terminal arm of the DBD | literature |
| dbd | 1008–1109 | C-terminal DNA-binding domain body | literature |
| y1033 | 1033 | Specificity tyrosine Y1033 (nested in dbd) | literature |
| oligo | 1004–1008 | Oligomer-interface phenylalanines (nested) | literature |
| lys | 1105–1108 | BRD lysine patch K1105/K1107/K1108 (nested) | literature |
| ctail | 1110–1129 | C-terminal disordered tail | uniprot |

### ncap 1–4 — Extreme N-terminus before the chromosome motif

function: Piolot et al. 2001 map the chromosome-binding site to aa 5–22, so 1–4 sits immediately upstream. Sequence MAPP. Barbera et al. 2006 crystallized a peptide of the first 23 LANA residues. No published point mutant of 1–4 alone was read here.

homologNote: No homolog window. EBNA1 is not superimposed.

### cbs 5–22 — Chromosome-binding site

function: Piolot et al. 2001: aa 5–22 mediate chromatin / mitotic-chromosome association. Shinohara et al. 2002: ΔN22 loses mitotic chromosome binding and long-term oriP-plasmid maintenance; a histone H1 chimera restored both, a histone H2B chimera did not. Barbera et al. 2004: scanning alanine substitutions across 5–22. Lim et al. 2004: mitotic chromosome binding is required for TR DNA replication.

homologNote: No homolog window. EBNA1 tethers by AT hooks / GR domains (Hung 2001; Sears 2004), a different chemistry. Do not paste EBNA1 GR numbering onto LANA 5–22.

### cbm 5–13 — H2A–H2B contact motif (nested)

function: Barbera et al. 2004: mutations at 5GMR7, 8LRS10, and 11GRS13 eliminate chromosome association, replication, and persistence; 14TG15 retains chromosome association with partial replication / persistence defects. Barbera et al. 2006: the same residues are required for H2A–H2B binding; LANA 1–23 binds the folded H2A–H2B domain, not histone H1, in that assay; PDB 1ZLA shows a hairpin on the nucleosome acidic patch. Debate: Shinohara 2002 H1 chimera rescue versus Barbera 2006 direct H2A–H2B docking. Both papers are KSHV measurements of different assays.

homologNote: No homolog window.

### gap23 23 — Residue between CBS and NLS

function: Piolot et al. 2001 place the chromosome-binding site at 5–22 and the NLS at 24–30. Q9QR71 residue 23 is Ser. No published point mutant of S23 was read here.

homologNote: No homolog window. Confidence `predicted`.

### nls 24–30 — NLS RKRNRSP

function: Piolot et al. 2001: nuclear localization maps to aa 24–30, distinct from the chromosome-binding site at 5–22. Sequence on Q9QR71 is RKRNRSP. Cherezova et al. 2011: 24–30 is sufficient to target EGFP to the nucleus. De León Vázquez et al. 2013 mark NLS region I at 24–30.

homologNote: No homolog window. EBNA1 NLS is KRPRSPSS at EBNA1 379–386, a different peptide.

### nls2 41–47 — Bipartite NLS region II

function: Cherezova et al. 2011: Region II is aa 41–47; the 41–47 peptide alone did not drive nuclear EGFP, while the classical NLS is 24–30. Sequence on Q9QR71 is LQPRRKH. De León Vázquez et al. 2013 and Juillard et al. 2020 draw a bipartite NLS at 24–30 and 41–47. Keep the Cherezova result that 41–47 alone was not sufficient in their EGFP assay.

homologNote: No homolog window.

### nunique 31–40 — Between NLS I and NLS II

function: No published point mutant in 31–40 was read here. Holds NLS 24–30 relative to region II 41–47. UniProt compositional bias 28–41 is basic and acidic.

homologNote: No homolog window. Confidence `predicted`.

### segreg 48–193 — Segregation window

function: Juillard et al. 2019: LANA residues 33–194 are critical for GFP retention from replication-deficient TR episomes and are dispensable for episome persistence. Numbering is 1:1 on Q9QR71. Residues 33–47 are already cut as the uncut 31–40 gap and NLS II, so this section starts at 48.

homologNote: No homolog window.

### persist 194–273 — Persistence window

function: Juillard et al. 2019: residues 194–273 are critical for episome persistence. Deletions that included this stretch retained replication and segregation. Numbering is 1:1 on Q9QR71.

homologNote: No homolog window.

### adr 262–320 — RFC / acidic-reader deletion window (nested)

function: Juillard et al. 2020: Δ262–320 and Δ288–320 impair latency establishment. LANAΔ262–320 lacks RFC interaction; LANAΔ288–320 retains RFC interaction. Numbering is 1:1 on Q9QR71.

homologNote: No homolog window. EBNA1–p53 biology via USP7 is EBNA1 literature, not this LANA result.

### uniq 274–331 — Unique stretch after the persistence window

function: De León Vázquez et al. 2013: unique internal sequence 33–331 contributes to segregation. Juillard et al. 2019 close the persistence cut at 273. Residues 274–331 are the remainder of that unique internal sequence. Numbering is 1:1 through 331.

homologNote: No homolog window.

### adr2 332–455 — Acidic-domain reader persistence window

function: Juillard et al. 2020: residues 332–465 mediate latent KSHV infection; BAC LANAΔ331–495 was highly deficient for outgrowth. Alignment of the 1162-aa reference to Q9QR71 is 1:1 through 369; 1162-aa 465 maps to Q9QR71 455.

homologNote: No homolog window.

### reader 330–410 — SET-homologous acidic reader (nested)

function: Juillard et al. 2020: amino acids 330–421 match the SET acidic-domain reader and bind unacetylated p53. 1162-aa 421 maps to Q9QR71 410.

homologNote: No homolog window.

### qstart 456–486 — Repeat start cut by Δ465–497

function: De León Vázquez et al. 2013: LANAΔ465–497 retained episomes in 22/23 clones. Mapped bounds on Q9QR71 are 455–486.

homologNote: No homolog window.

### repeats 487–896 — Internal repeats required for genome persistence

function: Alkharsah & Schulz 2012: LANAΔ329–931 did not support stable KSHV cell lines; 1162-aa 931 maps to Q9QR71 898. De León Vázquez et al. 2013: Δ332–929 and Δ465–929 had modest plasmid-maintenance effects; 1162-aa 929 maps to Q9QR71 896. The pLDDT island 619–881 is not a published domain boundary.

homologNote: No homolog window.

### adrc 822–873 — C-terminal acidic-reader homology window (nested)

function: Juillard et al. 2020: lower-homology acidic-reader match at 1162-aa 845–895, mapped to Q9QR71 822–873.

homologNote: No homolog window.

### cadj 897–962 — Unique sequence after the repeats, before the DBD arm

function: Repeat deletions end at mapped residues 896–898. De León Vázquez et al. 2013 C-terminal functional region starts at Q9QR71 963. Residues 897–962 sit between those cuts.

homologNote: No homolog window.

### narm 963–1007 — Approach and N-terminal arm of the DBD

function: De León Vázquez et al. 2013: 1162-aa residues 996–1139 bind TR DNA, self-associate, and associate with mitotic chromosomes; Q9QR71 equivalent starts at 963 (GVRMRRVP…). Hellert et al. 2015: N-terminal arm contacts LBS1; paper residues H1011, P1012, R1013 map to Q9QR71 H978, P979, R980. Domsic et al. 2013: N-terminal arm residues R1013, Y1014, Y1021 (1162-aa) map to R980, Y981, Y988; mutation or deletion of the arm reduces DNA binding, replication, and maintenance. UniProt DBD start 1008 is the start of FLGKDGRR, inside this published arm.

homologNote: No homolog window. EBNA1 DBD arm K460/K461 is EBNA1 numbering and is not superimposed.

### dbd 1008–1109 — C-terminal DNA-binding domain body

function: UniProt DNA-binding domain 1008–1129. Garber et al. 2001: C-terminal domain is sufficient for site-specific TR binding. Garber, Hu & Renne 2002: LANA binds LBS1 and LBS2 cooperatively; LBS1 Kd 1.51 ± 0.16 nM. Ballestas & Kaye 2001: TR DNA is necessary and sufficient for LANA-mediated episome persistence; LANA binds TR DNA. Hellert et al. 2015: LBS1 co-crystal 4UZB; Y1066 (Q9QR71 Y1033) hydrogen-bonds Cyt8; K1030 (Q9QR71 K997) contacts DNA. Domsic et al. 2013 apo decamer 4K2J. Hellert et al. 2013: lysine patch and oligomerization required for speckles and latent replication.

homologNote: No homolog window. Do not fit this DBD onto EBNA1 459–607.

### y1033 1033 — Specificity tyrosine Y1033 (nested)

function: Hellert et al. 2015: paper residue Y1066 on helix α2 is the key LBS1 specificity residue and maps to Q9QR71 Y1033. Y1066 hydrogen-bonds Cyt8 and stacks on Cyt7 in the LBS1 co-crystal.

homologNote: No homolog window.

### oligo 1004–1008 — Oligomer-interface phenylalanines (nested)

function: Domsic et al. 2013: tetramer interface includes F1037, F1041, M1117 (1162-aa); F1037A/F1041A loses cooperativity, replication, and maintenance. Mapped to Q9QR71 F1004 and F1008. M1084 is the mapped M1117 and sits later in the DBD; it is named here rather than given its own section. Hellert 4UZB mutant includes A1121E (Q9QR71 A1088) to perturb oligomerization.

homologNote: No homolog window.

### lys 1105–1108 — BRD lysine patch K1105/K1107/K1108 (nested)

function: Domsic et al. 2013: K1138/K1140/K1141 (1162-aa) are the BRD4-interaction lysines; map to Q9QR71 K1105/K1107/K1108. Sequence at 1105–1108 is KFKK. Hellert et al. 2013: lysine-rich patch opposite the DNA face is required for BRD2/4 ET binding, speckles, and latent replication; EBNA1 DBD did not bind BRD ET in the Domsic pulldown. Viejo-Borbolla et al. 2005: Brd2/RING3 interacts with a LANA chromatin-binding domain. UniProt: LANA interacts with host BRD2 (Viejo-Borbolla 2005). PDB 2ND0 is a LANA peptide 1098–1116 on BRD4 ET.

homologNote: No homolog window. Domsic et al. 2013: EBNA1 DBD did not bind BRD2/BRD4 ET domains in that assay. That negative result is analog data, not an overlay.

### ctail 1110–1129 — C-terminal disordered tail

function: UniProt disordered 1110–1129. Sequence LPLTQPGENQGPGDSPQEMT. Hellert 4UZB UniProt map ends at 1113, so most of this tail is outside that crystal. Domsic construct extends through the mapped C-terminus. No published point mutant of 1110–1129 alone was read here.

homologNote: No homolog window. Confidence `uniprot`.

## Whole-protein KSHV function

LANA / ORF73 is the KSHV latency protein required for TR-dependent episome persistence (Ballestas, Chatis & Kaye 1999; Rainbow et al. 1997). It binds TR DNA through the C-terminal DBD (Garber et al. 2001; Ballestas & Kaye 2001) and docks on mitotic chromosomes through the N-terminal H2A–H2B peptide (Barbera et al. 2006) and through C-terminal BRD interactions (Viejo-Borbolla et al. 2005; Hellert et al. 2013). Cotter & Robertson 1999: LANA tethers KSHV genomes to host chromosomes in BCBL cells. Internal repeats contribute to replication and segregation (De León Vázquez et al. 2013). The acidic domain reader contributes to latency establishment (Juillard et al. 2020). UniProt also records TRIM28 / KAP1, RELA degradation, STAT6, BUB1/PCNA, NAP1L1, and MLL1 interactions; those are KSHV papers cited on the UniProt entry and were not re-cut into residue windows in this pass.

## Gaps

- Homolog call is none. Fold-similarity language in Domsic 2013 and Hellert 2013/2015 is recorded and not used as an overlay edge.
- Q9QR71 is 1129 aa. Many papers use 1162-aa numbering. C-terminal paper residues after the repeat junction were remapped by −33; internal repeat coordinates were not copied from 1162-aa maps.
- 4K2J maps to UniProt Q9DUN0 (976 aa), not Q9QR71. 1ZLA LANA peptide maps to Q9DUM3. 2YPY maps to Q76SB0. GK18 numbering is used for sections.
- 4UZB is a nine-point surface mutant. DNA contacts reported by Hellert 2015 are from that mutant structure.
- Pipeline `fit.core` 619–881 is a pLDDT island in the EQE repeats, not a literature core. `hasCore` should remain false.
- Trio JSON `ORF73.json` now carries these literature sections. Residue 23, the 31–40 gap, and disordered tail 1110–1129 stay predicted or UniProt.
- 1162-aa repeat numbers after residue 369 are not 1:1 on Q9QR71. Juillard et al. 2020 windows 332–465 and 330–421 map to Q9QR71 332–455 and 330–410.
- C-terminal NLS is mentioned as unmapped by De León Vázquez et al. 2013.
- Shinohara 2002 H1 rescue versus Barbera 2006 H2A–H2B docking remains an assay debate.
- UniProt interaction papers (TRIM28, RELA, STAT6, BUB1, NAP1L1, MLL1) were not given residue sections.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Ballestas & Kaye 2001. Kaposi's sarcoma-associated herpesvirus latency-associated nuclear antigen 1 mediates episome persistence through cis-acting terminal repeat (TR) sequence and specifically binds TR DNA. J Virol 75:3250–3258. DOI 10.1128/jvi.75.7.3250-3258.2001.
- Ballestas, Chatis & Kaye 1999. Efficient persistence of extrachromosomal KSHV DNA mediated by latency-associated nuclear antigen. Science 284:641–644. DOI 10.1126/science.284.5414.641. PMID 10213686.
- Barbera, Ballestas & Kaye 2004. The Kaposi's sarcoma-associated herpesvirus latency-associated nuclear antigen 1 N terminus is essential for chromosome association, DNA replication, and episome persistence. J Virol 78:294–301. DOI 10.1128/jvi.78.1.294-301.2004.
- Barbera et al. 2006. The nucleosomal surface as a docking station for Kaposi's sarcoma herpesvirus LANA. Science 311:856–861. DOI 10.1126/science.1120541. PMID 16469929. PDB 1ZLA.
- Cherezova et al. 2011. Conservation of complex nuclear localization signals utilizing classical and non-classical nuclear import pathways in LANA homologs of KSHV and RFHV. PLoS One 6:e18920. DOI 10.1371/journal.pone.0018920.
- Cotter & Robertson 1999. The latency-associated nuclear antigen tethers the Kaposi's sarcoma-associated herpesvirus genome to host chromosomes in body cavity-based lymphoma cells. Virology 264:254–264. DOI 10.1006/viro.1999.9999. PMID 10562490.
- De León Vázquez, Carey & Kaye 2013. Identification of Kaposi's sarcoma-associated herpesvirus LANA regions important for episome segregation, replication, and persistence. J Virol 87:12270–12283. DOI 10.1128/jvi.01243-13.
- Domsic, Chen, Lu, Marmorstein & Lieberman 2013. Molecular basis for oligomeric-DNA binding and episome maintenance by KSHV LANA. PLoS Pathog 9:e1003672. DOI 10.1371/journal.ppat.1003672. PMID 24146617. PDB 4K2J.
- Garber, Hu & Renne 2002. Latency-associated nuclear antigen (LANA) cooperatively binds to two sites within the terminal repeat, and both sites contribute to the ability of LANA to suppress transcription and to facilitate DNA replication. J Biol Chem 277:27401–27411. DOI 10.1074/jbc.M203489200.
- Garber, Shu, Hu & Renne 2001. DNA binding and modulation of gene expression by the latency-associated nuclear antigen of Kaposi's sarcoma-associated herpesvirus. J Virol 75:7882–7892. DOI 10.1128/jvi.75.17.7882-7892.2001. PMID 11483733.
- Hellert et al. 2013. A structural basis for BRD2/4-mediated host chromatin interaction and oligomer assembly of Kaposi sarcoma-associated herpesvirus and murine gammaherpesvirus LANA proteins. PLoS Pathog 9:e1003640. DOI 10.1371/journal.ppat.1003640. PMID 24146614. PDB 2YPY.
- Hellert et al. 2015. The 3D structure of Kaposi sarcoma herpesvirus LANA C-terminal domain bound to DNA. Proc Natl Acad Sci USA 112:6694–6699. DOI 10.1073/pnas.1421804112. PMID 25947153. PDB 4UZB, 4UZC.
- Hung, Kang & Kieff 2001. Maintenance of Epstein-Barr virus oriP-based episomes requires EBNA1 chromosome-binding domains. Proc Natl Acad Sci USA 98:1865–1870. DOI 10.1073/pnas.98.4.1865. Analog comparison only.
- Juillard et al. 2019. Kaposi's sarcoma-associated herpesvirus LANA-adjacent regions with distinct functions in episome segregation or maintenance. J Virol 93:e02158-18. DOI 10.1128/jvi.02158-18.
- De León Vázquez & Kaye 2011. The internal Kaposi's sarcoma-associated herpesvirus LANA regions exert a critical role on episome persistence. J Virol 85:7622–7633. DOI 10.1128/jvi.00304-11.
- Alkharsah & Schulz 2012. A role for the internal repeat of the Kaposi's sarcoma-associated herpesvirus latent nuclear antigen in the persistence of an episomal viral genome. J Virol 86:1883–1887. DOI 10.1128/jvi.06029-11.
- Juillard et al. 2020. KSHV LANA acetylation-selective acidic domain reader sequence mediates virus persistence. Proc Natl Acad Sci USA. DOI 10.1073/pnas.2004809117.
- Lim, Choi & Choe 2004. Mitotic chromosome-binding activity of latency-associated nuclear antigen 1 is required for DNA replication from terminal repeat sequence of Kaposi's sarcoma-associated herpesvirus. J Virol 78:7248–7256. DOI 10.1128/jvi.78.13.7248-7256.2004.
- Piolot, Tramier, Coppey, Nicolas & Marechal 2001. Close but distinct regions of human herpesvirus 8 latency-associated nuclear antigen 1 are responsible for nuclear targeting and binding to human mitotic chromosomes. J Virol 75:3948–3959. DOI 10.1128/jvi.75.8.3948-3959.2001. PMID 11264383.
- Rainbow et al. 1997. The 222- to 234-kilodalton latent nuclear protein (LNA) of Kaposi's sarcoma-associated herpesvirus (human herpesvirus 8) is encoded by orf73 and is a component of the latency-associated nuclear antigen. J Virol 71:5915–5921. DOI 10.1128/jvi.71.8.5915-5921.1997. PMID 9223481.
- Russo et al. 1996. Nucleotide sequence of the Kaposi sarcoma-associated herpesvirus (HHV8). Proc Natl Acad Sci USA 93:14862–14867. DOI 10.1073/pnas.93.25.14862.
- Sears et al. 2004. The amino terminus of Epstein-Barr virus nuclear antigen 1 contains AT hooks. J Virol 78:11487–11505. DOI 10.1128/jvi.78.21.11487-11505.2004. Analog comparison only.
- Shinohara et al. 2002. Chromosome binding site of latency-associated nuclear antigen of Kaposi's sarcoma-associated herpesvirus is essential for persistent episome maintenance and is functionally replaced by histone H1. J Virol 76:12917–12924. DOI 10.1128/jvi.76.24.12917-12924.2002.
- Viejo-Borbolla et al. 2005. Brd2/RING3 interacts with a chromatin-binding domain in the Kaposi's sarcoma-associated herpesvirus latency-associated nuclear antigen 1 (LANA-1) that is required for multiple functions of LANA-1. J Virol 79:13618–13629. DOI 10.1128/jvi.79.21.13618-13629.2005. PMID 16227282.

PDB DOIs: 10.2210/pdb1ZLA/pdb; 10.2210/pdb4K2J/pdb; 10.2210/pdb2YPY/pdb; 10.2210/pdb4UZB/pdb; 10.2210/pdb4UZC/pdb.
