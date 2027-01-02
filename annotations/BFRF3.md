# EBV BFRF3 literature annotation

Priority chain: EBV B95-8 BFRF3 / SCP / VCA-p18, UniProt P14348, 176 aa (sequence version 1).
Homologs in the catalog: KSHV GK18 ORF65, UniProt Q2HR63, 170 aa; HSV-1 strain 17 UL35 / VP26, UniProt P10219, 112 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

## Homolog call

Catalog pairs BFRF3 with ORF65 and UL35 as small capsomere-interacting proteins. Zmasek et al. 2019 DAIO does not place those three genes in one Strict Ortholog Group.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BFRF3 (SCP) | P14348 | B95-8 | 176 |
| KSHV | ORF65 | Q2HR63 | GK18 | 170 |
| HSV-1 | UL35 (VP26) | P10219 | 17 | 112 |

Sources:

- Catalog `public/data/catalog.json`: homologs BFRF3 / ORF65 / UL35; homologSource “UniProt recommended name identity: small capsomere-interacting protein.”
- UniProt P14348, Q2HR63, and P10219 recommended name Small capsomere-interacting protein; similarity line herpesviridae small capsomere-interacting protein family.
- Henson et al. 2009 Table 1: BFRF3 Small capsid, KSHV ORF65, HSV-1 VP26. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Zmasek et al. 2019: Small capsid protein_G is BFRF3 / ORF65, Pfam Herpes_capsid. Small capsid protein_A is UL35 / VP26, Pfam Herpes_UL35. These are separate SOGs. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- van Grunsven et al. 1993: VCA-p18 is encoded by BFRF3. DOI 10.1128/jvi.67.7.3908-3916.1993. PMID 7685403.
- Baer et al. 1984, DOI 10.1038/310207a0. PMID 6087149.

Pairwise identity / similarity on `pipeline/work/BFRF3/msa.afa`:

- EBV–KSHV: 30.9% id / 47.5% sim, n=162
- EBV–HSV-1: 26.6% id / 42.2% sim, n=109
- KSHV–HSV-1: 12.0% id / 23.1% sim, n=108

Liu et al. 2020: SCPs are the most divergent capsid proteins in 3D structure, length, and sequence. The catalog overlay still lists UL35; DAIO does not call UL35 a strict ortholog of BFRF3.

Pipeline `fit.json`: no shared globular core; models are not overlaid. Catalog `hasCore` is false.

Displayed HSV-1 UL35 ribbon: strain-17 ColabFold 1.6.3 model UniProt P10219, length 112, mean Cα pLDDT 61.00, folded on a Tesla T4 with `colabfold_batch --num-models 1 --num-recycle 1`. The trio has no shared globular core, so the ribbon is unfitted. The previous displayed ribbon matched P10219 but had no recorded source; this land replaces those coordinates with the documented fold.

## Domain / core cut

Liu et al. 2020: 176-residue SCP consists of an N-terminal MCP-binding loop domain (NTD), a stem helix, a bridging helix, and an intrinsically disordered C-terminal domain (residues 78–176). Density for residues 77 and beyond degrades. Stem helix inserts into a major MCP groove; bridging helix inserts into a minor groove of the neighbouring MCP. Hexon SCP and penton SCP are two conformers. DOI 10.1038/s41564-020-0758-1. PMID 32719506.

Li et al. 2020: hexon SCP middle long helix 36–60 binds one MCP groove; a C-terminal short helix binds a neighbouring MCP. In a penton the C-terminal short-helix region is disordered. DOI 10.1038/s41422-020-0363-0. PMID 32620850.

Henson et al. 2009 experimental cuts:

- BFRF3 required for stable EBV capsid assembly in insect cells
- N-terminal 88 aa required and sufficient for assembly
- aa 65–88 required for concentration at a subnuclear site
- N-terminal 65 aa contain sequences required for interaction with MCP
- BFRF3-65 still relocalized to nuclear assembly sites with BcLF1 and BdRF1
- Nuclear assembly-site localization of BFRF3 required BcLF1 and BdRF1, not the triplex proteins

UniProt P14348: chain 1–176; Region 75–109 Disordered; Region 148–176 Disordered (MobiDB-lite). FUNCTION is HAMAP family text.

Wang et al. 2015: GFP-BFRF3 diffuses through the cell when expressed alone; BORF1 brings the VCA–BFRF3 complex to nuclear speckles. DOI 10.1128/jvi.01114-15.

No published overlay core. Pipeline has none.

Recommended overlay core for a later rebuild: none, matching the current pipeline. If a later rebuild overlays, use EBV 1–77, the Liu 2020 ordered portion, and label 78–176 disordered.

## Ligands

No small-molecule ligand. RCSB UniProt search for P14348 returned 6W19, 6W2D, 6W2E, 7BQX, 7BR7, 7BR8, and 7BSI. Nonpolymer and branched counts are 0.

## Sections (EBV numbering)

Liu et al. 2020 names four segments and numbers only the disordered C-terminus. Li et al. 2020 numbers the middle helix 36–60. Henson et al. 2009 numbers 1–65, 65–88, and 1–88. Section table uses those numbered cuts.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| n65 | 1–65 | MCP-interaction N-terminus | literature |
| local | 66–88 | Subnuclear-localization window | literature |
| cflex | 89–176 | C-terminal half | literature |

Nested note: Li et al. 2020 middle helix 36–60 sits inside n65 plus the first residues of local. Liu et al. 2020 disordered C-terminus 78–176 overlaps local and cflex.

### n65 1–65 — MCP-interaction N-terminus

function: Henson et al. 2009: N-terminal 65 aa contain sequences required for MCP interaction; BFRF3-65 still relocalized to nuclear assembly sites with BcLF1 and BdRF1, but capsids were not detected in the assembly assay. Li et al. 2020 middle helix 36–60 binds one MCP groove. No EBV point mutant in 1–65 was read.

homologNote: MSA pairs EBV 1–65 with KSHV 1–66 and HSV 1–44 (n=42). Dai et al. 2018 KSHV SCP residues Leu15, Leu24, Val25, Leu49, Leu52, Ile53, and Phe51 contact MCP. Those numbers are KSHV ORF65. Dai & Zhou 2018 HSV-1 VP26 N-terminal domain is 1–71.

### local 66–88 — Subnuclear-localization window

function: Henson et al. 2009: aa 65–88 required for concentration at a subnuclear site; BFRF3-88 supported capsid assembly. Liu et al. 2020: density from residue 77 onward degrades. UniProt disordered region starts at 75.

homologNote: MSA pairs EBV 65–88 with KSHV 66–93 and HSV 44–68.

### cflex 89–176 — C-terminal half

function: Henson et al. 2009: BFRF3-89–176 did not support assembly or nuclear assembly-site localization. Liu et al. 2020 disordered C-terminal domain 78–176. Li et al. 2020: hexon C-terminal short helix contacts a neighbouring MCP; penton corresponding region is disordered. UniProt disordered 148–176.

homologNote: MSA pairs EBV 78–176 with KSHV 84–170 and HSV 57–112. Dai & Zhou 2018 HSV-1 VP26 C-terminal hairpin-loop is 72–112 and cross-links adjacent hexon MCP upper domains. HSV-1 penton MCP has no SCP in that paper. That is an HSV-1 result.

## Whole-protein EBV function

Henson et al. 2009: BFRF3 required for stable EBV capsids; N-terminal 88 aa sufficient for assembly. Liu et al. 2020 and Li et al. 2020: SCP crowns hexons and pentons. van Grunsven et al. 1993: VCA-p18 is BFRF3. UniProt FUNCTION is HAMAP.

## Gaps

- Liu 2020 does not number NTD, stem helix, or bridging helix.
- Zmasek 2019 places UL35 in a different SOG from BFRF3 / ORF65.
- Pipeline has no shared core.
- HSV-1 6CGR maps SCP to UniProt Q25BW6, not catalog P10219. RCSB search for P10219 returned no entries.
- UniProt Q2HR63 lists PDB 6CGR; RCSB search for Q2HR63 returned 6PPB, 6PPD, and 6PPH only. 6CGR is an HSV-1 entry.
- KSHV 6B43 maps SCP to Q76RF4, not catalog Q2HR63.
- No small-molecule ligand.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Dai et al. 2018. Nature 553:521–525. DOI 10.1038/nature25438. PMID 29342139.
- Dai & Zhou 2018. Science 360:eaao7298. DOI 10.1126/science.aao7298. PMID 29622628.
- Henson et al. 2009. J Virol 83:3877–3890. DOI 10.1128/jvi.01733-08. PMID 19158247.
- Li et al. 2020. Cell Res 30:873–884. DOI 10.1038/s41422-020-0363-0. PMID 32620850.
- Liu et al. 2020. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- van Grunsven, van Heerde, de Haard, Spaan & Middeldorp 1993. Gene mapping and expression of two immunodominant Epstein-Barr virus capsid proteins. J Virol 67:3908–3916. DOI 10.1128/jvi.67.7.3908-3916.1993. PMID 7685403.
- Wang et al. 2015. J Virol 89:8922–8931. DOI 10.1128/jvi.01114-15. PMID 26085145.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
