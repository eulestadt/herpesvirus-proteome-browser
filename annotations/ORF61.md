# KSHV ORF61 literature annotation

Priority chain: KSHV GK18 ORF61, UniProt Q2HR67, 792 aa.
Homologs: EBV B95-8 BORF2, UniProt P03190, 826 aa; HSV-1 strain 17 UL39, UniProt P08543, 1137 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.

## Homolog call

Same RNR large-subunit set as BORF2.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF61 | Q2HR67 | GK18 | 792 |
| EBV | BORF2 | P03190 | B95-8 | 826 |
| HSV-1 | UL39 | P08543 | 17 | 1137 |

Sources: ICTV Table 2 names ORF61 as gammaherpesvirus RNR subunit 1; Zmasek et al. 2019 lists UL39 / BORF2 / ORF61; Cheng et al. 2019 and Cheng et al. 2019 J Virol treat ORF61 as the KSHV RNR large subunit that binds APOBEC3 proteins. DOI 10.1099/jgv.0.001673; DOI 10.1016/j.virol.2019.01.005; DOI 10.1038/s41564-018-0284-6; DOI 10.1128/jvi.01539-19.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 44.4% id / 61.0% sim, n=747
- KSHV–HSV-1: 35.5% id / 54.6% sim, n=722

Wang, Chen & Chen 2010: ORF61 and ORF60 are early-lytic genes activated by ORF50. DOI 10.1016/j.virol.2009.11.031.

## Domain / core cut

No experimental structure of ORF61. RCSB UniProt search for Q2HR67 returned no hits. PDBe returned 404. UniProt Q2HR67 has no PDB xref.

Published experimental cuts on ORF61:

- Luoto et al. 2025: C-terminal IPAM is required for filamentous aggregates, A3B co-IP, A3B relocalization, and efficient replication in A3B-positive cells. Methods: the IPAM within ORF61 (aa positions 697–701) was mutated by two alanine substitutions (PFVDQ to PFVAA) in the recombinant virus, and by four alanine substitutions (PFVDQ to PAAAA) in a plasmid construct. Catalog Q2HR67 residues 697–701 are PFVDQ. DOI 10.1128/jvi.00789-25.
- Cheng et al. 2019: ORF61 binds and relocalizes A3B. No ORF61 deletion map in that paper.

Database / computational:

- UniProt Q2HR67: active sites 415, 417, 419; disulfide 216–431; electron-transfer sites 737–738; thioredoxin sites 788 and 791; disordered 758–781. HAMAP features, not a KSHV crystal.
- AlphaFold of Q2HR67: pLDDT < 50 at 1–8 and 785–792. Pipeline overlay of this trio is EBV-priority core 6–730.

Recommended overlay core if KSHV is priority: ORF61 residues that MSA-pair with EBV 6–730, labeled homolog map of the BORF2 7RW6 span, not a KSHV crystal cut. That MSA span is KSHV 36–742.

## Ligands

None. No ORF61 PDB. Do not seat APOBEC3B from 7RW6 onto ORF61. 7RW6 is an EBV BORF2 complex.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–35 | N-terminus before the BORF2-modeled map | predicted |
| core | 36–742 | MSA map of BORF2 7RW6 span 6–730 | predicted |
| cat | 415–431 | UniProt catalytic cysteines | uniprot |
| yy | 737–738 | UniProt electron-transfer tyrosines | uniprot |
| ipam | 697–701 | IPAM PFVDQ, mutated by Luoto et al. 2025 | literature |
| ctail | 743–792 | C-terminus including UniProt disorder 758–781 | uniprot |

### nterm 1–35

function: UniProt chain starts at 1. AlphaFold pLDDT < 50 at 1–8. No published ORF61 point mutant in this tip. Luoto et al. 2025 place the IPAM in the C-terminal part, not here.

homologNote: MSA pairs KSHV 1–35 with EBV 1–5 only sparsely. EBV 7RW6 starts at His6. Do not copy EBV E8/D26/R39 onto ORF61.

### core 36–742

function: No KSHV crystal. UniProt catalytic cysteines 415/417/419 and disulfide 216–431 sit in this window. Cheng et al. 2019 and Luoto et al. 2025 show A3B binding; neither paper maps the KSHV contact residues.

homologNote: EBV Y134, Y481, and R484 are BORF2 A3B-contact residues (Shaban et al. 2022). MSA pairs EBV Y134 with KSHV Y165; EBV Y481 with KSHV E491; EBV R484 with KSHV Q494. Those KSHV residues have no published ORF61 mutant in the papers read here.

### ipam 697–701

function: Luoto et al. 2025 mutated ORF61 residues 697–701 from PFVDQ to PFVAA in the recombinant virus. The IPAM mutant lost filamentous aggregates, A3B co-IP, A3B relocalization, and efficient replication in A3B-positive cells. Catalog Q2HR67 residues 697–701 are PFVDQ.

homologNote: Luoto et al. 2025 aligned the IPAM across herpesvirus R1 proteins. EBV BORF2 and HSV-1 UL39 IPAM numbers stay on those pages. Do not copy EBV BORF2 residue cuts onto ORF61.

### ctail 743–792

function: UniProt disordered 758–781; Cys788 and Cys791. The Luoto et al. 2025 IPAM cut is nested at 697–701, inside the MSA map of the BORF2 7RW6 span, not inside this C-terminal window. Confidence of 743–792 stays UniProt.

homologNote: MSA pairs KSHV 743–792 with EBV 731–826. EBV 7RW6 does not model 731–826.

## Whole-protein KSHV function

ORF61 is the KSHV RNR large subunit (ICTV; Wang et al. 2010; UniProt Q2HR67). Luoto et al. 2025: ORF61 forms IPAM-dependent filamentous cytoplasmic aggregates and sequesters A3B, protecting viral genomes from A3B editing. Cheng et al. 2019 J Virol: ORF61 coprecipitates A3B and A3A and relocalizes them.

## Gaps

- No ORF61 structure and no ligand.
- Luoto et al. 2025 methods name IPAM 697–701 PFVDQ. Fig. 1A was not used as a second numbering source.
- No KSHV catalytic-site mutant paper was read.
- Pipeline core on the EBV-priority trio is BORF2 6–730. HSV-1 UL39 strain-17 ColabFold model is `/structures/BORF2/homolog_hsv.pdb`.

## Citations

- Cheng et al. 2019. DOI 10.1038/s41564-018-0284-6. PMID 30420783.
- Cheng et al. 2019 J Virol. DOI 10.1128/jvi.01539-19. PMID 31534038.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Luoto, Caragliano, Schneider et al. 2025. Kaposi’s sarcoma-associated herpesvirus ORF61 protein sequesters APOBEC3B in filamentous aggregates. J Virol. DOI 10.1128/jvi.00789-25.
- Shaban et al. 2022. DOI 10.1126/sciadv.abm2827. Homolog structure only.
- Wang, Chen & Chen 2010. Transcriptional regulation of the ORF61 and ORF60 genes of Kaposi’s sarcoma-associated herpesvirus. Virology 397:311–321. DOI 10.1016/j.virol.2009.11.031.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
