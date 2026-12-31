# HSV-1 RL2 — E3 ubiquitin-protein ligase ICP0

Literature pass for the herpesvirus proteome browser. HSV-1 papers and HSV-1 numbering only. Catalog homologs: none.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1, strain 17 |
| Gene | RL2 |
| UniProt | P08393 (ICP0_HHV11), 775 aa, reviewed |
| Protein | E3 ubiquitin-protein ligase ICP0 / IE110 |
| Sequence source | UniProt P08393 |

UniProt FUNCTION: SUMO-targeted ubiquitin ligase; degrades PML, SP100, MORC3 and other nuclear substrates; supports lytic infection and reactivation. RING finger 116–157. NLS sequence on P08393: VRPRKRR at 500–506.

## Homolog call

**none.** Catalog lists only `hsv: RL2`. ICP0 is alphaherpesvirus-specific. Do not invent EBV or KSHV overlays.

## Published domain / core cut

No full-length ICP0 crystal. Experimental fragments:

- PDB 5C56: USP7 with ICP0 peptide, 2.69 Å; UniProt maps ICP0 chain B to 613–633. Cheng et al. 2015. DOI 10.1007/s13238-015-0192-y
- PDB 4WPH / 4WPI: USP7 Ubl domains with ICP0 peptide 617–627. Pfoh et al. 2015. DOI 10.1371/journal.ppat.1004950
- PDB 6JXU–6JXX: SUMO bound to ICP0 SLS4-SIM peptides 355–374 or 357–368. Hembram et al. 2020. DOI 10.1016/j.jmb.2020.01.021

Published cuts:

- RING 116–156/157; UniProt RING 116–157. Perry et al. 1986 identified the IE110 gene. DOI 10.1099/0022-1317-67-11-2365
- NLS 500–506 VRPRKRR. Samrat et al. 2018. DOI 10.1128/jvi.01673-17
- USP7 binding 594–633; core peptide 615–629; K620 and K624 salt-bridge USP7. Pfoh et al. 2015. Sequence on P08393 615–629 is PRGPRKCARKTRHAE.
- UniProt disordered 1–112 and 221–636.

**Recommended overlay core:** none. RING and USP7 peptide structures are fragments, not a full-chain homolog fit.

## Ligands

Peptide complexes only. Zinc is implied by the RING; no full-chain ICP0–zinc crystal is on the UniProt PDB list.

## Sections (HSV-1 RL2 numbering)

| id | HSV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–115 | N-terminal disordered stretch | uniprot |
| ring | 116–157 | RING finger | literature |
| mid | 158–499 | Central disordered / ND10-associated body | predicted |
| nls | 500–506 | Nuclear localization signal | literature |
| sim | 355–374 | SLS4-SIM peptide window | literature |
| usp7 | 594–633 | USP7-binding region | literature |
| k620 | 620 | USP7 contact K620 (nested) | literature |
| ctail | 634–775 | C-terminus after USP7 peptide | predicted |

### ring 116–157 — RING finger

function: UniProt RING 116–157. Boutell et al. 2005 and Canning et al. 2004 treat ICP0 as a RING ubiquitin ligase; USP7 binding protects ICP0 from autoubiquitination. Sequence on P08393 116–157 is CAVCTDEIAPHLRCDTFPCMHRFCIPCMKTWMQLRNTCPLCN.

homologNote: No catalog homolog.

### nls 500–506 — Nuclear localization signal

function: Samrat et al. 2018: canonical NLS at lysine/arginine-rich residues 500–506. Sequence VRPRKRR.

homologNote: No catalog homolog.

### usp7 594–633 — USP7-binding region

function: Pfoh et al. 2015: USP7 binding maps to 594–633; peptides 615–629 and 619–633 bind strongly; crystal peptide 617–627; K620 and K624 contact USP7 D762/D764. Cheng et al. 2015: 5C56. UniProt: phosphorylated ICP0 interacts with RNF8; Thr-67 phosphorylation (Chaurushiya et al. 2012; Hembram et al. 2020).

homologNote: No catalog homolog. EBNA1 also binds USP7; that is EBV biology and is not an ICP0 overlay.

### Whole-protein HSV-1 function

ICP0 disrupts ND10, degrades PML-body proteins, counters IRF3 signaling, and supports reactivation. Selected primary papers: Everett et al. 2010 alphaherpesvirus ICP0 comparison; Gu et al. 2005 CoREST disruption; Lilley et al. 2010 RNF8/RNF168; Orzalli et al. 2012 IFI16; Paladino et al. 2010 localization and IRF3; Sloan et al. 2016 MORC3; Conwell et al. 2015 TRIM27; Lomonte et al. 2001 CENP-A; Van Sant et al. 2001 proteasome interaction.

## Gaps

- No full-length ICP0 structure.
- Central 158–499 has many partner claims; this pass did not cut every published deletion.
- Catalog has no homolog.

## Citations

- Boutell et al. 2005. J Virol 79:12342–12354. DOI 10.1128/jvi.79.19.12342-12354.2005
- Canning et al. 2004. J Biol Chem 279:38160–38168. DOI 10.1074/jbc.m402885200
- Chaurushiya et al. 2012. Mol Cell 46:79–90. DOI 10.1016/j.molcel.2012.02.004
- Cheng et al. 2015. Molecular mechanism for the substrate recognition of USP7. Protein Cell 6:849–852. DOI 10.1007/s13238-015-0192-y. PDB 5C56.
- Conwell et al. 2015. J Virol 89:220–229. DOI 10.1128/jvi.02635-14
- Everett et al. 2010. J Virol 84:3476–3487. DOI 10.1128/jvi.02544-09
- Gu et al. 2005. Proc Natl Acad Sci USA 102:7571–7576. DOI 10.1073/pnas.0502658102
- Hembram et al. 2020. J Mol Biol 432:1952–1977. DOI 10.1016/j.jmb.2020.01.021
- Lilley et al. 2010. EMBO J 29:943–955. DOI 10.1038/emboj.2009.400
- Lomonte, Sullivan & Everett 2001. J Biol Chem 276:5829–5835. DOI 10.1074/jbc.m008547200
- Orzalli, DeLuca & Knipe 2012. Proc Natl Acad Sci USA 109:E3008–E3017. DOI 10.1073/pnas.1211302109
- Paladino, Collins & Mossman 2010. PLoS One 5:e10428. DOI 10.1371/journal.pone.0010428
- Perry et al. 1986. J Gen Virol 67:2365–2380. DOI 10.1099/0022-1317-67-11-2365
- Pfoh et al. 2015. PLoS Pathog 11:e1004950. DOI 10.1371/journal.ppat.1004950. PDB 4WPH / 4WPI.
- Samrat et al. 2018. J Virol 92:e01673-17. DOI 10.1128/jvi.01673-17
- Sloan et al. 2016. J Virol 90:8621–8633. DOI 10.1128/jvi.00621-16
- Van Sant et al. 2001. Proc Natl Acad Sci USA 98:8815–8820. DOI 10.1073/pnas.161283098

PDB DOIs: 10.2210/pdb5C56/pdb; 10.2210/pdb4WPH/pdb; 10.2210/pdb4WPI/pdb.
