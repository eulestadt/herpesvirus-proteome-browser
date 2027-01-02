# EBV BBRF3 literature annotation

Priority chain: EBV B95-8 BBRF3 / gM, UniProt P03215, 405 aa (sequence version 1).
Homologs: KSHV GK18 ORF39, UniProt F5HDD0, 400 aa; HSV-1 strain 17 UL10, UniProt P04288, 473 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

## Homolog call

Glycoprotein M orthologs. The pairing is the conserved multipass gM job plus UniProt recommended-name identity.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BBRF3 (gM) | P03215 | B95-8 | 405 |
| KSHV | ORF39 (gM) | F5HDD0 | GK18 | 400 |
| HSV-1 | UL10 (gM) | P04288 | 17 | 473 |

Sources for the pairing:

- Zmasek et al. 2019 DAIO Table 2: Glycoprotein M_ABG is UL10 / BBRF3 / ORF39, Pfam Herpes_glycop. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
- Lake, Molesworth & Hutt-Fletcher 1998: BBRF3 encodes the EBV gM homolog; gM products associate with gN. DOI 10.1128/jvi.72.7.5559-5564.1998. PMID 9621013.
- UniProt P03215, F5HDD0, and P04288 recommended name Envelope glycoprotein M; similarity line herpesviridae glycoprotein M family.
- Catalog homologSource: UniProt recommended name identity: envelope glycoprotein m.

Pairwise identity / similarity on `pipeline/work/BBRF3/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 43.9% id / 64.0% sim, n=394
- EBV–HSV-1: 19.2% id / 37.8% sim, n=381
- KSHV–HSV-1: 19.9% id / 41.5% sim, n=376

## Domain / core cut

No experimental structure of EBV gM was found. RCSB UniProt search for P03215 returned no entry. Topology below is UniProt HAMAP-rule MF_04035, evidence ECO:0000255, not an experimental topology paper.

UniProt P03215 topology (predicted):

- Intravirion 1–17; TM 18–38; virion surface 39–76; TM 77–97; intravirion 98–121; TM 122–142; virion surface 143–149; TM 150–170; intravirion 171–192; TM 193–215; virion surface 216–245; TM 246–266; intravirion 267; TM 268–288; virion surface 289–299; TM 300–320; intravirion 321–405
- Disulfide 44–44 interchain with gN (HAMAP)
- Disordered 346–405 (MobiDB-lite)
- UniProt DOMAIN: highly charged and proline-rich cytoplasmic tail might interact with the virion tegument

Published experimental cuts:

- Lake et al. 1998: anti-gM peptide antibody raised to BBRF3 residues 346–364. Coexpression of gM is required for authentic processing of gN from 8 kDa precursors to the mature 15 kDa form. DOI 10.1128/jvi.72.7.5559-5564.1998.
- Lake & Hutt-Fletcher 2000: BLRF1 interruption also removed detectable gM. Capsid egress and envelope acquisition were impaired. The abstract proposes that the predicted 78-amino-acid cytoplasmic tail of gM interacts with tegument. That 78-aa figure is a prediction in the paper, not a deletion mutant of the tail. DOI 10.1128/jvi.74.23.11162-11172.2000. PMID 11070013.
- Johannsen et al. 2004: purified EBV virion proteome. DOI 10.1073/pnas.0407320101. PMID 15534216.

No published EBV BBRF3 point mutant of Cys44, of an individual transmembrane helix, or of the cytoplasmic tail was found.

Pipeline `fit.json` core 114–294 is a pLDDT island. That window covers predicted TM3 through TM7 and is not a paper domain cut. Current trio JSON overlays KSHV (n=181, RMSD 0.57 Å) and HSV-1 (n=125, RMSD 1.49 Å).

Recommended overlay core for a later rebuild: none from a crystal. If the pipeline keeps 114–294, the fit note must say pLDDT island.

## Ligands

None. No experimental gM structure and no seated glycan.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| ncyto | 1–17 | Predicted N-terminal cytoplasmic segment | uniprot |
| tm1 | 18–38 | Predicted TM1 | uniprot |
| ecto1 | 39–76 | Predicted first virion-surface loop | uniprot |
| cys44 | 44 | Cys44, predicted interchain disulfide with gN | uniprot |
| tm2 | 77–97 | Predicted TM2 | uniprot |
| loop2 | 98–121 | Predicted cytoplasmic loop | uniprot |
| tm3 | 122–142 | Predicted TM3 | uniprot |
| ecto2 | 143–149 | Predicted second virion-surface loop | uniprot |
| tm4 | 150–170 | Predicted TM4 | uniprot |
| loop4 | 171–192 | Predicted cytoplasmic loop | uniprot |
| tm5 | 193–215 | Predicted TM5 | uniprot |
| ecto3 | 216–245 | Predicted third virion-surface loop | uniprot |
| tm6 | 246–266 | Predicted TM6 | uniprot |
| tm7 | 268–288 | Predicted TM7 | uniprot |
| ecto4 | 289–299 | Predicted fourth virion-surface loop | uniprot |
| tm8 | 300–320 | Predicted TM8 | uniprot |
| ctail | 321–405 | Predicted cytoplasmic tail | uniprot |
| tail327 | 327–405 | Predicted cytoplasmic tail cloned as residues 327–405 | literature |
| ab346 | 346–364 | Anti-gM peptide window | literature |
| vir337 | 337–398 | McCutcheon 2026 VirScan tile 337–398 | literature |
| gm353 | 353–382 | McCutcheon 2026 gM 30-mer, catalog 353–382 | literature |
| disorder | 346–405 | Disordered C-terminus | uniprot |

### ecto1 39–76 and cys44

function: UniProt places Cys44 as an interchain disulfide with gN, HAMAP evidence. Lake et al. 1998 showed gM–gN association by co-immunoprecipitation. No published EBV Cys44 mutant was found.

homologNote: HSV-1 Striebinger et al. 2016 mapped the disulfide to gM Cys59 and gN Cys46. DOI 10.3390/v8030083. PMID 26999189. Those HSV-1 numbers are not EBV numbers. KSHV UniProt F5HDD0 also lists Cys44 by HAMAP; no KSHV Cys44 mutant was read here.

### ab346 346–364

function: Lake et al. 1998 used a peptide corresponding to BBRF3 residues 346–364 to raise anti-gM. The antibody immunoprecipitated the higher-molecular-weight glycoproteins that co-precipitated with gN.

homologNote: No KSHV or HSV-1 peptide of this sequence was used in the papers read here.

### ctail 321–405

function: UniProt places the predicted cytoplasmic tail at 321–405. Lake & Hutt-Fletcher 2000 proposed that the predicted 78-aa charged, proline-rich tail interacts with tegument. Changotra et al. 2016 cloned residues 327–405, not 321–405. Nested tail327 records that construct. MobiDB-lite disordered 346–405.

### tail327 327–405

function: Changotra et al. 2016 cloned the predicted gM cytoplasmic tail, residues 327–405, as GST and MBP fusions, and deleted those 79 residues in gMΔ79. The tail was not required for gN–gM complex formation. The GST-tail fusion pulled down cellular p32 from Akata lysates. Catalog P03215 ends at 405.

homologNote: HSV-1 UL10 C-terminal trafficking motifs are HSV-1 results and are not pasted onto this EBV tail construct.

homologNote: HSV-1 Striebinger et al. 2015 found the UL10 C-terminal trafficking motifs 423–473 dispensable for TGN targeting and viral growth. DOI 10.1099/jgv.0.000262. PMID 26265177. That is an HSV-1 result.


### Nested McCutcheon windows

McCutcheon et al. 2026 Table 1 printed EBV ENV gM peptide `RPSRTPSPGRNRRRSSTSSSSSRSTRRQRP` and no residue numbers. Catalog P03215 unique match is 353–382. Those catalog positions are a unique sequence match. Figure 2A printed B95-8 gM amino acids 337-398. HSV-1 UL10 numbers were not copied onto BBRF3.

### tm and loop sections

function: UniProt HAMAP topology only. No published EBV mutant or structure was found for these windows. HSV-1 gM is described as an eight-TM type III protein (Baines et al. 2007, DOI 10.1128/jvi.01756-06); that topology paper is HSV-1, not EBV.

homologNote: Do not paste HSV-1 UL10 TM numbers onto BBRF3. Lengths differ (405 vs 473).

## Whole-protein EBV function

UniProt P03215 FUNCTION: assembly and egress; incorporation of gH–gL; directs gN to the TGN. Lake et al. 1998: gM is required for authentic gN processing. Lake & Hutt-Fletcher 2000: loss of the gN–gM complex impairs nuclear egress, envelopment, and infectivity after fusion. The 2000 recombinant is a gN interruption that also lost detectable gM, not a clean gM-null virus.

## Gaps

- No experimental structure of BBRF3.
- Topology is HAMAP prediction.
- No published EBV point mutant in this pass.
- Pipeline core 114–294 is a pLDDT island.
- HSV overlay n = 125, RMSD 1.49 Å.
- Lake 2000 virus is not genetically gM-null.

## Citations

- Baines, Wills, Jacob, Pennington & Roizman 2007. J Virol. DOI 10.1128/jvi.01756-06. PMID 17079321.
- Johannsen et al. 2004. Proc Natl Acad Sci U S A 101:16286–16291. DOI 10.1073/pnas.0407320101. PMID 15534216.
- McCutcheon et al. 2026. Neurol Neuroimmunol Neuroinflamm 13:e200551. DOI 10.1212/NXI.0000000000200551. PMID 41824923.
- Lake, Molesworth & Hutt-Fletcher 1998. J Virol 72:5559–5564. DOI 10.1128/jvi.72.7.5559-5564.1998. PMID 9621013.
- Lake & Hutt-Fletcher 2000. J Virol 74:11162–11172. DOI 10.1128/jvi.74.23.11162-11172.2000. PMID 11070013.
- Striebinger et al. 2015. J Gen Virol. DOI 10.1099/jgv.0.000262. PMID 26265177.
- Striebinger, Funk, Raschbichler & Bailer 2016. Viruses 8:83. DOI 10.3390/v8030083. PMID 26999189.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.

Homolog-only papers used in homologNote lines are cited in ORF39.md and UL10.md.
