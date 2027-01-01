# KSHV ORF70 — thymidylate synthase

Literature pass for the herpesvirus proteome browser. KSHV papers and KSHV numbering only. ORF70 is thymidylate synthase. It is **not** BXLF1 / ORF21 / UL23 thymidine kinase. Do not overlay ORF70 on the TK trio. Do not modify BXLF1 coordinates.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF70 |
| UniProt | P90463 (TYSY_HHV8P), 337 aa, reviewed |
| Protein | Thymidylate synthase; EC 2.1.1.45 |
| Sequence source | UniProt P90463 |

UniProt catalytic activity: dUMP + (6R)-5,10-methylenetetrahydrofolate = 7,8-dihydrofolate + dTMP. Homodimer. Active-site nucleophile Cys219.

## Homolog call

**none** in this catalog. Catalog `homologs` lists only `kshv: ORF70`. Human TS is a cellular homolog, not a herpesvirus overlay partner. EBV and HSV-1 do not encode a catalog TS chain in this browser.

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF70 | P90463 | GK18 | 337 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Do not treat ORF70 as ORF21. ORF21 is the KSHV thymidine kinase in the BXLF1 trio.

## Published domain / core cut

Choi et al. 2016: crystals of KSHV TS 51–337. Apo PDB 5H38, 1.70 Å, phosphate in the dUMP site. Binary PDB 5H39, 2.00 Å, dUMP. Ternary PDB 5H3A, 2.40 Å, dUMP plus raltitrexed (TOMUDEX / D16). RCSB maps all three to P90463. N-terminal 1–50 was insoluble in that study. Loop 72–77 and the last 2–6 C-terminal residues were disordered. Catalytic Cys219 did not form the covalent dUMP adduct seen in human TS crystals. Ternary kTS remained in an open conformation.

Gáspár et al. 2002: HHV-8 encodes a functional TS; tritium-release assay; Km values reported. DOI 10.1128/jvi.76.20.10530-10532.2002

Russo et al. 1996: KSHV genome sequence that identified the TS gene. DOI 10.1073/pnas.93.25.14862

**Recommended overlay core:** none with another herpesvirus chain. The experimental globule is 51–337.

Current trio JSON `ORF70.json`: `fit.core` is `[51, 337]` with note that Choi et al. 2016 crystallized KSHV thymidylate synthase 51–337. That window matches the Choi 2016 construct. This pass does not rewrite that JSON.

## Ligands

Experimental complexes only.

| PDB | Ligand | Notes |
| --- | --- | --- |
| 5H38 | phosphate | Apo; phosphate occupies the dUMP site |
| 5H39 | dUMP | Binary complex |
| 5H3A | dUMP + raltitrexed | Ternary; raltitrexed is TOMUDEX / ligand D16 |

Do not seat HSV TK thymidine or ADP on ORF70.

## Sections (KSHV ORF70 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–50 | N-terminal stretch omitted from the crystal construct | literature |
| xtal | 51–337 | Crystallized thymidylate synthase body | literature |
| loop | 72–77 | Disordered loop in the crystals | literature |
| cys | 219 | Catalytic nucleophile Cys219 | literature |
| dump | 199–200 | dUMP-binding stretch (UniProt) | uniprot |

### nterm 1–50 — N-terminal stretch omitted from the crystal construct

function: Choi et al. 2016: full-length 1–337 and other constructs were insoluble; 51–337 crystallized. No published point mutant names a residue in 1–50 in the papers read here.

homologNote: No catalog homolog.

### cys 219 — Catalytic nucleophile Cys219

function: Choi et al. 2016: catalytic Cys219; apo structure shows dual conformation; binary and ternary complexes did not show the covalent Cys–dUMP bond reported for human TS. UniProt active site 219, evidence by similarity to E. coli TS, rewritten here from the KSHV crystal paper. Sequence on P90463: residue 219 is Cys.

homologNote: No catalog homolog. Do not transfer BXLF1 kinase catalytic residues onto ORF70.

### dump 199–200 — dUMP-binding stretch

function: UniProt binding site 199–200 for dUMP, by similarity. Choi 2016 describes the ligand cleft around Cys219. Exact 199–200 contacts were not remapped from the 5H39 coordinate table in this pass, so confidence stays `uniprot`.

homologNote: No catalog homolog.

## Gaps

- UniProt dUMP contact list is largely by similarity to E. coli TS; Choi 2016 is the KSHV structure source.
- Pipeline core 51–337 matches the Choi et al. 2016 crystal construct and is not a homolog fit.
- ORF70 is not TK.

## Citations

- Choi, Yeo, Park & Lee 2016. Structural analysis of thymidylate synthase from Kaposi's sarcoma-associated herpesvirus with the anticancer drug raltitrexed. PLoS One 11:e0168019. DOI 10.1371/journal.pone.0168019. PDB 5H38, 5H39, 5H3A.
- Gáspár, De Clercq & Neyts 2002. Human herpesvirus 8 gene encodes a functional thymidylate synthase. J Virol 76:10530–10532. DOI 10.1128/jvi.76.20.10530-10532.2002
- Russo et al. 1996. Nucleotide sequence of the Kaposi sarcoma-associated herpesvirus (HHV8). Proc Natl Acad Sci USA 93:14862–14867. DOI 10.1073/pnas.93.25.14862
- Neipel, Albrecht & Fleckenstein 1997. Cell-homologous genes in the Kaposi's sarcoma-associated rhadinovirus human herpesvirus 8. J Virol 71:4187–4192. DOI 10.1128/jvi.71.6.4187-4192.1997

PDB DOIs: 10.2210/pdb5H38/pdb; 10.2210/pdb5H39/pdb; 10.2210/pdb5H3A/pdb.
