# EBV BLRF1 literature annotation

Priority chain: EBV B95-8 BLRF1 / gN, UniProt P03196, 102 aa (sequence version 1).
Homologs: KSHV GK18 ORF53, UniProt F5HFQ0, 110 aa; HSV-1 strain 17 UL49.5, UniProt O09800, 91 aa.
This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes.
Overlay PDBs were not edited.

## Homolog call

Glycoprotein N orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BLRF1 (gN) | P03196 | B95-8 | 102 |
| KSHV | ORF53 (gN) | F5HFQ0 | GK18 | 110 |
| HSV-1 | UL49.5 (gN) | O09800 | 17 | 91 |

Sources:

- Zmasek et al. 2019: Glycoprotein N_BG.BG includes BLRF1 / ORF53, Pfam Herpes_UL73. HSV-1 UL49A is placed in Glycoprotein N_A, a separate SOG. DOI 10.1016/j.virol.2019.01.005.
- Catalog still pairs UL49.5 with BLRF1 / ORF53 by UniProt recommended-name identity: envelope glycoprotein n. This pass keeps the catalog edge and does not add or remove edges.
- Lake et al. 1998: BLRF1 encodes the EBV gN homolog. DOI 10.1128/jvi.72.7.5559-5564.1998.
- UniProt P03196, F5HFQ0, and O09800 recommended name Envelope glycoprotein N.

MSA identity / similarity on `pipeline/work/BLRF1/msa.afa`:

- EBV–KSHV: 42.1% id / 64.2% sim, n=95
- EBV–HSV-1: 24.1% id / 34.9% sim, n=83
- KSHV–HSV-1: 21.5% id / 34.2% sim, n=79

Pipeline fit is null: no shared globular core; models are not overlaid. The strain-17 UL49.5 model is shown as an unfitted homolog ribbon.

## Domain / core cut

No experimental structure of EBV gN. RCSB UniProt search for P03196 returned no entry.

UniProt P03196:

- Signal 1–32; chain 33–102; virion surface 33–69; TM 70–90; intravirion 91–102
- Disulfide 55–55 interchain with gM (HAMAP)
- PTM: O-glycosylated (probable); alpha 2,6-sialic acid

Published experimental cuts:

- Lake et al. 1998: antipeptide antibody to predicted BLRF1 residues immunoprecipitated an 8 kDa doublet from recombinant gN and a mature 15 kDa sialylated species from virus-producing cells. Authentic processing to 15 kDa requires coexpression of BBRF3 gM. DOI 10.1128/jvi.72.7.5559-5564.1998.
- Lake & Hutt-Fletcher 2000: BLRF1 interruption removes gN and detectable gM; assembly, egress, and post-fusion infectivity are impaired. DOI 10.1128/jvi.74.23.11162-11172.2000.
- Johannsen et al. 2004 virion proteome. DOI 10.1073/pnas.0407320101.

No published EBV Cys55 mutant was found.

## Ligands

None.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–32 | Signal peptide | uniprot |
| ecto | 33–69 | Virion-surface ectodomain | uniprot |
| joh33 | 33–53 | Johannsen 2004 gN peptide S33–Y53 | literature |
| pep44 | 44–55 | Anti-gN peptide 44–55 | literature |
| cys55 | 55 | Cys55, predicted interchain disulfide with gM | uniprot |
| pep55 | 55–69 | Anti-gN peptide 55–69 | literature |
| lake44 | 44–69 | Lake 2000 combined immunogen 44–69 | literature |
| tm | 70–90 | Transmembrane helix | uniprot |
| ctail | 91–102 | Cytoplasmic tail | uniprot |

### ecto 33–69 and cys55

function: Lake et al. 1998: mature gN is 15 kDa and carries alpha 2,6-sialic acid; processing requires gM. The same paper named antipeptide windows 44–55 and 55–69, recorded as nested literature segments. UniProt ectodomain 33–69 and Cys55 disulfide stay UniProt. No published EBV Cys55 mutant or glycan-site mutant was found.

### pep44 44–55 and pep55 55–69

function: Lake et al. 1998 raised anti-gN to synthetic peptides corresponding to predicted BLRF1 residues 44–55 and 55–69. Catalog P03196 44–55 is TEAQDQFYSYTC and 55–69 is CNADTFSPSLTSFAS. Lake & Hutt-Fletcher 2000 later described the combined immunogen as residues 44–69. Nested lake44 is now its own literature row for that combined window. Nested joh33 records Johannsen et al. 2004 S33–Y53.

homologNote: No KSHV or HSV-1 peptide of this EBV sequence was used in the papers read here.

homologNote: HSV-1 gN is generally not described as a typical N-glycoprotein in the same way as EBV gN; Striebinger 2016 maps HSV-1 Cys46. Koyano 2003: KSHV gN is N-glycosylated. Those are homolog results.

### tm and ctail

function: UniProt topology. No published EBV mutant of the TM or tail was found. No published structure was found.

homologNote: HSV-1 Karska et al. 2023 NMR of the UL49.5 N-terminal peptide is an HSV-1 structure. DOI 10.1016/j.bbamem.2023.184200.

## Whole-protein EBV function

UniProt P03196 FUNCTION: maturation of gM and modulation of fusion; virion morphogenesis. Lake 1998 and Lake 2000 are the EBV primary papers. The 2000 virus lacks both gN and detectable gM.

## Gaps

- No experimental structure.
- Cys55 is HAMAP, not an EBV mutant.
- Literature is thin for residue-level section cuts.
- Zmasek 2019 places HSV-1 gN in a separate SOG from gamma gN; catalog still pairs them.

## Citations

- Johannsen et al. 2004. DOI 10.1073/pnas.0407320101. PMID 15534216.
- Karska et al. 2023. DOI 10.1016/j.bbamem.2023.184200. PMID 37517559.
- Koyano et al. 2003. DOI 10.1099/vir.0.18941-0. PMID 12771417.
- Lake, Molesworth & Hutt-Fletcher 1998. J Virol 72:5559–5564. DOI 10.1128/jvi.72.7.5559-5564.1998. PMID 9621013.
- Lake & Hutt-Fletcher 2000. J Virol 74:11162–11172. DOI 10.1128/jvi.74.23.11162-11172.2000. PMID 11070013.
- Striebinger et al. 2016. DOI 10.3390/v8030083. PMID 26999189.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
