# HSV-1 UL8 literature annotation

Priority chain: HSV-1 strain 17 UL8, UniProt P10192, 750 aa (sequence version 1).
Homologs: EBV B95-8 BBLF2/BBLF3, UniProt P30118, 709 aa; KSHV GK18 ORF40, UniProt Q2HR92, 669 aa.
This file is HSV-1-priority. EBV and KSHV results stay in homolog notes.
Overlay PDBs were not edited.

Catalog id confirmed: UL8, trioId BBLF2.

## Homolog call

Same helicase-primase accessory set as BBLF2.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| HSV-1 | UL8 | P10192 | 17 | 750 |
| EBV | BBLF2/BBLF3 | P30118 | B95-8 | 709 |
| KSHV | ORF40 | Q2HR92 | GK18 | 669 |

Sources: Zmasek et al. 2019 DAIO Table 2, UL8 / BBLF2/BBLF3, DOI 10.1016/j.virol.2019.01.005; Fixman et al. 1992 BBLF2/3 as UL8 homolog, DOI 10.1128/JVI.66.8.5030-5039.1992; Crute et al. 1989, HSV-1 helicase-primase is UL5/UL8/UL52, DOI 10.1073/pnas.86.7.2186. PMID 2538835; UniProt P10192 recommended name DNA helicase/primase complex-associated protein.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- HSV-1–EBV: 21.6% id / 33.7% sim, n=587
- HSV-1–KSHV: 19.7% id / 36.5% sim, n=594

## Domain / core cut

Baranovskiy et al. 2025 cryo-EM of HSV-1 helicase-primase. Fig. 1A domain bounds, UL8 numbering:

- NTD: 1–146
- EXO: 146–352
- Palm: 352–429
- Fingers: 429–469
- Palm: 469–582
- Thumb: 582–750

DOI 10.1126/sciadv.adz1989. PMID 41202142.

Yao et al. 2025: UL8 adopts a DNA polymerase-like fold with fingers, palm, and thumb; the thumb contacts the UL52 AEP domain. No numbered domain table was extracted from that paper’s main text. DOI 10.1038/s41564-025-02168-4. PMID 41188384.

Sato et al. 2026: UL8 is polymerase-like and lacks catalytic metal ligands and the basic DNA-binding surface; UL8 R640 and L748 contact UL52 E511 and R437. DOI 10.1016/j.chembiol.2026.03.006. PMID 41990739.

Baranovskiy et al. 2025: A49 mutant R640A–D642A–E644A and A53 mutant R677A–R678A; R640A disrupts an intersubunit salt bridge.

McLean et al. 1994: UL9 interacts specifically with UL8. DOI 10.1099/0022-1317-75-10-2699. PMID 7931156.
Marsden et al. 1997: UL30 catalytic subunit interacts with the C terminus of UL8. DOI 10.1128/JVI.71.9.6390-6397.1997. PMID 9261356. The paper title names the C terminus; this pass did not extract a residue window from the full text.

UniProt P10192: chain 1–750. No signal peptide.

RCSB UniProt search for P10192 returned 15 cryo-EM entries: 9NDA, 9NDQ, 9NDZ, 9NEB, 9NN2, 9NNP, 9NQP, 9UT1, 9UT4, 9UT5, 9UT7, 9YC9, 9YCP, 9YCT, 9YCV. Modeled UL8 is full-length or 1–747.

No published EBV or KSHV core cut exists to overlay. Pipeline fit.json has no core.

## Ligands

UL8 itself has no dedicated small-molecule ligand in these entries. Helicase-primase inhibitors sit in the complex and, in the papers, bind UL5. Zn is reported on UL52. Those complexes are listed so the overlay does not invent a UL8 pocket.

| PDB | Method | Resolution | Complex ligands on RCSB | UL8 UniProt | Notes |
| --- | --- | --- | --- | --- | --- |
| 9NDA | cryo-EM | 2.90 Å | none deposited | P10192 1–747 | Yao et al. 2025. Entry title names amenamevir; RCSB lists no nonpolymer. Partner body 9NEL also has no deposited ligand. |
| 9NEB | cryo-EM | 2.80 Å | none deposited | P10192 | Yao et al. 2025. Entry title names pritelivir; RCSB lists no nonpolymer. Partner 9NEE likewise empty. |
| 9NDQ / 9NDZ | cryo-EM | 3.00 Å | none deposited | P10192 | Yao et al. 2025 substrate-prepared samples. |
| 9NNP | cryo-EM | 3.20 Å | ZN | P10192 1–750 | Baranovskiy et al. 2025, forked DNA, no inhibitor. |
| 9NN2 | cryo-EM | 3.10 Å | ZN; amenamevir | P10192 | Baranovskiy et al. 2025. |
| 9NQP | cryo-EM | 3.20 Å | ZN; pritelivir | P10192 | Baranovskiy et al. 2025. |
| 9UT1 | cryo-EM | 3.14 Å | ZN; amenamevir | P10192, chimeric with SMT3 | Sato et al. 2026. |
| 9UT5 | cryo-EM | 3.32 Å | ZN; pritelivir | P10192, chimeric with SMT3 | Sato et al. 2026. |
| 9UT4 / 9UT7 | cryo-EM | 2.91 / 3.08 Å | none deposited | P10192, chimeric | Sato et al. 2026 primase-module entries. |
| 9YCV | cryo-EM | 2.80 Å | ZN; amenamevir | P10192 | Yu et al. 2026. DOI 10.1016/j.cell.2025.11.041. PMID 41468884. UL5/UL52 map to A0A5J6DVR7 / A0A5J6DWG4, not strain-17 P10189 / P10236. |
| 9YCT | cryo-EM | 3.70 Å | ZN; pritelivir | P10192 | Yu et al. 2026. Same non-strain-17 helicase/primase accessions. |
| 9YCP | cryo-EM | 2.90 Å | ZN; IM-250 (A1CHB) | P10192 | Yu et al. 2026. |
| 9YC9 | cryo-EM | 3.80 Å | ZN; pritelivir | P10192 | Yu et al. 2026 replication-fork complex with UL30/UL42. UL30 maps to H9E937. |

Do not seat these inhibitors on EBV BBLF2 or KSHV ORF40. Do not treat Zn as a UL8 ligand.

## Sections (HSV-1 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| ntd | 1–146 | N-terminal domain | literature |
| exo | 146–352 | Exonuclease-like domain | literature |
| palm1 | 352–429 | Palm, first piece | literature |
| fingers | 429–469 | Fingers | literature |
| palm2 | 469–582 | Palm, second piece | literature |
| thumb | 582–750 | Thumb | literature |
| r640 | 640–640 | UL52-contact salt-bridge residue | literature |
| ndel | 1–23 | N-terminal 23-residue deletion | literature |
| a23 | 254–257 | Muylaert A23 R254 D255 D257 | literature |
| a53 | 677–678 | A53 R677 R678 | literature |
| cdel | 718–750 | C-terminal 33-residue deletion | literature |

Baranovskiy Fig. 1A uses overlapping boundary residues (146, 352, 429, 469, 582). Sections keep those published bounds.

### ntd, exo, palm, fingers

function: Baranovskiy et al. 2025 domain bounds. Yao et al. 2025: polymerase-like fold. Sato et al. 2026: no catalytic metal ligands.

homologNote: MSA maps of these UL8 windows onto BBLF2 and ORF40 are alignment output, not EBV or KSHV paper cuts. EBV–HSV identity is 21.6%.

### thumb 582–750 and r640

function: Baranovskiy et al. 2025: thumb contacts UL52 MD; R640A breaks a salt bridge; A49 is R640A–D642A–E644A. Muylaert et al. 2012: A49 was temperature-sensitive and did not co-immunoprecipitate UL52. Sato et al. 2026: R640 and L748 contact UL52. Marsden et al. 1997: UL30 binds the UL8 C terminus. Barnard, Brown & Stow 1997: deleting the N-terminal 23 residues or the C-terminal 33 residues abolished transient replication. Muylaert et al. 2012: A23 R254A/D255A/D257A was lethal for replication and still bound UL52.

homologNote: MSA pairs UL8 R640 with EBV 616 and KSHV 574. Those homolog residues were not shown here to contact primase.

## Whole-protein HSV-1 function

Crute et al. 1989: UL5, UL8, and UL52 form the helicase-primase complex. UniProt P10192 FUNCTION is HAMAP and matches that complex membership. McLean et al. 1994: UL9 binds UL8. Marsden et al. 1997: UL30 binds the UL8 C terminus. Yao 2025, Baranovskiy 2025, Sato 2026, and Yu 2026 solved UL8 inside the helicase-primase complex.

## Gaps

- Baranovskiy domain bounds overlap by one residue at each join.
- Yao 2025 entries 9NDA/9NEL and 9NEB/9NEE have titles that name amenamevir or pritelivir, but RCSB lists no nonpolymer on those coordinates. Inhibitors that are actually deposited are on the Baranovskiy, Sato, and Yu entries.
- 9UT1/9UT4/9UT5/9UT7 use SMT3-UL8 chimeras.
- Yu et al. 2026 UL5/UL52/UL30 accessions are not the strain-17 catalog accessions.
- Marsden 1997 C-terminal window was not residue-mapped in this pass.
- No EBV or KSHV experimental structure.
- Pipeline fit remains null. The strain-17 UL8 model is shown as an unfitted homolog ribbon.

## Citations

- Barnard, Brown & Stow 1997. Virology 237:97–106. DOI 10.1006/viro.1997.8763. PMID 9344911.
- Baranovskiy et al. 2025. Sci Adv 11:eadz1989. DOI 10.1126/sciadv.adz1989. PMID 41202142.
- Muylaert et al. 2012. J Biol Chem 287:33142–33152. DOI 10.1074/jbc.M112.356782. PMID 22851167.
- Crute et al. 1989. Proc Natl Acad Sci U S A 86:2186–2189. DOI 10.1073/pnas.86.7.2186. PMID 2538835.
- Fixman, Hayward & Hayward 1992. J Virol 66:5030–5039. DOI 10.1128/JVI.66.8.5030-5039.1992. PMID 1321285.
- Marsden et al. 1997. J Virol 71:6390–6397. DOI 10.1128/JVI.71.9.6390-6397.1997. PMID 9261356.
- McGeoch et al. 1988. J Gen Virol 69:1531–1574. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.
- McLean et al. 1994. J Gen Virol 75:2699–2706. DOI 10.1099/0022-1317-75-10-2699. PMID 7931156.
- Sato et al. 2026. Cell Chem Biol 33:720–731.e4. DOI 10.1016/j.chembiol.2026.03.006. PMID 41990739.
- Yao et al. 2025. Nat Microbiol 10:3191–3201. DOI 10.1038/s41564-025-02168-4. PMID 41188384.
- Yu et al. 2026. Cell 189:478–494.e18. DOI 10.1016/j.cell.2025.11.041. PMID 41468884.
- Zmasek et al. 2019. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
