# EBV BBRF1 literature annotation

Priority chain: EBV B95-8 BBRF1 / portal, UniProt P03213, 613 aa (sequence version 1).
Homologs: KSHV GK18 ORF43, UniProt F5HGK9, 605 aa; HSV-1 strain 17 UL6, UniProt P10190, 676 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.
Overlay PDBs were not edited.

## Homolog call

Portal orthologs. Zmasek et al. 2019 DAIO Table 2 lists Portal protein_ABG as UL6 / ORF43, but the EBV column in the published table reads LMP2 rather than BBRF1. That EBV cell is treated as a table error. The pairing used here is UniProt recommended name Portal protein plus the experimental BBRF1 papers below.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BBRF1 | P03213 | B95-8 | 613 |
| KSHV | ORF43 | F5HGK9 | GK18 | 605 |
| HSV-1 | UL6 | P10190 | 17 | 676 |

Sources:

- UniProt P03213, F5HGK9, and P10190 recommended name Portal protein; similarity line herpesviridae portal protein family.
- Visalli et al. 2019: BBRF1 identified as the EBV portal; purified oligomers show clip, stem, and wing/crown. DOI 10.1016/j.virol.2019.01.003. PMID 30710799.
- Pavlova et al. 2013: BBRF1 deletion produced DNA-free particles; BBRF1 required for packaging. DOI 10.1128/jvi.02533-12. PMID 23236073.
- Machón et al. 2019: atomic structure of pBBRF1. DOI 10.1038/s41467-019-11706-8. PMID 31467275.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005. PMID 30660046. EBV portal cell reads LMP2.
- Baer et al. 1984, DOI 10.1038/310207a0.

Pairwise identity / similarity on `pipeline/work/BBRF1/msa.afa`:

- EBV–KSHV: 50.6% id / 69.5% sim, n=593
- EBV–HSV-1: 26.0% id / 46.1% sim, n=584
- KSHV–HSV-1: 24.4% id / 43.5% sim, n=581

Catalog homolog edge: “UniProt recommended name identity: portal protein.” Catalog `hasCore` is false. Pipeline `fit.json` uses core 477–574, a pLDDT island, and overlays the KSHV model.

## Domain / core cut

Two 2020 in situ papers and one 2019 recombinant structure published different domain bounds.

Li et al. 2020 in situ B95-8 portal, PDB 7BQT, 4.80 Å:

- Wing: 16–53, 133–160, 203–252
- Crown: 54–132, 161–202, 516–577
- Stem: 253–280, 474–497
- Clip: 281–473, unmodeled 285–432
- β-hairpin: 498–515
- DNA contacts: H79, K90, R155, R176
- Channel valve ~25 Å; clip tunnel 31 Å
- DOI 10.1038/s41422-020-0363-0. PMID 32620850.

Liu et al. 2020, docking recombinant PDB 6RVR into in situ maps:

- Clip: 280–473
- Stem: 251–279, 474–497
- Wing: 1–50, 138–171, 207–250
- β-hairpin: 498–513
- Wall: 51–137, 172–206, 514–613
- DOI 10.1038/s41564-020-0758-1. PMID 32719506.

Machón et al. 2019 recombinant portal, PDB 6RVR / 6RVS:

- Domains named wing, stem, and crown; N-terminal 16 residues unresolved; clip helices 288–433 unassigned; last ~40 residues not clearly visible
- Maps to UniProt Q3KSR9, EBV strain GD1, not catalog P03213
- DOI 10.1038/s41467-019-11706-8.

Section cuts below follow Li et al. 2020 in situ B95-8 numbering. Liu 2020 and Machón 2019 bounds are named here.

UniProt P03213: chain 1–613; Region 577–613 Disordered.

Visalli et al. 2019: BBRF1-HA cytoplasmic when expressed alone; cotransfection with BdRF1-V5 gave some nuclear colocalization.

Pavlova et al. 2013: ΔBBRF1 capsids were A- or B-type, devoid of DNA cores.

Pipeline core 477–574 overlaps Li 2020 stem, clip, and β-hairpin. It is not a paper domain bound.

Recommended overlay core for a later rebuild: EBV 253–515, Li et al. 2020 stem plus clip plus β-hairpin, omitting unmodeled clip 285–432 from the Kabsch fit if those residues are missing. If the pipeline keeps 477–574, the fit note must say pLDDT island.

## Ligands

No small-molecule ligand. RCSB UniProt search for P03213 returned only 7BQT. Nonpolymer and branched counts are 0. DNA densities are described in Li et al. 2020 and Liu et al. 2020; DNA is not a deposited ligand on 7BQT.

6RVR and 6RVS map to Q3KSR9, not P03213. Nonpolymer counts are 0.

| PDB | Method | Resolution | UniProt | Citation |
| --- | --- | --- | --- | --- |
| 7BQT | cryo-EM | 4.80 Å | P03213 | Li et al. 2020 |
| 6RVR | cryo-EM | 3.46 Å | Q3KSR9 GD1 | Machón et al. 2019 |
| 6RVS | cryo-EM | 3.59 Å | Q3KSR9 GD1 | Machón et al. 2019 |

## Sections (EBV numbering)

Li et al. 2020 domains are discontinuous. Sections below are contiguous slices that cover the Li 2020 names.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–15 | Unresolved N-terminus | literature |
| wing1 | 16–53 | Wing, first segment | literature |
| crown1 | 54–132 | Crown, first segment | literature |
| wing2 | 133–160 | Wing, second segment | literature |
| crown2 | 161–202 | Crown, second segment | literature |
| wing3 | 203–252 | Wing, third segment | literature |
| stem1 | 253–280 | Stem, first segment | literature |
| clip | 281–473 | Clip | literature |
| stem2 | 474–497 | Stem, second segment | literature |
| hairpin | 498–515 | β-hairpin channel valve | literature |
| crown3 | 516–577 | Crown, C-terminal segment | literature |
| ctail | 578–613 | Disordered C-tail | uniprot |

### nterm 1–15 — Unresolved N-terminus

function: Li et al. 2020 wing starts at 16. Machón et al. 2019: first 16 residues unresolved on the GD1 recombinant map.

homologNote: MSA pairs EBV 1–15 with KSHV 1–9 and HSV 1–24.

### wing1 16–53 — Wing, first segment

function: Li et al. 2020 wing includes 16–53. Liu et al. 2020 wing starts at 1. Portal wing contacts capsid floor.

homologNote: Gong et al. 2019 KSHV ORF43 wing is 9–45 and 126–245.

### crown1 54–132 — Crown, first segment

function: Li et al. 2020 crown includes 54–132. DNA contacts H79 and K90 sit here.

homologNote: MSA pairs H79 with KSHV 72 and HSV 88; K90 with KSHV 83 and HSV 107. Those homolog residues were not shown as DNA contacts in the papers used here.

### wing2 133–160 — Wing, second segment

function: Li et al. 2020 wing 133–160. DNA contact R155 sits here.

homologNote: MSA pairs R155 with KSHV 148 and HSV 174.

### crown2 161–202 — Crown, second segment

function: Li et al. 2020 crown 161–202. DNA contact R176 sits here.

homologNote: MSA pairs R176 with KSHV 169 and HSV 196.

### wing3 203–252 — Wing, third segment

function: Li et al. 2020 wing 203–252.

homologNote: Liu et al. 2020 wing ends at 250.

### stem1 253–280 — Stem, first segment

function: Li et al. 2020 stem 253–280.

homologNote: Gong et al. 2019 KSHV stem 246–272 and 454–477.

### clip 281–473 — Clip

function: Li et al. 2020 clip 281–473; 285–432 unmodeled and tentatively assigned to a turret. Clip helix 440–450 holds neighbouring stems. Liu et al. 2020 clip 280–473. Machón et al. 2019: residues 288–433 unassigned.

homologNote: Gong et al. 2019 KSHV clip 273–453, unmodeled 281–412.

### stem2 474–497 — Stem, second segment

function: Li et al. 2020 stem 474–497. Pipeline core 477–574 starts here.

homologNote: Liu et al. 2020 stem second segment is also 474–497.

### hairpin 498–515 — β-hairpin channel valve

function: Li et al. 2020 β-hairpin 498–515; channel valve ~25 Å. Liu et al. 2020 β-hairpin 498–513; fragment 503–509 visible in situ after DNA stabilization.

homologNote: Gong et al. 2019 KSHV β-hairpin 478–495.

### crown3 516–577 — Crown, C-terminal segment

function: Li et al. 2020 crown includes 516–577. Liu et al. 2020 wall includes 514–613.

homologNote: Gong et al. 2019 KSHV wall includes 496–553; C-terminal 554–605 disordered.

### ctail 578–613 — Disordered C-tail

function: UniProt P03213 disordered 577–613. Li et al. 2020 crown ends at 577. Machón et al. 2019 last ~40 residues not clearly visible on the GD1 map.

homologNote: KSHV ORF43 ends at 605; HSV-1 UL6 ends at 676.

## Whole-protein EBV function

Visalli et al. 2019: BBRF1 is the EBV portal. Machón et al. 2019 and Li et al. 2020: dodecameric portal. Pavlova et al. 2013: BBRF1 required for DNA packaging. Liu et al. 2020: in situ portal contacts DNA and periportal triplex Ta. UniProt FUNCTION cites Visalli 2019 and Pavlova 2013 plus HAMAP.

## Gaps

- Zmasek 2019 Table 2 EBV portal cell reads LMP2.
- Liu 2020 and Li 2020 domain bounds differ.
- 6RVR/6RVS are GD1 Q3KSR9, not B95-8 P03213.
- Pipeline core 477–574 is a pLDDT island; catalog hasCore is false.
- HSV-1 UL6 PDBs 9OP4–9OPV are strain 17 P10190; older HSV-1 portal maps were not used as BBRF1 ligands.
- No small-molecule ligand.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Gong et al. 2019. Cell. DOI 10.1016/j.cell.2019.07.035. PMID 31447177.
- Li et al. 2020. Cell Res 30:873–884. DOI 10.1038/s41422-020-0363-0. PMID 32620850.
- Liu et al. 2020. Nat Microbiol 5:1285–1298. DOI 10.1038/s41564-020-0758-1. PMID 32719506.
- Machón, Fàbrega-Ferrer, Zhou, Cuervo, Carrascosa, Stuart & Coll 2019. Atomic structure of the Epstein-Barr virus portal. Nat Commun 10:3891. DOI 10.1038/s41467-019-11706-8. PMID 31467275.
- Pavlova, Feederle, Gärtner, Fuchs, Granzow & Delecluse 2013. J Virol 87:2011–2022. DOI 10.1128/jvi.02533-12. PMID 23236073.
- Visalli, Schwartz, Patel & Visalli 2019. Identification of the Epstein Barr Virus portal. Virology 529:152–159. DOI 10.1016/j.virol.2019.01.003. PMID 30710799.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
