# HSV-1 UL5 literature annotation

Priority chain: HSV-1 strain 17 UL5, UniProt P10189, 882 aa (sequence version 3).
Homologs: EBV B95-8 BBLF4, UniProt P03214, 809 aa; KSHV GK18 ORF44, UniProt Q2HR89, 788 aa.
This file is HSV-1-priority.

## Homolog call

Same helicase set. ICTV Table 2 names UL5. Zmasek et al. 2019 lists UL5 / BBLF4 / ORF44. Crute et al. 1989: UL5, UL8, and UL52 form the helicase–primase complex. DOI 10.1073/pnas.86.7.2186.

MSA: HSV–EBV 38.2% id / 57.2% sim, n=785; HSV–KSHV 35.7% id / 56.0% sim, n=768.

## Domain / core cut

Experimental structures exist for HSV-1 UL5 in the helicase–primase complex. RCSB UniProt search for P10189 returned 9NDT, 9NE0, 9NEE, 9NEL, 9NN2, 9NNP, 9NQP, 9UT1, 9UT3, 9UT5, 9UT6, 9VLQ.

Published cuts:

- Baranovskiy et al. 2025: UL5 is an SF1 helicase. Conserved residues named: G100, G102, K103, D249, E250, Q294, R345, R841. 9NQP models UL5 33–882. DOI 10.1126/sciadv.adz1989.
- Zhu & Weller 1992: substitutions in the six conserved motifs abolish origin-plasmid replication; motif mutants still bind UL8 and UL52. DOI 10.1128/jvi.66.1.469-479.1992.
- Graves-Woodward & Weller 1996: G815A keeps helicase and primase activities of the UL5–UL52 subcomplex but raises the Km for ssDNA and lowers ssDNA-dependent ATPase kcat. DOI 10.1074/jbc.271.23.13629.
- Yao et al. 2025: pritelivir and amenamevir bind a pocket that includes UL5 N98, N343, K356, E359, and Y882. DOI 10.1038/s41564-025-02168-4.
- Wu et al. 2025: 9VLQ is the primosome with ssDNA, ADP, and Mg. DOI 10.1038/s41421-025-00855-4.
- Sato et al. 2026: inhibitor-bound HPC structures 9UT1–9UT7. DOI 10.1016/j.chembiol.2026.03.006.

UniProt P10189: disordered 1–29; binding site 97–104. Strain 17 sequence 97–104 is GNAGSGKS, K103.

Recommended overlay core if HSV-1 is priority: UL5 33–882, the 9NQP modeled span. Current EBV-priority overlay fits HSV n = 604, RMSD 1.42 Å, on BBLF4 13–809. Do not seat HSV ligands on the EBV overlay.

## Ligands

Experimental complexes only, on HSV-1 structures. Not seated on this trio.

| PDB | Ligands observed | Paper |
| --- | --- | --- |
| 9NQP | pritelivir, DNA | Baranovskiy et al. 2025 |
| 9NN2 | amenamevir, DNA, Zn on UL52 | Baranovskiy et al. 2025 |
| 9VLQ | ADP, Mg, DNA | Wu et al. 2025 |
| 9UT1 / 9UT3 | amenamevir, DNA, Zn | Sato et al. 2026 |
| 9UT5 / 9UT6 | pritelivir, DNA, Zn | Sato et al. 2026 |

## Sections (HSV-1 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| ntip | 1–32 | Unmodeled N-terminus in 9NQP | literature |
| motif1 | 97–104 | Motif I, Walker A GNAGSGKS | literature |
| k103 | 103 | Walker lysine K103 | literature |
| motif2 | 249–250 | Motif II D249 E250 | literature |
| hpi | 343–359 | HPI-contact residues N343, K356, E359 | literature |
| g815 | 815 | Motif V G815 | literature |
| y882 | 882 | Y882, HPI contact | literature |
| g102 | 102 | Gly102, motif I | literature |
| motif3 | 290–294 | Motif III G290 and Q294 | literature |
| r345 | 345 | Arg345, motif IV | literature |
| t809 | 809 | Thr809, motif V | literature |
| y836 | 836 | Tyr836, motif VI | literature |
| r841 | 841 | Arg841, motif VI | literature |

function: Zhu & Weller 1992 for motif requirement, including G102V and K103A; Graves-Woodward & Weller 1996 for G815A; Graves-Woodward et al. 1997 for G102V, DE249/250AA, G290S, R345K, T809I, and Y836A; Yao et al. 2025 and Baranovskiy et al. 2025 for HPI contacts, named motif residues, and modeled span; Wu et al. 2025 for ADP/Mg at the ATPase site.

homologNote: MSA pairs UL5 K103 with BBLF4 K78 and ORF44 K79. Those EBV/KSHV lysines have no published HPI mutant. Do not transfer pritelivir resistance onto BBLF4 or ORF44.

## Gaps

- Strain-17 UL5 model is present; HSV overlay n = 604, RMSD 1.42 Å.
- Yao structures prepared with ATP-γ-S did not retain a modeled nucleotide in the entries previously inspected.

## Citations

- Baranovskiy et al. 2025. DOI 10.1126/sciadv.adz1989.
- Crute et al. 1989. DOI 10.1073/pnas.86.7.2186. PMID 2538835.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Graves-Woodward & Weller 1996. J Biol Chem 271:13629–13635. DOI 10.1074/jbc.271.23.13629. PMID 8662872.
- Graves-Woodward et al. 1997. J Biol Chem 272:4623–4630. DOI 10.1074/jbc.272.7.4623. PMID 9020191.
- Sato et al. 2026. DOI 10.1016/j.chembiol.2026.03.006. PMID 41990739.
- Wu et al. 2025. Cell Discov. DOI 10.1038/s41421-025-00855-4. PDB 9VLQ.
- Yao et al. 2025. DOI 10.1038/s41564-025-02168-4.
- Zhu & Weller 1992. DOI 10.1128/jvi.66.1.469-479.1992. PMID 1309257.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
