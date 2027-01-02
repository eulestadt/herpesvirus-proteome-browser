# HSV-1 UL6 literature annotation

Priority chain: HSV-1 strain 17 UL6 / portal, UniProt P10190, 676 aa (sequence version 1).
Homologs: EBV B95-8 BBRF1, UniProt P03213, 613 aa; KSHV GK18 ORF43, UniProt F5HGK9, 605 aa.
This file is HSV-1-priority. EBV and KSHV results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same portal set as BBRF1.md. Zmasek et al. 2019: UL6 / ORF43; EBV cell reads LMP2. Newcomb et al. 2001: UL6 forms the portal for DNA entry. DOI 10.1128/jvi.75.22.10923-10932.2001. PMID 11602732. UniProt P10190 recommended name Portal protein. McGeoch et al. 1988, DOI 10.1099/0022-1317-69-7-1531.

MSA: HSV-1–EBV 26.0% id / 46.1% sim, n=584; HSV-1–KSHV 24.4% id / 43.5% sim, n=581.

## Domain / core cut

RCSB UniProt search for P10190 returned 9OP4, 9OP5, 9OP8, 9OPB, 9OPC, and 9OPV (2025 capsid-form paper, DOI 10.1128/jvi.00504-25, PMID 40607812). Nonpolymer counts are 0. A numbered HSV-1 UL6 domain table from that 2025 paper was not extracted in this pass.

UniProt P10190 features:

- Chain 1–676
- Disordered 383–404 and 627–676
- Putative leucine zipper 422–443
- Interchain disulfides Cys166 and Cys254
- Mutagenesis 145: complete loss of nuclear localization
- Mutagenesis 166 and 254: complete loss of portal ring formation

Albright et al. 2011: disulfide bond formation required for portal function. DOI 10.1128/jvi.00123-11. PMID 21593161.
Yang, Wills & Baines 2009 leucine zipper paper: DOI 10.1128/jvi.00026-09. PMID 19224991. The recombinant deletion of codons 422 to 443 was made on HSV-1(F). Catalog P10190 and strain F UL6 are both 676 aa and share 422–443 LEGYINNLFGTIERLRETNAGL.
2003 UL6–UL28 interaction: DOI 10.1128/jvi.77.11.6351-6358.2003. PMID 12743292. Author list not re-read.

Recommended overlay core if HSV-1 is priority: no numbered HSV-1 domain table was extracted here. Do not copy EBV Li 2020 bounds onto UL6.

## Ligands

No small-molecule ligand. 9OP4–9OPV nonpolymer counts are 0.

## Sections (HSV-1 numbering)

| id | HSV | title | confidence |
| --- | --- | --- | --- |
| nls | 1–145 | N-terminal including nuclear-localization mutant | uniprot |
| cys166 | 146–166 | Cys166 disulfide window | literature |
| mid | 167–253 | Mid-chain | uniprot |
| cys254 | 254–254 | Cys254 | literature |
| zipper | 255–443 | Including putative leucine zipper 422–443 | uniprot |
| zip422 | 422–443 | Yang 2009 UL6 deletion 422–443 | literature |
| ctail | 444–676 | C-terminal including disordered 627–676 | uniprot |
| c145a | 145 | Albright 2011 C145A | literature |
| nell_d198 | 198–295 | Nellissery 2007 Δ198–295 | literature |
| nell_d322 | 322–416 | Nellissery 2007 Δ322–416 | literature |
| nell_d409 | 409–473 | Nellissery 2007 Δ409–473 | literature |
| nell_lz | 429–436 | Nellissery 2007 L429E/L436E | literature |

### nls 1–145 — N-terminal including nuclear-localization mutant

function: UniProt mutagenesis 145: complete loss of nuclear localization. Nested literature row c145a records Albright et al. 2011 KOS C145A. This 1–145 window stays uniprot.

homologNote: EBV Li et al. 2020 N-terminus 1–15 is unresolved; wing starts at 16.

### cys166 146–166 — Cys166 disulfide window

function: UniProt interchain disulfide Cys166; mutagenesis 166 complete loss of portal ring formation. Albright et al. 2011 disulfide requirement.

homologNote: Machón et al. 2019 noted a putative HSV-1 Cys166–Cys254 disulfide when discussing the EBV portal. That comparison is in an EBV paper.

### mid 167–253 — Mid-chain

function: No published HSV-1 domain bound in this window was extracted here.

homologNote: EBV Li et al. 2020 crown and wing segments occupy the MSA-paired region.

### cys254 254–254 — Cys254

function: UniProt interchain disulfide Cys254; mutagenesis 254 complete loss of portal ring formation.

homologNote: EBV BBRF1 does not carry a UniProt Cys254 feature.

### zipper 255–443 — Including putative leucine zipper 422–443

function: UniProt putative leucine zipper 422–443; disordered 383–404. Yang, Wills & Baines 2009 deletion 422–443 is nested as literature zip422. This 255–443 window stays uniprot.

### zip422 422–443 — Yang 2009 UL6 deletion 422–443

function: Yang, Wills & Baines 2009 deleted UL6 codons 422 to 443. Amino acids 422 to 443 were critical for coimmunoprecipitation with pUL15 and necessary for interaction with pUL28; dispensable for portal incorporation into capsids; necessary for DNA cleavage and packaging. Catalog P10190 422–443 is LEGYINNLFGTIERLRETNAGL. Strain F UL6 shares that 422–443 string. EBV Li et al. 2020 bounds were not copied onto UL6.

homologNote: MSA maps of UL6 422–443 onto EBV or KSHV are alignment output, not EBV or KSHV paper cuts.

homologNote: EBV clip is Li et al. 2020 281–473.

### ctail 444–676 — C-terminal including disordered 627–676

function: UniProt disordered 627–676. Chain ends at 676.

homologNote: EBV chain ends at 613; KSHV chain ends at 605.

Live `BBRF1.json` `segmentsByPriority.hsv` now also carries nested literature rows c145a, nell_d198, nell_d322, nell_d409, and nell_lz. Covering nls, zipper, and zip422 rows stay.

## Whole-protein HSV-1 function

Newcomb et al. 2001: UL6 is the portal. UniProt FUNCTION is family portal text. 2025 PDBs show UL6 in A-, B-, C-, and D-capsid portal reconstructions.

## Gaps

- No numbered HSV-1 UL6 domain table was extracted from the 2025 paper.
- Yang, Wills & Baines 2009 author list was re-read. The 2003 UL6–UL28 paper still lacks a re-read author list.
- No small-molecule ligand.

## Citations

- 2001. The UL6 gene product forms the portal for entry of DNA into the herpes simplex virus capsid. J Virol 75:10923–10932. DOI 10.1128/jvi.75.22.10923-10932.2001. PMID 11602732.
- 2003. Herpes simplex virus type 1 portal protein UL6 interacts with the putative terminase subunits UL15 and UL28. J Virol 77:6351–6358. DOI 10.1128/jvi.77.11.6351-6358.2003. PMID 12743292.
- Yang, Wills & Baines 2009. The putative leucine zipper of the UL6-encoded portal protein of herpes simplex virus 1 is necessary for interaction with pUL15 and pUL28 and their association with capsids. J Virol 83:4557–4564. DOI 10.1128/jvi.00026-09. PMID 19224991.
- Albright et al. 2011. Disulfide bond formation in the herpes simplex virus 1 UL6 protein is required for portal ring formation and genome encapsidation. J Virol. DOI 10.1128/jvi.00123-11. PMID 21593161.
- Nellissery et al. 2007. A putative leucine zipper within the herpes simplex virus type 1 UL6 protein is required for portal ring formation. J Virol. DOI 10.1128/JVI.00739-07.
- 2025. Structure of a new capsid form and comparison with A-, B-, and C-capsids. J Virol. DOI 10.1128/jvi.00504-25. PMID 40607812.
- Machón et al. 2019. Nat Commun. DOI 10.1038/s41467-019-11706-8. PMID 31467275.
- McGeoch et al. 1988. J Gen Virol 69:1531–1574. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
