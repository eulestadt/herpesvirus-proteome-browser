# HSV-1 UL9 — replication origin-binding protein

Literature pass for the herpesvirus proteome browser. HSV-1 papers and HSV-1 numbering only. Catalog homologs: none. Do not overlay UL9 on EBNA1 or LANA.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1, strain 17 |
| Gene | UL9 |
| UniProt | P10193 (OBP_HHV11), 851 aa, reviewed |
| Protein | Replication origin-binding protein |
| Sequence source | UniProt P10193 |

UniProt FUNCTION: docking protein that recruits replication proteins to viral origins; with ICP8, opens origin DNA. Homodimer. Interacts with ICP8, UL8, and UL42. Helicase ATP-binding domain 68–233; ATP-binding stretch 81–88. Sequence 81–88 is APMGSGKT.

## Homolog call

**none.** Catalog lists only `hsv: UL9`. EBV EBNA1 and KSHV LANA are latent origin-binding proteins of other viruses and are not sequence homologs of UL9. Do not superimpose them.

## Published domain / core cut

- Weir, Calder & Stow 1989: C-terminal 317 aa (residues 535–851) bind oriS. DOI 10.1093/nar/17.4.1409
- Arbuckle & Stow 1993: C-terminal 34 aa dispensable for binding; essential residues between 801 and 818. DOI 10.1099/0022-1317-74-7-1349
- Deb & Deb 1991: 269-aa segment with pseudo-leucine zipper and helix-turn-helix. DOI 10.1128/jvi.65.6.2829-2838.1991
- Stow et al. 1998: residues contributing to sequence-specific DNA binding. DOI 10.1006/viro.1997.8910
- Chattopadhyay & Weller 2007: N- and C-terminal portions of UL9 interact directly. DOI 10.1128/jvi.01204-07
- Huang et al. 2026: cryo-EM of UL9–DNA, PDB 9VJH, 3.70 Å; apo UL9 PDB 9VJI, 4.20 Å. RCSB maps both to P10193. DOI 10.1128/jvi.00271-26. PubMed 42429626. Paper: UL9–DNA model residues 19–843, unresolved loops 135–146, 267–283, and 431–456; apo SAP 748–799 disordered. Paper domain cuts: helicase 19–535, CTD 536–851, RecA1 40–242, RecA2 243–406 and 476–501, SAP 748–799, C-tail 834–851, CTD construct 536–851. K87A lost ATPase and helicase activity.
- Baranovskiy et al. 2026: UL9–ICP8–forked DNA, PDB 9ZGF, 3.10 Å. RCSB maps UL9 to P10193 and ICP8 to P04296. DOI 10.1093/nar/gkag580. PubMed 42283126. Paper: poor density precluded placement of UL9 1–19 and 266–282. Paper domain cuts: NTD 1–532, CTD 540–851, dsDBD 743–810, IBD 818–851.

Measured deposited Cα, author numbering equals catalog P10193, occupancy 1.00, sequence match 100%:

| PDB | Chain | Cα | Modeled UniProt | Internal gaps | Unmodeled |
| --- | --- | ---: | --- | --- | --- |
| 9VJH | A/B | 770 | 19–844 | 135–146, 267–283, 433–456, 694–696 | 1–18, 845–851 |
| 9VJI | A/B | 716 | 19–844 | 135–146, 267–283, 431–456, 694–696, 748–799 | 1–18, 845–851 |
| 9ZGF | C | 815 | 20–851 | 266–282 | 1–19 |

RCSB DBREF / construct bounds are not the modeled span: 9VJH and 9VJI DBREF 2–851 on an 880-residue Twin-Strep construct; 9ZGF DBREF 1–851. Deposit 9VJH ends at Cα 844, not the paper’s 843, and the 9VJH gap is 433–456 rather than 431–456 (Cα present at 431–432). Union of 9VJH and 9ZGF leaves 1–18 and 267–282 without Cα on either chain.

**Recommended overlay core:** none with another virus. The published functional split is N-terminal helicase / cooperative-binding half versus C-terminal DNA-binding domain 535–851.

## Ligands

DNA in 9VJH and 9ZGF. PDB 9ZGF also contains ATP-gamma-S (AGS) on the complex. Seat AGS only as a labeled experimental ligand of that complex, not as a free UL9 crystal nucleotide from an older structure. 9VJI is apo. DNA was not seated on the ColabFold ribbon.

## Sections (HSV-1 UL9 numbering)

| id | HSV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–67 | N-terminus before the helicase domain | uniprot |
| heli | 68–233 | Helicase ATP-binding domain | literature |
| atp | 81–88 | ATP-binding P-loop stretch | literature |
| mid | 234–534 | Linker between helicase and DNA-binding domain | predicted |
| dbd | 535–851 | C-terminal origin-binding domain | literature |
| ess | 801–818 | Essential DNA-binding window (nested) | literature |
| c34 | 818–851 | Dispensable C-terminal 34 aa | literature |

Modeled-span rule: a window is literature-badged from a structure paper only when every residue in that window has deposited Cα on an experimentally modeled chain. heli 68–233 and nested atp 81–88 lie entirely inside 9ZGF chain C. nterm 1–67 does not: 1–18 have no Cα on 9VJH or 9ZGF. mid 234–534 does not: 267–282 have no Cα on either chain. Residue-contact tables from the 2026 papers were not remapped into nested segments.

### nterm 1–67 — N-terminus before the helicase domain

function: UniProt N-terminus before the helicase domain, residues 1–67. Huang et al. 2026 PDB 9VJH models 19–67. Baranovskiy et al. 2026 PDB 9ZGF models 20–67. Residues 1–18 have no deposited Cα on either chain, so the window stays UniProt. No published HSV-1 point mutant names a residue in this window in the papers read here.

homologNote: No catalog homolog.

### heli 68–233 — Helicase ATP-binding domain

function: UniProt domain 68–233 helicase ATP-binding; binding site 81–88 ATP. Baranovskiy et al. 2026 PDB 9ZGF chain C models every residue 68–233. Huang et al. 2026 PDB 9VJH models 68–134 and 147–233; loop 135–146 is unresolved on 9VJH and modeled on 9ZGF. McGeoch, Dalrymple, Dolan, McNab, Perry, Taylor & Challberg 1988 placed UL9 among the seven genes required for origin-dependent DNA replication. DOI 10.1128/jvi.62.2.444-453.1988.

homologNote: No catalog homolog. Do not map this helicase domain onto EBV BBLF4 or HSV UL5; those are the replicative helicase, a different protein.

### atp 81–88 — ATP-binding P-loop stretch

function: UniProt ATP-binding stretch 81–88. Sequence on P10193 is APMGSGKT. 9VJH and 9ZGF both model every residue 81–88. Huang et al. 2026: K87A lost ATPase and helicase activity.

homologNote: Do not map this P-loop onto EBV BBLF4 or HSV UL5; those are the replicative helicase.

### mid 234–534 — Linker between helicase and DNA-binding domain

function: Linker 234–534 between the UniProt helicase domain and the Weir, Calder & Stow 1989 DNA-binding domain. Baranovskiy et al. 2026 PDB 9ZGF models 234–265 and 283–534; gap 266–282 has no deposited Cα. Huang et al. 2026 PDB 9VJH models 234–266, 284–432, and 457–534; gaps 267–283 and 433–456. Residues 267–282 are unmodeled on both chains, so the window stays predicted. No published residue series was remapped here.

homologNote: No catalog homolog.

### dbd 535–851 — C-terminal origin-binding domain

function: Weir, Calder & Stow 1989: C-terminal 317 aa bind oriS. Arbuckle & Stow 1993: residues 801–818 essential; last 34 aa dispensable. Weir & Stow 1990: two UL9 sites required for efficient oriS activity. Boehmer et al. 1994: UL9 associates with ICP8. McLean et al. 1994: UL9 interacts with UL8. Monahan et al. 1998: UL9 interacts with UL42. Baranovskiy et al. 2026 PDB 9ZGF models every residue 535–851. Huang et al. 2026 PDB 9VJH models 535–693 and 697–844; gap 694–696; 845–851 have no 9VJH Cα.

homologNote: EBNA1 binds oriP; that is EBV latent replication and is not a UL9 overlay.

## Gaps

- nterm 1–67 stays UniProt: residues 1–18 are outside both 2026 modeled chains.
- mid 234–534 stays predicted: residues 267–282 have no deposited Cα on 9VJH or 9ZGF.
- Helicase domain bounds 68–233 remain the UniProt cut; Huang et al. 2026 name helicase 19–535 and Baranovskiy et al. 2026 name NTD 1–532. Those paper domain cuts were recorded and were not used to rewrite the segment table.
- 2026 residue-contact tables were not remapped into nested segments.
- Catalog has no homolog.

## Citations

- Arbuckle & Stow 1993. J Gen Virol 74:1349–1355. DOI 10.1099/0022-1317-74-7-1349
- Baranovskiy et al. 2026. Nucleic Acids Res 54:gkag580. DOI 10.1093/nar/gkag580. PubMed 42283126. PDB 9ZGF.
- Boehmer et al. 1994. J Biol Chem 269:29329–29334. DOI 10.1016/s0021-9258(19)62048-x
- Chattopadhyay & Weller 2007. J Virol 81:13659–13667. DOI 10.1128/jvi.01204-07
- Deb & Deb 1991. J Virol 65:2829–2838. DOI 10.1128/jvi.65.6.2829-2838.1991
- Huang et al. 2026. J Virol 100. DOI 10.1128/jvi.00271-26. PubMed 42429626. PDB 9VJH, 9VJI.
- McGeoch, Dalrymple, Dolan, McNab, Perry, Taylor & Challberg 1988. J Virol 62:444–453. DOI 10.1128/jvi.62.2.444-453.1988
- McLean et al. 1994. J Gen Virol 75:2699–2706. DOI 10.1099/0022-1317-75-10-2699
- Monahan et al. 1998. Virology 241:122–130. DOI 10.1006/viro.1997.8953
- Stow et al. 1998. Virology 240:183–192. DOI 10.1006/viro.1997.8910
- Weir, Calder & Stow 1989. Nucleic Acids Res 17:1409–1425. DOI 10.1093/nar/17.4.1409
- Weir & Stow 1990. J Gen Virol 71:1379–1385. DOI 10.1099/0022-1317-71-6-1379

PDB DOIs: 10.2210/pdb9VJH/pdb; 10.2210/pdb9VJI/pdb; 10.2210/pdb9ZGF/pdb.
