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
- Huang et al. 2026: cryo-EM of UL9–DNA, PDB 9VJH, 3.70 Å, chains A/B = 2–851; apo UL9 PDB 9VJI, 4.20 Å. RCSB maps both to P10193. DOI 10.1128/jvi.00271-26
- Baranovskiy et al. 2026: UL9–ICP8–forked DNA, PDB 9ZGF, 3.10 Å; UL9 chain C = 1–851. RCSB maps UL9 to P10193 and ICP8 to P04296. DOI 10.1093/nar/gkag580

**Recommended overlay core:** none with another virus. The published functional split is N-terminal helicase / cooperative-binding half versus C-terminal DNA-binding domain 535–851.

## Ligands

DNA in 9VJH and 9ZGF. PDB 9ZGF also contains ATP-gamma-S (AGS) on the complex. Seat AGS only as a labeled experimental ligand of that complex, not as a free UL9 crystal nucleotide from an older structure. 9VJI is apo.

## Sections (HSV-1 UL9 numbering)

| id | HSV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–67 | N-terminus before the helicase domain | uniprot |
| heli | 68–233 | Helicase ATP-binding domain | uniprot |
| atp | 81–88 | ATP-binding P-loop stretch | uniprot |
| mid | 234–534 | Linker between helicase and DNA-binding domain | predicted |
| dbd | 535–851 | C-terminal origin-binding domain | literature |
| ess | 801–818 | Essential DNA-binding window (nested) | literature |
| c34 | 818–851 | Dispensable C-terminal 34 aa | literature |

### heli 68–233 — Helicase ATP-binding domain

function: UniProt domain 68–233 helicase ATP-binding; binding site 81–88 ATP. McGeoch et al. 1988 placed UL9 among the seven genes required for origin-dependent DNA replication. DOI 10.1128/jvi.62.2.444-453.1988. Huang 2026 and Baranovskiy 2026 provide the first near-full-length UL9 cryo-EM models.

homologNote: No catalog homolog. Do not map this helicase domain onto EBV BBLF4 or HSV UL5; those are the replicative helicase, a different protein.

### dbd 535–851 — C-terminal origin-binding domain

function: Weir 1989: C-terminal 317 aa bind oriS. Arbuckle & Stow 1993: residues 801–818 essential; last 34 aa dispensable. Weir & Stow 1990: two UL9 sites required for efficient oriS activity. Boehmer et al. 1994: UL9 associates with ICP8. McLean et al. 1994: UL9 interacts with UL8. Monahan et al. 1998: UL9 interacts with UL42.

homologNote: EBNA1 binds oriP; that is EBV latent replication and is not a UL9 overlay.

## Gaps

- Helicase domain bounds are UniProt/PROSITE, not an HSV deletion paper remapped in this pass.
- 2026 cryo-EM papers are recent; residue-contact tables were not fully remapped here.
- Catalog has no homolog.

## Citations

- Arbuckle & Stow 1993. J Gen Virol 74:1349–1355. DOI 10.1099/0022-1317-74-7-1349
- Baranovskiy et al. 2026. Nucleic Acids Res. DOI 10.1093/nar/gkag580. PDB 9ZGF.
- Boehmer et al. 1994. J Biol Chem 269:29329–29334. DOI 10.1016/s0021-9258(19)62048-x
- Chattopadhyay & Weller 2007. J Virol 81:13659–13667. DOI 10.1128/jvi.01204-07
- Deb & Deb 1991. J Virol 65:2829–2838. DOI 10.1128/jvi.65.6.2829-2838.1991
- Huang et al. 2026. J Virol. DOI 10.1128/jvi.00271-26. PDB 9VJH, 9VJI.
- McGeoch et al. 1988. J Virol 62:444–453. DOI 10.1128/jvi.62.2.444-453.1988
- McLean et al. 1994. J Gen Virol 75:2699–2706. DOI 10.1099/0022-1317-75-10-2699
- Monahan et al. 1998. Virology 241:122–130. DOI 10.1006/viro.1997.8953
- Stow et al. 1998. Virology 240:183–192. DOI 10.1006/viro.1997.8910
- Weir, Calder & Stow 1989. Nucleic Acids Res 17:1409–1425. DOI 10.1093/nar/17.4.1409
- Weir & Stow 1990. J Gen Virol 71:1379–1385. DOI 10.1099/0022-1317-71-6-1379

PDB DOIs: 10.2210/pdb9VJH/pdb; 10.2210/pdb9VJI/pdb; 10.2210/pdb9ZGF/pdb.
