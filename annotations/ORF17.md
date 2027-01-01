# KSHV ORF17 literature annotation

Priority chain: KSHV GK18 ORF17 / protease-scaffold, UniProt Q2HRB6, 534 aa (sequence version 1).
Homologs: EBV B95-8 BVRF2, UniProt P03234, 605 aa; HSV-1 strain 17 UL26, UniProt P10210, 635 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

Nested assembly protein ORF17.5 is not a separate catalog gene.

## Homolog call

Same protease-scaffolding set as BVRF2.md. Zmasek et al. 2019: UL26 / BVRF2 / ORF17. DOI 10.1016/j.virol.2019.01.005.

MSA: KSHV–EBV 37.7% id / 54.6% sim, n=504; KSHV–HSV-1 25.9% id / 41.1% sim, n=487.

## Domain / core cut

Unal et al. 1997: mature KSHV protease and assembly protein predicted 230 and 283 residues. R-site Tyr-Leu-Lys-Ala*Ser-Leu-Ile-Pro; M-site Arg-Leu-Glu-Ala*Ser-Ser-Arg-Ser. DOI 10.1128/jvi.71.9.7030-7038.1997. PMID 9261433.

UniProt Q2HRB6: assemblin 1–230; assembly protein 231–534; R-site 230–231; M-site 512–513; active sites 46, 114, 134 (HAMAP); NLS 336–342; MCP interaction 514–534; mutagenesis 114: reduced autoproteolysis.

2000 crystal abstract: catalytic triad Ser114, His46, and His157. UniProt lists His134 as the third HAMAP active site. Both numbers are recorded; they are not silently merged.

Iwaisako et al. 2021: ORF17 required for KSHV capsid maturation; R-site and protease-dead mutants failed to restore capsidated virion production. DOI 10.1016/j.virol.2021.02.009. PMID 33735753.

Crystals: 1FL1 (2000, 2.20 Å, residues 1–230), 2PBK (2007, 1.73 Å), 4P2T and 4P3H (2014, 2.15 Å and 1.45 Å). Primary citations on RCSB: 1FL1 DOI 10.1021/bi001019h PMID 11041844; 2PBK DOI 10.1016/j.jmb.2007.07.073 PMID 17870089; 4P2T/4P3H DOI 10.1021/bi5003234 PMID 24977643.

Recommended overlay core if KSHV is priority: ORF17 1–230, the protease domain of Unal 1997 and 1FL1.

## Ligands

| PDB | Method | Resolution | Ligand | Notes |
| --- | --- | --- | --- | --- |
| 1FL1 | X-ray | 2.20 Å | K | Potassium ion. Reiling et al. 2000. |
| 2PBK | X-ray | 1.73 Å | ACT; hexapeptide phosphonate inhibitor | Inhibitor is a polymer entity, not a small-molecule CCD ligand. |
| 4P2T | X-ray | 2.15 Å | DMS; 24Q | Allosteric inhibitor 24Q. |
| 4P3H | X-ray | 1.45 Å | DMS; GOL; 25G | Allosteric inhibitor 25G. |

Do not seat these KSHV inhibitors on EBV BVRF2.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| protease | 1–230 | Assemblin protease | literature |
| scaffold | 231–512 | Assembly protein body | literature |
| msite | 513–534 | Post-M-site tail | literature |

### protease 1–230 — Assemblin protease

function: Unal et al. 1997 mature protease 230 residues. PDB 1FL1 chains 1–230. UniProt mutagenesis 114 reduced autoproteolysis. 2000 abstract names Ser114 in the catalytic triad.

homologNote: EBV protease crystal is BVRF2 1–235. HSV-1 protease domain is UL26 1–247.

### scaffold 231–512 — Assembly protein body

function: Unal et al. 1997 assembly protein. M-site cleavage after Ala512.

homologNote: EBV BdRF1 starts at BVRF2 residue 261. Nested KSHV ORF17.5 is not a catalog gene.

### msite 513–534 — Post-M-site tail

function: UniProt MCP interaction 514–534. Chain ends at 534.

homologNote: EBV M-site leaves BVRF2 569–605.

## Whole-protein KSHV function

Unal et al. 1997 and Iwaisako et al. 2021: ORF17 protease-scaffold required for capsid maturation. UniProt FUNCTION is HAMAP plus papers.

## Gaps

- 2PBK, 4P2T, and 4P3H author lists were taken from RCSB titles; full author lists were not re-read.
- ORF17.5 is not a catalog gene.
- Current EBV-priority overlay is BVRF2 envelope 4–235. KSHV n = 208, RMSD 1.19 Å; HSV n = 180, RMSD 1.47 Å.

## Citations

- 2000. Functional consequences of the Kaposi's sarcoma-associated herpesvirus protease structure: regulation of activity and dimerization by conserved structural elements. Biochemistry. DOI 10.1021/bi001019h. PMID 11041844.
- 2007. Substrate modulation of enzyme activity in the herpesvirus protease family. J Mol Biol. DOI 10.1016/j.jmb.2007.07.073. PMID 17870089.
- 2014. Broad-spectrum allosteric inhibition of herpesvirus proteases. Biochemistry. DOI 10.1021/bi5003234. PMID 24977643.
- 2021. Kaposi's sarcoma-associated herpesvirus ORF17 plays a key role in capsid maturation. Virology. DOI 10.1016/j.virol.2021.02.009. PMID 33735753.
- Unal et al. 1997. J Virol 71:7030–7038. DOI 10.1128/jvi.71.9.7030-7038.1997. PMID 9261433.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
