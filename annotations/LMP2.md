# EBV LMP2 literature annotation

Priority chain: EBV B95-8 LMP2 / LMP2A, UniProt P13285, 497 aa.
Homolog call: **none**. Catalog `homologs` lists only `ebv: LMP2`. `homologSource` is null.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. LMP2B is an isoform of the same gene, not a second catalog protein. There is no KSHV or HSV-1 LMP2 ortholog in the catalog. KSHV K15 is sometimes discussed as a positional analog; that comparison is not a catalog edge and is not overlaid here.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | LMP2 | P13285 | B95-8 | 497 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

UniProt P13285 alternative sequence: isoform LMP2B lacks residues 1–119. Catalog length 497 is LMP2A. No shared globular core. Overlay core: none. `hasCore` stays false. Membrane topology makes a soluble-core Kabsch fit inappropriate.

## Published domain / core cut

- Fruehling & Longnecker 1997: LMP2A N-terminal cytoplasmic domain 119 aa; ITAM tyrosines 74 and 85; 12 transmembrane domains; 27-aa C-terminus. Y74F or Y85F loses Syk binding and the BCR-signal block. DOI 10.1006/viro.1997.8690
- Fruehling et al. 1996: N-terminal deletions Δ21–36, Δ21–64, Δ21–85. DOI 10.1128/jvi.70.9.6216-6226.1996
- Ikeda et al. 2000 and Ikeda et al. 2001: PY motifs PY1 56–60 and PY2 97–101 (PPPPY) recruit Nedd4-family WW ligases. DOI 10.1006/viro.1999.0166 ; DOI 10.1128/jvi.75.12.5711-5718.2001
- Ikeda et al. 2001: Lyn binds tyrosine 112.
- UniProt P13285: cytoplasmic 1–123; 12 helical transmembrane segments; disordered 1–108; PPxY 97–101; phosphotyrosine 112; mutagenesis Y74 and Y85 lose SYK interaction; Y112 loses phosphorylation.
- Sequence check on P13285: PY1 PPPPY at 56–60; Y74; Y85; PY2 PPPPY at 97–101; Y112. Residue 120 begins MNPVCL, matching the LMP2B start after the UniProt 1–119 replacement.

Debate on N-terminal bounds: papers use 119 aa; UniProt topology uses cytoplasmic 1–123. Both are recorded. Transmembrane numbers below follow UniProt topology, not a new experimental TM map.

Recommended overlay core: none.

## Ligands

No full-length LMP2 structure. Experimental complexes are short peptides.

| PDB | Method | Peptide | Notes |
| --- | --- | --- | --- |
| 2JO9 | NMR | LMP2A 54–62 EEPPPPYED on mouse Itch WW3 | Morales 2007. UniProt chain B = 54–62. Host ligase complex. |
| 1UXS / 1UXW | X-ray | LMP2 peptide 236–244 on HLA-B27 | Fiorillo 2005. Antigen presentation. GOL is a crystallization additive. |
| 3BVN | X-ray | peptide 236–244 on HLA-B*1402 | Kumar 2009. |
| 3REW | X-ray | peptide 426–434 on HLA-A2 | Simpson 2011. IOD, EDO, CL are crystallization additives. |
| 5GRD / 5GSD | X-ray | peptides 340–349 and 343–349 on HLA-A*11:01 | Xiao 2017. GOL additive. |

These HLA peptides are not ligand toggles for a membrane overlay. Do not seat a docked BCR kinase.

## Sections (EBV LMP2A numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–55 | N-terminus before PY1 | literature |
| py1 | 56–60 | PY1 PPPPY | literature |
| midn | 61–73 | Between PY1 and ITAM Y74 | predicted |
| y74 | 74 | ITAM tyrosine Y74 | literature |
| midy | 75–84 | Between ITAM tyrosines | predicted |
| y85 | 85 | ITAM tyrosine Y85 | literature |
| mid2 | 86–96 | Between Y85 and PY2 | predicted |
| py2 | 97–101 | PY2 PPPPY | literature |
| y112 | 112 | Lyn-binding phosphotyrosine | literature |
| jxn | 113–123 | Junction into the first transmembrane helix | uniprot |
| tm | 124–470 | Twelve transmembrane helices and loops | uniprot |
| ctail | 471–497 | Cytoplasmic C-terminus | literature |

The 12 TM helices are UniProt topology. They are one section because no EBV paper read here assigns a separate function to each helix. Individual TM bounds: 124–144, 148–168, 178–198, 212–232, 242–262, 268–288, 297–317, 319–339, 355–375, 389–409, 423–443, 450–470.

### nterm 1–55 — N-terminus before PY1

function: Fruehling et al. 1996: Δ21–36 retained more residual signaling block than larger N-terminal deletions. LMP2B lacks this entire cytoplasmic domain (UniProt isoform). No point mutant in 1–55 besides the deletion series was required for the PY/ITAM calls.

homologNote: No homolog window.

### py1 56–60 — PY1 PPPPY

function: Ikeda et al. 2001: PY1 is aa 56–60. Mutation of both PY motifs abolishes AIP4 binding. Ikeda et al. 2000: PY motifs recruit AIP4, WWP2, and Nedd4. PDB 2JO9 is the Itch WW3 complex with peptide 54–62.

homologNote: No homolog window.

### midn 61–73 — Between PY1 and ITAM Y74

function: No published point mutant. Holds PY1 relative to Y74. Confidence `predicted`.

homologNote: No homolog window.

### y74 74 — ITAM tyrosine Y74

function: Fruehling & Longnecker 1997: Y74F loses Syk binding and the BCR block. UniProt mutagenesis 74: loss of SYK interaction.

homologNote: No homolog window.

### midy 75–84 — Between ITAM tyrosines

function: No published point mutant. ITAM spacing between Y74 and Y85.

homologNote: No homolog window.

### y85 85 — ITAM tyrosine Y85

function: Fruehling & Longnecker 1997: Y85F loses Syk binding and the BCR block. UniProt mutagenesis 85.

homologNote: No homolog window.

### mid2 86–96 — Between Y85 and PY2

function: No published point mutant.

homologNote: No homolog window.

### py2 97–101 — PY2 PPPPY

function: Ikeda et al. 2001: PY2 is aa 97–101. UniProt motif PPxY 97–101. Mutation of both PY motifs is required to abolish AIP4 binding in the 2001 LCL study.

homologNote: No homolog window.

### y112 112 — Lyn-binding phosphotyrosine

function: Ikeda et al. 2001: Lyn binds tyrosine 112. UniProt phosphotyrosine 112; mutagenesis complete loss of phosphorylation. Sequence Y112.

homologNote: No homolog window.

### jxn 113–123 — Junction into the first transmembrane helix

function: Papers place the cytoplasmic domain at 119 aa; UniProt cytoplasmic topology ends at 123. This slice covers that four-residue disagreement plus the last residues before TM1 at 124. Confidence `uniprot` for the topology bound.

homologNote: No homolog window.

### tm 124–470 — Twelve transmembrane helices and loops

function: Fruehling & Longnecker 1997: 12 hydrophobic transmembrane domains mediate LMP2A aggregation. UniProt lists 12 helical TM segments. No published point mutant of a named TM residue was read here. HLA peptides 236–244, 340–349, and 426–434 fall inside this span and are antigen-presentation epitopes, not topology mutants.

homologNote: No homolog window.

### ctail 471–497 — Cytoplasmic C-terminus

function: Fruehling & Longnecker 1997: 27-aa cytoplasmic C-terminus. UniProt cytoplasmic 471–497. Sequence ends CCRYCCYYCLTLESEERPPTPYRNTV. No published point mutant of the C-terminus was read here.

homologNote: No homolog window.

## Whole-protein EBV function

LMP2A blocks BCR signaling and lytic reactivation after surface-immunoglobulin cross-linking in LCL assays (Fruehling & Longnecker 1996, 1997). The ITAM tyrosines 74 and 85 recruit Syk; tyrosine 112 recruits Lyn (Fruehling 1997; Ikeda 2001). PY motifs recruit Nedd4-family ligases and tune LMP2A phosphorylation (Ikeda 2000, 2001). UniProt FUNCTION also lists raft exclusion of the BCR and ubiquitin-mediated turnover of associated kinases. LMP2B lacks the signaling N-terminus (UniProt isoform note).

## Gaps

- No experimental structure of full-length LMP2A.
- N-terminal length 119 (papers) versus cytoplasmic 1–123 (UniProt topology).
- TM bounds are UniProt, not a new experimental topology paper re-read here.
- KSHV K15 analog comparison was not opened as a primary paper in this pass and is not a catalog homolog.
- Current trio JSON is UniProt-seeded. This file does not rewrite `public/data/trios/LMP2.json`.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0.
- Fiorillo et al. 2005. Allele-dependent similarity between viral and self-peptide presentation by HLA-B27 subtypes. J Biol Chem. DOI 10.1074/jbc.M410807200. PMID 15537660. PDB 1UXS / 1UXW.
- Fruehling et al. 1996. Identification of latent membrane protein 2A (LMP2A) domains essential for the LMP2A dominant-negative effect on B-lymphocyte surface immunoglobulin signal transduction. J Virol 70:6216–6226. DOI 10.1128/jvi.70.9.6216-6226.1996.
- Fruehling & Longnecker 1997. The Immunoreceptor Tyrosine-Based Activation Motif of Epstein–Barr Virus LMP2A Is Essential for Blocking BCR-Mediated Signal Transduction. Virology. DOI 10.1006/viro.1997.8690. PMID 9281504.
- Ikeda et al. 2000. The Epstein–Barr Virus Latent Membrane Protein 2A PY Motif Recruits WW Domain-Containing Ubiquitin-Protein Ligases. Virology. DOI 10.1006/viro.1999.0166.
- Ikeda, Ikeda & Longnecker 2001. PY Motifs of Epstein-Barr Virus LMP2A Regulate Protein Stability and Phosphorylation of LMP2A-Associated Proteins. J Virol 75:5711–5718. DOI 10.1128/jvi.75.12.5711-5718.2001.
- Kumar et al. 2009. Structural basis for T cell alloreactivity among three HLA-B14 and HLA-B27 antigens. J Biol Chem. DOI 10.1074/jbc.M109.038497. PMID 19617632. PDB 3BVN.
- Morales et al. 2007. NMR Structural Studies of the ItchWW3 Domain Reveal that Phosphorylation at T30 Inhibits the Interaction with PPxY-Containing Ligands. Structure. DOI 10.1016/j.str.2007.03.005. PMID 17437719. PDB 2JO9.
- Simpson et al. 2011. Structural and energetic evidence for highly peptide-specific tumor antigen targeting via allo-MHC restriction. Proc Natl Acad Sci USA. DOI 10.1073/pnas.1108422109. PMID 22160697. PDB 3REW.
- Xiao et al. 2017. Dual non-contiguous peptide occupancy of HLA class I evoke antiviral human CD8 T cell response and form neo-epitopes with self-antigens. Sci Rep. DOI 10.1038/s41598-017-05171-w. PMID 28698575. PDB 5GRD / 5GSD.

PDB DOIs: 10.2210/pdb2JO9/pdb; 10.2210/pdb1UXS/pdb; 10.2210/pdb3REW/pdb.
