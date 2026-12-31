# HSV-1 UL5 literature annotation

Priority chain: HSV-1 strain 17 UL5, UniProt P10189, 882 aa (sequence version 3).
Homologs: EBV B95-8 BBLF4, UniProt P03214, 809 aa; KSHV GK18 ORF44, UniProt Q2HR89, 788 aa.
This file is HSV-1-priority.

## Homolog call

Same helicase set. ICTV Table 2 names UL5. Zmasek et al. 2019 lists UL5 / BBLF4 / ORF44. Crute, Tsurumi & Lehman 1989: UL5, UL8, and UL52 form the helicase–primase complex. DOI 10.1073/pnas.86.7.2186.

MSA: HSV–EBV 38.2% id / 57.2% sim, n=785; HSV–KSHV 35.7% id / 56.0% sim, n=768.

## Domain / core cut

Experimental structures exist for HSV-1 UL5 in the helicase–primase complex. RCSB UniProt search for P10189 returned 9NDT, 9NE0, 9NEE, 9NEL, 9NN2, 9NNP, 9NQP, 9UT1, 9UT3, 9UT5, 9UT6, 9VLQ. UniProt P10189 lists the same set and has an empty AlphaFoldDB xref.

Published cuts:

- Baranovskiy et al. 2025: UL5 is an SF1 helicase with domains 1A, 1B, 1C, 2A, 2B, 2C. Motifs I, IA, II, III in 1A; V and VI in 2A; IV in the 1A–2A linker. Conserved residues named: G100, G102, K103, D249, E250, Q294, R345, R841. 9NQP models UL5 33–882. DOI 10.1126/sciadv.adz1989.
- Bermek & Williams 2021 review: motif I 95–108, IA 116–133, II 245–255, III 286–297, IV 342–350, V 807–816, VI 834–842. DOI 10.1098/rsob.210011.
- Zhu & Weller 1992: substitutions in the six conserved motifs abolish origin-plasmid replication; motif mutants still bind UL8 and UL52. DOI 10.1128/jvi.66.1.469-479.1992.
- Graves-Woodward & Weller 1996: G815A keeps helicase and primase activities of the UL5–UL52 subcomplex but raises the Km for ssDNA and lowers ssDNA-dependent ATPase kcat. DOI 10.1074/jbc.271.23.13629.
- Yao et al. 2025: pritelivir and amenamevir bind a pocket that includes UL5 N98, N343, K356, E359, and Y882. DOI 10.1038/s41564-025-02168-4.
- Wu et al. 2025: 9VLQ is the primosome with ssDNA, ADP, and Mg. DOI 10.1038/s41421-025-00855-4.
- Sato et al. 2026: inhibitor-bound HPC structures 9UT1–9UT7. DOI 10.1016/j.chembiol.2026.03.006.

UniProt P10189: disordered 1–29; binding site 97–104.

Recommended overlay core if HSV-1 is priority: UL5 33–882, the 9NQP modeled span. Current pipeline has no HSV PDB for this trio.

## Ligands

Experimental complexes only. Ligand IDs were read from RCSB chemical components.

| PDB | Ligands observed | Paper |
| --- | --- | --- |
| 9NQP | pritelivir (A1BXB), DNA | Baranovskiy et al. 2025 |
| 9NN2 | amenamevir (A1BXD), DNA, Zn on UL52 | Baranovskiy et al. 2025 |
| 9NNP | DNA, Zn on UL52 | Baranovskiy et al. 2025 |
| 9NEE / 9NE0 | pritelivir (A1BXB) | Yao et al. 2025 |
| 9NEL | amenamevir (A1BXD) | Yao et al. 2025 |
| 9VLQ | ADP, Mg, DNA | Wu et al. 2025 |
| 9UT1 / 9UT3 | amenamevir, DNA, Zn | Sato et al. 2026 |
| 9UT5 / 9UT6 | pritelivir, DNA, Zn | Sato et al. 2026 |

Yao apo/substrate preparations 9NDT, 9NDQ, 9NDA, 9NDZ, 9NEB did not contain a modeled inhibitor in the coordinate files read here. 9NDQ/9NDT/9NDZ/9NE0 were prepared with forked DNA and ATP-γ-S; those substrates were not present as modeled ligands in the entries inspected. Do not seat ATP-γ-S.

PDB DOI pattern: 10.2210/pdb9NQP/pdb and the same form for the other IDs.

## Sections (HSV-1 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| ntip | 1–32 | Unmodeled N-terminus in 9NQP | literature |
| motif1 | 95–108 | Motif I, Walker A | literature |
| k103 | 103 | Walker lysine K103 | literature |
| motif2 | 245–255 | Motif II D249 E250 | literature |
| motif4 | 342–350 | Motif IV | literature |
| hpi | 343–359 | HPI-contact residues N343, K356, E359 | literature |
| motif5 | 807–816 | Motif V, G815 | literature |
| motif6 | 834–842 | Motif VI | literature |
| ctip | 882 | Y882, HPI contact | literature |

function sentences: Zhu & Weller 1992 for motif requirement; Graves-Woodward 1996 for G815A; Yao 2025 and Baranovskiy 2025 for HPI contacts and domain assignment; Wu 2025 for ADP/Mg at the ATPase site.

homologNote: MSA pairs UL5 K103 with BBLF4 K78 and ORF44 K79. UL5 K356 pairs with BBLF4 K309 and ORF44 K308. Those EBV/KSHV lysines have no published HPI mutant in the papers read here. Do not transfer pritelivir resistance onto BBLF4 or ORF44.

## Gaps

- Strain-17 AlphaFold model is missing; pipeline did not overlay HSV.
- Yao structures prepared with ATP-γ-S did not retain a modeled nucleotide in the inspected files.
- Baranovskiy ADPNP pose is a RecD2 graft, not a 9NQP ligand.

## Citations

- Baranovskiy, He, Suwa, Morstadt, Babayeva, Lim & Tahirov 2025. Sci Adv 11:eadz1989. DOI 10.1126/sciadv.adz1989.
- Bermek & Williams 2021. DOI 10.1098/rsob.210011. PMID 34102080.
- Crute, Tsurumi, Zhu, Weller, Olivo, Challberg, Mocarski & Lehman 1989. Proc Natl Acad Sci U S A 86:2186–2189. DOI 10.1073/pnas.86.7.2186. PMID 2538835.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Graves-Woodward & Weller 1996. J Biol Chem 271:13629–13635. DOI 10.1074/jbc.271.23.13629. PMID 8662872.
- Sato, Ishida, Miyagishi et al. 2026. Cell Chem Biol. DOI 10.1016/j.chembiol.2026.03.006. PMID 41990739.
- Wu, Jiang, Chen, Li, Zhang & Dong 2025. Cell Discov. DOI 10.1038/s41421-025-00855-4. PMID 41372195. PDB 9VLQ.
- Yao, Mercier, Nayak et al. 2025. Nat Microbiol. DOI 10.1038/s41564-025-02168-4.
- Zhu & Weller 1992. J Virol 66:469–479. DOI 10.1128/jvi.66.1.469-479.1992. PMID 1309257.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
