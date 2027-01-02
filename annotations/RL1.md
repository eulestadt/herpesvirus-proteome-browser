# HSV-1 RL1 / ICP34.5 literature annotation

Priority chain: HSV-1 strain 17 RL1 / ICP34.5, UniProt P36313, 248 aa.
Homolog call: **none**. Host GADD34 / PPP1R15A is a functional analog of the C-terminal domain, not a herpesvirus homolog edge.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

Numbering: residue numbers below are P36313 / strain 17. Many ICP34.5 papers use strain F, UniProt P08353, 263 aa. Pairwise comparison: N-termini match through residue 52; C-termini match for the last 20 residues; strain F has 15 extra residues in the Ala-Thr-Pro repeat tract. Strain F Val193/Phe195 map to strain 17 Val178/Phe180. Strain F peptide 190–203 maps to strain 17 175–188. Strain F eIF2α-binding 233–248 maps to strain 17 218–233. Orvedahl et al. 2007 Beclin 1 deletion mapping used strain 17 ICP34.5, so amino acids 68–87 in that paper are P36313 residues 68–87.

Dolan et al. 1992 corrected the strain 17 ICP34.5 sequence. DOI 10.1099/0022-1317-73-4-971

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| HSV-1 | RL1 / ICP34.5 | P36313 | 17 | 248 | single chain |
| EBV | — | — | — | — | no homolog |
| KSHV | — | — | — | — | no homolog |

Analog note, not a homolog edge: human GADD34 C-terminal domain, **not superimposed**. GADD34–PP1 crystals 4XPN, 7NZM, and 8QZZ are host structures and are not seated as ICP34.5 ligands.

Why the call is none:

- Catalog `homologs` for RL1 lists only `hsv: RL1`. `homologSource` is null.
- He, Gross & Roizman 1997: ICP34.5 C-terminus is homologous to MyD116/GADD34 and functionally interchangeable for eIF2α phosphatase targeting. DOI 10.1073/pnas.94.3.843

Current trio JSON `RL1.json`: `fit` is null. Nested literature window `beclin` 68–87 records the Orvedahl et al. 2007 strain 17 deletion. Overlay PDBs were not rewritten. HSV model source fields were not changed.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false. No experimental HSV-1 ICP34.5 structure. RCSB UniProt search for P36313 returned no hit.

Published experimental cuts, remapped onto P36313 where the paper used strain F numbering:

- Chou et al. 1990: γ134.5 is a neurovirulence gene dispensable for growth in culture. DOI 10.1126/science.2173860
- He et al. 1997: ICP34.5 binds PP1 and redirects it to dephosphorylate eIF2α. DOI 10.1073/pnas.94.3.843
- He et al. 1998: PP1-binding peptide strain F 190–203; Val193 and Phe195 required. On P36313 that peptide is 175–188 and the required residues are Val178 and Phe180. DOI 10.1074/jbc.273.33.20737
- Cheng et al. 2001: strain F Val193Glu and Phe195Leu abolish eIF2α phosphatase activity; deletion of strain F 238–258 abolishes eIF2α phosphatase activity but not PP1 binding; deletion of strain F 258–263 had no effect. Mapped to P36313 Val178/Phe180, deletion 223–243, and C-terminal 243–248. DOI 10.1128/jvi.75.8.3666-3674.2001
- Li et al. 2011: eIF2α-binding region strain F 233–248, mapping to P36313 218–233. DOI 10.1074/jbc.m111.232439. Strain F numbering in that paper.
- Orvedahl et al. 2007: ICP34.5 binds Beclin 1 and inhibits autophagy. DOI 10.1016/j.chom.2006.12.001. Yeast two-hybrid used HSV-1 strain F ICP34.5. The deletion map used HSV-1 strain 17 ICP34.5: deletion of amino acids 68–87 abolished Beclin 1 coimmunoprecipitation and starvation-induced autophagy inhibition; deletions of 48–67 or 88–107 kept both activities; the GADD34 domain was dispensable for Beclin 1 binding. Strain 17 numbering in that map is already P36313 numbering. Residues 68–87 on P36313 are HVPESASDDDDDDDWPDSPP. Strain F residues 68–87 are the same peptide, so those bounds also map onto P36313 without a shift. Strain F 48–67 and 88–107 are not the same peptides as P36313 48–67 and 88–107.
- UniProt P36313: nucleolar localization 1–16; disordered 1–129 and 149–174; NES 128–137; ATP repeats 161–175; PP1 binding 175–188; bipartite NLS 200–218; eIF2α interaction 218–233; interferon-resistance region 190–248.

Recommended overlay core for a later rebuild: none.

## Ligands

No experimental ICP34.5 complex. GADD34–PP1 structures are host analogs and are not seated.

## Sections (HSV-1 RL1 numbering, P36313)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| ncap | 1–16 | Nucleolar localization stretch | uniprot |
| nbody | 17–127 | N-terminal body before NES | predicted |
| beclin | 68–87 | Beclin 1-binding window (nested) | literature |
| nes | 128–137 | Nuclear export signal | uniprot |
| linker | 138–160 | Linker before ATP repeats | predicted |
| atp | 161–175 | Ala-Thr-Pro repeats | uniprot |
| pp1 | 175–188 | PP1-binding region | literature |
| rvxf | 178–180 | RVxF residues V178/F180 (nested) | literature |
| mid | 189–199 | Approach to the bipartite NLS | predicted |
| nls | 200–218 | Bipartite nuclear localization signal | uniprot |
| eif2a | 218–233 | eIF2α interaction stretch | literature |
| ctail | 234–248 | C-terminal tail after eIF2α stretch | literature |

### ncap 1–16 — Nucleolar localization stretch

function: UniProt region 1–16 required for nucleolar localization. Sequence MARRRRHRGPRRPRPP.

homologNote: No homolog window. Confidence `uniprot`.

### nbody 17–127 — N-terminal body before NES

function: UniProt disordered 1–129. Orvedahl et al. 2007 nested window 68–87 is the Beclin 1-binding cut. Confidence of 17–127 stays `predicted`.

homologNote: No homolog window. Confidence `predicted`.

### beclin 68–87 — Beclin 1-binding window (nested)

function: Orvedahl et al. 2007: deletion of HSV-1 strain 17 ICP34.5 amino acids 68–87 abolished Beclin 1 binding and inhibition of Beclin 1-dependent autophagy. Deletion of 48–67 or 88–107 did not. The GADD34 domain was dispensable for Beclin 1 binding. These strain 17 bounds are P36313 bounds. Sequence HVPESASDDDDDDDWPDSPP.

homologNote: No homolog window.

### nes 128–137 — Nuclear export signal

function: UniProt NES 128–137. Confidence `uniprot`.

homologNote: No homolog window.

### linker 138–160 — Linker before ATP repeats

function: Holds NES relative to the ATP repeats. Confidence `predicted`.

homologNote: No homolog window.

### atp 161–175 — Ala-Thr-Pro repeats

function: UniProt 5 × ATP repeats 161–175. Strain F has a longer repeat tract; paper residue numbers after this junction are not interchangeable.

homologNote: No homolog window. Confidence `uniprot`.

### pp1 175–188 — PP1-binding region

function: UniProt PP1 binding 175–188. He et al. 1998 strain F peptide 190–203 maps here. Sequence ARVRFSPHVRVRHL.

homologNote: No homolog window. GADD34 PP1 binding is host analog biology.

### rvxf 178–180 — RVxF residues V178/F180 (nested)

function: He et al. 1998 and Cheng et al. 2001: strain F Val193 and Phe195 required for PP1 redirection. Mapped to P36313 Val178 and Phe180. Motif on P36313 is RVRF at 177–180.

homologNote: No homolog window.

### mid 189–199 — Approach to the bipartite NLS

function: UniProt interferon-resistance region starts at 190. No published point mutant of 189–199 was read here.

homologNote: No homolog window. Confidence `predicted`.

### nls 200–218 — Bipartite nuclear localization signal

function: UniProt bipartite NLS 200–218. Confidence `uniprot`.

homologNote: No homolog window.

### eif2a 218–233 — eIF2α interaction stretch

function: UniProt eIF2α interaction 218–233. Li et al. 2011 strain F 233–248 maps here. Cheng et al. 2001 strain F deletion 238–258 maps to P36313 223–243 and overlaps this window.

homologNote: No homolog window.

### ctail 234–248 — C-terminal tail after eIF2α stretch

function: Cheng et al. 2001: strain F deletion 258–263 had no effect; maps to P36313 243–248. Residues 234–242 sit between the UniProt eIF2α window and that dispensable tip.

homologNote: No homolog window.

## Whole-protein HSV-1 function

ICP34.5 is a neurovirulence factor (Chou et al. 1990) that redirects PP1 to dephosphorylate eIF2α (He et al. 1997) and binds Beclin 1 to inhibit autophagy (Orvedahl et al. 2007).

## Gaps

- Homolog call is none. GADD34 is an analog only.
- Strain F versus strain 17 numbering must not be mixed.
- No experimental ICP34.5 structure.
- Orvedahl et al. 2007 flanking deletions 48–67 and 88–107 were recorded as strain 17 bounds that kept Beclin 1 binding. Those strain F peptides were not pasted onto P36313.

## Displayed model

Displayed HSV-1 RL1 ribbon: strain-17 ColabFold model UniProt P36313, length 248, mean Cα pLDDT 60.23, path `public/structures/RL1/priority.pdb`. AlphaFold DB prediction API for P36313 returns HTTP 404. Overlay PDBs were not rewritten.

## Citations

- Cheng et al. 2001. AlaArg motif in the carboxyl terminus of the γ134.5 protein of herpes simplex virus type 1 is required for the formation of a high-molecular-weight complex that dephosphorylates eIF-2α. J Virol 75:3666–3674. DOI 10.1128/jvi.75.8.3666-3674.2001. PMID 11264356.
- Chou et al. 1990. Mapping of herpes simplex virus-1 neurovirulence to γ134.5, a gene nonessential for growth in culture. Science 250:1262–1266. DOI 10.1126/science.2173860. PMID 2173860.
- Dolan et al. 1992. Status of the ICP34.5 gene in herpes simplex virus type 1 strain 17. J Gen Virol 73:971–973. DOI 10.1099/0022-1317-73-4-971. PMID 1321882.
- He, Gross & Roizman 1997. The γ134.5 protein of herpes simplex virus 1 complexes with protein phosphatase 1α to dephosphorylate the α subunit of the eukaryotic translation initiation factor 2. Proc Natl Acad Sci USA 94:843–848. DOI 10.1073/pnas.94.3.843. PMID 9023344.
- He, Gross & Roizman 1998. The γ134.5 protein of herpes simplex virus 1 has the structural and functional attributes of a protein phosphatase 1 regulatory subunit and is present in a high molecular weight complex with the enzyme in infected cells. J Biol Chem 273:20737–20743. DOI 10.1074/jbc.273.33.20737. PMID 9694816.
- Li et al. 2011. ICP34.5 protein of herpes simplex virus facilitates the initiation of protein translation by bridging eukaryotic initiation factor 2α (eIF2α) and protein phosphatase 1. J Biol Chem 286:24785–24792. DOI 10.1074/jbc.m111.232439. PMID 21592964.
- Orvedahl et al. 2007. HSV-1 ICP34.5 confers neurovirulence by targeting the Beclin 1 autophagy protein. Cell Host Microbe 1:23–35. DOI 10.1016/j.chom.2006.12.001. PMID 18005679.
