# EBV BORF2 literature annotation

Priority chain: EBV B95-8 BORF2, UniProt P03190, 826 aa (sequence version 1).
Homologs: KSHV GK18 ORF61, UniProt Q2HR67, 792 aa; HSV-1 strain 17 UL39 / ICP6, UniProt P08543, 1137 aa.
Annotation confidence for this pass: `literature` where a paper or the 7RW6 model names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.

## Homolog call

Reciprocal RNR large-subunit positional orthologs, not a reductase-fold guess.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BORF2 | P03190 | B95-8 | 826 |
| KSHV | ORF61 | Q2HR67 | GK18 | 792 |
| HSV-1 | UL39 (ICP6) | P08543 | 17 | 1137 |

Sources for the pairing:

- ICTV Orthoherpesviridae report, Table 2: ribonucleotide reductase subunit 1 is UL39 (HSV-1), UL45 (HCMV), ORF61 (KSHV); not an active enzyme in Betaherpesvirinae. https://ictv.global/report/chapter/orthoherpesviridae/orthoherpesviridae. Profile citation: Gatherer et al. 2021, DOI 10.1099/jgv.0.001673. The table names KSHV ORF61 rather than EBV BORF2.
- Zmasek et al. 2019 DAIO Table 2: Ribonucleotide reductase large subunit_ABG.AG lists UL39 / ICP6, BORF2, and ORF61. Betaherpesvirus large subunits are a separate SOG. DOI 10.1016/j.virol.2019.01.005.
- Gibson, Stockwell, Ginsburg & Barrell 1984: two EBV early genes are homologous to the HSV 140K and 38K ribonucleotide-reductase proteins. DOI 10.1093/nar/12.12.5087.
- Cheng et al. 2019: KSHV ORF61 also bound APOBEC3B and relocalized it; HSV-1 UL39 and HCMV UL45 did not bind APOBEC3B in that co-IP panel. DOI 10.1038/s41564-018-0284-6.
- Cheng et al. 2019 J Virol: ORF61 and HSV-1 ICP6 also relocalize APOBEC3A/APOBEC3B. DOI 10.1128/jvi.01539-19. That later paper is the HSV-1 ICP6 APOBEC result; Cheng 2019 Nat Microbiol had reported undetectable HSV-1 UL39–A3B binding in the earlier co-IP. Both papers are recorded.

Pairwise identity / similarity on the pipeline MAFFT L-INS-i alignment already in `pipeline/work/BORF2/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 44.4% id / 61.0% sim, n=747
- EBV–HSV-1: 35.7% id / 52.3% sim, n=700
- KSHV–HSV-1: 35.5% id / 54.6% sim, n=722

Do not overlay HCMV UL45 on this trio. UL45 is the inactive betaherpesvirus large subunit.

## Domain / core cut

Experimental structure: PDB 7RW6, cryo-EM 2.55 Å, BORF2–APOBEC3Bctd. Shaban et al. 2022. RCSB maps UniProt P03190 chains A/C = 1–826. Author residue numbering on those chains matches UniProt. Modeled BORF2 residues: 6–730, with internal gaps 195–206, 228–253, 274–283, and 614–648. Residues 1–5 and 731–826 are absent from the model.

Published experimental cuts on BORF2:

- Cheng et al. 2019 Supplementary Fig. 3: A3B interaction requires BORF2 residues 26–50 and 688–739; BaRF1 interaction does not require 26–50 and is less dependent on 688–739. Catalytic-residue substitutions were dispensable for A3B binding. Full deletion table was read from the PMC figure legend, not from a residue-by-residue methods supplement.
- Shaban et al. 2022: noncanonical dimer uses N-terminal helices; R39E monomerizes on SEC; D26R is partial; R39E/D26R restores the dimer. SHI residues L133 and Y134 contact A3Bctd; Y134D abrogates co-IP and Y134A weakens it. Y481 and R484 contact A3B loops; R484A/D/E abrogate co-IP. Catalytic residues named in the paper: Y725, Y726, C389, C187, and C403. The same paper also writes “C187 and C483” for predicted redox-active cysteines; B95-8 residue 483 is Ser, and UniProt records disulfide 187–403. Both phrases are recorded.
- Shaban et al. 2022: BORF2 lacks the ATP-cone domain of human and E. coli class Ia R1. Canonical R1–R2 dimerization is predicted, not observed, in 7RW6.

Computational / database cuts:

- UniProt P03190: active sites 387, 389, 391; disulfide 187–403; electron-transfer sites 725–726; thioredoxin/glutaredoxin sites 822 and 825; disordered 747–769. Binding-site lists are UniProt/HAMAP features, not a 7RW6 nucleotide pose. 7RW6 has no nucleotide.
- Pipeline `fit.json` currently uses core 6–730, the Shaban et al. 2022 / 7RW6 modeled span. The previous 62–422 window was a pLDDT island.

Live overlay core is EBV 6–730, the 7RW6 modeled span, with 1–5 and 731–826 omitted. The previous 62–422 window was a pLDDT island. Current HSV fit is 576 Cα / 1.24 Å on that literature core, and `BORF2.json` now points at the strain-17 UL39 ColabFold overlay. UniProt P08543 has no AlphaFoldDB cross-reference. HSV-1 UL39 residue numbers were not copied onto EBV BORF2.

## Ligands

Experimental complex only.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 7RW6 | cryo-EM 2.55 Å | APOBEC3B C-terminal domain, UniProt Q9UH17, chains B/D | Shaban et al. 2022. PDB DOI 10.2210/pdb7RW6/pdb. Zinc ions sit on the A3B chains (B/D residue 501), not on BORF2. No nucleotide, dNDP, or BaRF1 is in the entry. MBP tag is on the BORF2 fusion; MBP residues are not BORF2. |

RCSB UniProt search for P03190 returned only 7RW6. Q2HR67 and P08543 returned no hits. Do not seat a docked NDP, hydroxyurea, or a host R1 nucleotide on BORF2.

## Sections (EBV numbering)

Ranges are inclusive on BORF2. Homolog windows are MSA-paired spans from `pipeline/work/BORF2/msa.afa`.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| ntip | 1–5 | Unmodeled N-terminal tip | literature |
| dimer | 6–50 | Noncanonical dimer and A3B-required N window | literature |
| core-n | 51–194 | Modeled core before the first internal gap | literature |
| gap1 | 195–206 | Unmodeled loop | literature |
| mid1 | 207–227 | Modeled span after gap1 | literature |
| gap2 | 228–253 | Unmodeled loop | literature |
| mid2 | 254–273 | Modeled span after gap2 | literature |
| gap3 | 274–283 | Unmodeled loop | literature |
| cat | 284–403 | Catalytic cysteine block | literature |
| body | 404–480 | Core between catalytic cysteines and Y481 | literature |
| a3b | 481–484 | A3B-contact residues Y481 and R484 | literature |
| mid3 | 485–613 | Modeled core after R484 | literature |
| gap4 | 614–648 | Unmodeled loop | literature |
| mid4 | 649–687 | Modeled span before the C-terminal A3B window | literature |
| a3bc | 688–730 | C-terminal A3B-required window, modeled part | literature |
| ctail | 731–826 | Unmodeled C-terminus | literature |

### ntip 1–5 — Unmodeled N-terminal tip

function: 7RW6 begins at His6. Residues 1–5 are absent from the model. No published point mutant names a residue in 1–5.

homologNote: MSA pairs EBV 1–5 with KSHV 1–35 and does not give a compact HSV window because UL39 carries the long N-terminal extension. Do not copy EBV dimer language onto the UL39 N-terminus.

### dimer 6–50 — Noncanonical dimer and A3B-required N window

function: Shaban et al. 2022: 7RW6 dimer is a four-helix bundle; E8, D26, and R39 participate; R39E elutes as a monomer. Cheng et al. 2019: A3B interaction requires residues 26–50; BaRF1 interaction does not. UniProt helix features cover parts of this window; those helices are database features from the later structure deposition.

homologNote: MSA pairs EBV 6–50 with KSHV 36–73 (n=28) and HSV 400–443. EBV E8 has no KSHV pair in this MSA; EBV R39 pairs with KSHV Q62. Do not transfer R39E onto ORF61 or UL39.

### core-n 51–194 — Modeled core before the first internal gap

function: 7RW6 models this span. Shaban et al. 2022 place the SHI in an extended loop; L133 and Y134 sit here and contact A3Bctd. Y134D abrogates co-IP; Y134A weakens it. C187 is a redox-active cysteine in the paper and the UniProt disulfide partner of C403.

homologNote: MSA pairs EBV L133/Y134 with KSHV L164/Y165. HSV has no pair at those two EBV residues in this MSA. C187 pairs with KSHV C216 and HSV C582.

### gap1 195–206, gap2 228–253, gap3 274–283, gap4 614–648 — Unmodeled loops

function: These spans are absent from the 7RW6 coordinates. Shaban et al. 2022 describe a long-loop insertion (LLI) that contacts the SHI; this pass did not extract LLI residue bounds from the paper figures, so the LLI is not assigned to one of these gaps.

homologNote: Shaban et al. 2022 wrote that ORF61 and ICP6 alignments show deletions in the LLI region. That is a homolog statement from the EBV structure paper, not an ORF61 or ICP6 residue map.

### cat 284–403 — Catalytic cysteine block

function: UniProt active sites C387, C389, C391. Shaban et al. 2022 name C389, C187, and C403 as catalytic cysteines overlaying other class Ia R1 residues; C187 is upstream of this window and is listed in core-n. Cheng et al. 2019: catalytic-residue substitutions were dispensable for A3B binding. No 7RW6 nucleotide pose.

homologNote: MSA pairs EBV C389 with KSHV C417 and HSV C793; EBV C403 with KSHV C431 and HSV C808. UniProt lists the same cysteine-radical and proton-acceptor pattern on Q2HR67 and P08543. Those are database features plus the EBV structure paper, not KSHV or HSV-1 crystals.

### body 404–480 — Core between catalytic cysteines and Y481

function: 7RW6 models every residue in 404–480. Shaban et al. 2022 name Q476 in the Y134 interaction network and P479 as the proline that kinks the loop containing Y481. No published EBV point mutant of 404–480 was read. Residue 483 is Ser on B95-8; the paper’s “C483” phrase is recorded on the catalytic section.

homologNote: MSA pairs EBV 404–480 with KSHV 432–487 and HSV 809–851. Those windows are alignment, not ORF61 or UL39 paper cuts.

### a3b 481–484 — A3B-contact residues Y481 and R484

function: Shaban et al. 2022: Y481 inserts into a hydrophobic pocket formed by A3B loop 1 and α6; R484 contacts A3B L7 D314. R484A, R484D, and R484E abrogate co-IP.

homologNote: MSA pairs EBV Y481 with KSHV E491 and HSV T855; EBV R484 with KSHV Q494 and HSV N858. The EBV aromatic/basic pair is not conserved. Do not transfer the Y481/R484 phenotype onto ORF61 or UL39.

### mid3 485–613 — Modeled core after R484

function: 7RW6 models every residue in 485–613. No published EBV point mutant of this window was read. The span is literature because the 7RW6 model names the cut, matching mid1 and mid2.

homologNote: MSA pairs EBV 485–613 with KSHV 495–625 and HSV 859–987. Those windows are alignment, not ORF61 or UL39 paper cuts.

### mid4 649–687 — Modeled span before the C-terminal A3B window

function: 7RW6 models every residue in 649–687, immediately before the C-terminal A3B-required window. No published EBV point mutant of 649–687 was read. The span is literature because the 7RW6 model names the cut, matching mid1 and mid2.

homologNote: MSA pairs EBV 649–687 with KSHV 661–699 and HSV 1031–1071. Those windows are alignment, not ORF61 or UL39 paper cuts.

### a3bc 688–730 — C-terminal A3B-required window, modeled part

function: Cheng et al. 2019: A3B interaction requires BORF2 688–739. 7RW6 models 688–730 and stops at Glu730. Y725 and Y726 are the radical-transfer tyrosines named by Shaban et al. 2022 and UniProt.

homologNote: MSA pairs EBV 688–730 with KSHV 700–742 and HSV 1072–1116 (span of the Cheng 688–739 window). Y725/Y726 pair with KSHV Y737/Y738 and HSV Y1111/Y1112.

### ctail 731–826 — Unmodeled C-terminus

function: 7RW6 does not model 731–826. Cheng et al. 2019 still require 731–739 for full A3B interaction. UniProt marks 747–769 disordered and lists Cys822 and Cys825 as thioredoxin/glutaredoxin sites. Shaban et al. 2022: the C-terminal cysteine tail is disordered, as in other class Ia R1 structures.

homologNote: MSA pairs EBV 731–826 with KSHV 743–792 and HSV 1117–1136. UL39 is shorter at the C-terminus than a full MSA projection of EBV 826. Do not copy EBV Cys822/Cys825 onto a KSHV or HSV residue unless the MSA pair is named on that gene page.

## Whole-protein EBV function (for the empty-state / gene card)

BORF2 is the EBV ribonucleotide-reductase large subunit (Gibson et al. 1984; UniProt P03190). With BaRF1 it supplies dNDPs for viral DNA synthesis (UniProt FUNCTION; Shaban et al. 2022). Independently of that catalytic job, BORF2 binds APOBEC3B, inhibits its deaminase activity, and relocalizes it to cytoplasmic bodies; BORF2-null virus is hypermutated and less infectious in A3B-positive cells (Cheng et al. 2019). 7RW6 shows that A3Bctd binds the RNR core on the face opposite the predicted BaRF1 site (Shaban et al. 2022).

## Gaps

- 7RW6 has no BaRF1 and no nucleotide. Canonical R1–R2 geometry is a prediction in Shaban et al. 2022.
- LLI residue bounds were not extracted from the Shaban figures.
- Shaban et al. 2022 write both C403 and C483 for redox cysteines; residue 483 is Ser.
- Cheng 2019 deletion bounds 26–50 and 688–739 are from the PMC figure legend.
- Pipeline core 6–730 is the 7RW6 modeled span. HSV overlay is 576 Cα / 1.24 Å on that literature core.
- UniProt P08543 still has no AlphaFoldDB cross-reference. The pipeline HSV overlay is the strain-17 ColabFold model.
- No experimental structure of ORF61 or UL39.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Cheng, Moraes, Attarian, Yockteng-Melgar, Jarvis, Biolatti, Galitska, Dell’Oste, Frappier, Bierle, Rice & Harris 2019. A conserved mechanism of APOBEC3 relocalization by herpesviral ribonucleotide reductase large subunits. J Virol 93:e01539-19. DOI 10.1128/jvi.01539-19. PMID 31534038.
- Cheng, Yockteng-Melgar, Jarvis, Malik-Soni, Borozan, Carpenter, McCann, Ebrahimi, Shaban, Marcon, Greenblatt, Brown, Frappier & Harris 2019. Epstein–Barr virus BORF2 inhibits cellular APOBEC3B to preserve viral genome integrity. Nat Microbiol 4:78–88. DOI 10.1038/s41564-018-0284-6. PMID 30420783.
- de Jesus, Smith, Spender et al. 2003. Updated Epstein-Barr virus DNA sequence and analysis of a promoter for the BART RNAs of EBV. Virology. UniProt sequence citation. DOI 10.1099/vir.0.19054-0.
- Gatherer et al. 2021. ICTV Virus Taxonomy Profile: Herpesviridae 2021. J Gen Virol 102:001673. DOI 10.1099/jgv.0.001673.
- Gibson, Stockwell, Ginsburg & Barrell 1984. Homology between two EBV early genes and HSV ribonucleotide reductase and 38K genes. Nucleic Acids Res 12:5087–5099. DOI 10.1093/nar/12.12.5087. PMID 6330697.
- Shaban, Yan, Shi, Moraes, Cheng, Carpenter, McLellan, Yu & Harris 2022. Cryo-EM structure of the EBV ribonucleotide reductase BORF2 and mechanism of APOBEC3B inhibition. Sci Adv 8:eabm2827. DOI 10.1126/sciadv.abm2827. PMID 35476445. PDB 7RW6.
- Zmasek, Knipe, Pellett & Scheuermann 2019. Classification of human Herpesviridae proteins using Domain-architecture Aware Inference of Orthologs (DAIO). Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005.

Homolog-only papers used in homologNote lines are cited in ORF61.md and UL39.md.
