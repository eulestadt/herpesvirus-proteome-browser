# EBV BMLF1 — mRNA export factor SM / EB2 / Mta

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. EBV sentences stay on EBV papers. KSHV ORF57 and HSV-1 UL54 results are cited only as labeled homolog notes.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BMLF1 |
| UniProt | Q04360 (ICP27_EBVB9), 479 aa, reviewed |
| Protein | mRNA export factor ICP27 homolog; also SM, EB2, Mta |
| Sequence source | UniProt Q04360; proteome UP000153037 |

UniProt FUNCTION: promotes nuclear export of a subset of early and late viral mRNAs; may also act as an alternative splicing factor for cellular RNAs such as STAT1. UniProt SIMILARITY: HHV-1 ICP27 protein family.

## Homolog call

Catalog homologs: KSHV ORF57 and HSV-1 UL54. Catalog `homologSource`: “UniProt ICP27 homolog / MTA name.”

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BMLF1 | Q04360 | B95-8 | 479 |
| KSHV | ORF57 | Q2HR75 | GK18 | 455 |
| HSV-1 | UL54 | P10238 | 17 | 512 |

MAFFT of this trio (`pipeline/work/BMLF1/msa.afa`):

| Pair | Identity | Similarity (BLOSUM62 > 0) | n |
| --- | --- | --- | --- |
| BMLF1 vs ORF57 | 26.8% | 42.8% | 418 |
| BMLF1 vs UL54 | 28.4% | 43.7% | 430 |
| ORF57 vs UL54 | 18.5% | 31.1% | 399 |

Current trio JSON `BMLF1.json`: `fit.core` is `[207, 478]` with KSHV n=218, RMSD 1.45 Å, and HSV n=92, RMSD 2.12 Å. That window is the MSA map of the crystallized ICP27-family C-terminal body, not a published EBV crystal cut. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

There is **no** experimental structure of BMLF1 on RCSB. UniProt lists no PDB cross-reference for Q04360.

Published EBV cuts on Q04360:

- Hiriart et al. 2003: CRM1-independent transferable NES and two NLS motifs in the N terminus, aa 61–146; KR1 126–130 and KR2 143–145; previously described double NES 213–236 is a REF-interaction domain, not a shuttling signal. DOI 10.1074/jbc.m208656200
- Juillard et al. 2009: NES B 61–140 contains arginine-rich TAP/NXF1-binding stretches; a second NES lies in the first 60 aa. DOI 10.1128/jvi.01276-09
- Hiriart et al. 2003 RNA paper: an arginine-rich region mediates direct RNA binding. DOI 10.1074/jbc.m305925200
- UniProt: zinc finger CHC2-type 354–454, by similarity to HSV-1 P10238; NLS 127–130 and 143–145; NES/NXF1 region 61–146.

Sequence on Q04360: KR1 is KRRR at 127–130; KR2 is KRR at 143–145.

**Recommended overlay core:** the C-terminal folded ICP27-family body. Live overlay core is 207–478. HSV UL54 C-terminal crystals start near 241 (PDB 4YXP, 5BQK). KSHV ORF57 crystals cover 168–455 (PDB 5ZB1, 5ZB3). Those are homolog structures. A later rebuild should justify any EBV core against those homolog cuts and against the EBV N-terminal NES/NLS papers. Do not treat 207–478 as a literature domain boundary.

## Ligands

None. No experimental BMLF1–ligand complex is on RCSB.

## Sections (EBV BMLF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–60 | N-terminal NES A window | literature |
| nesb | 61–146 | NES B / NXF1 interaction window | literature |
| kr1 | 127–130 | KR1 NLS (nested) | literature |
| kr2 | 143–145 | KR2 NLS (nested) | literature |
| mid | 147–212 | Linker after the NLS cluster | predicted |
| ref | 213–236 | REF-interaction domain | literature |
| body | 237–353 | Central body before the CHC2 zinc finger | predicted |
| zf | 354–454 | CHC2 zinc-finger window | uniprot |
| ctail | 455–479 | C-terminal tail | predicted |

### nterm 1–60 — N-terminal NES A window

function: Juillard et al. 2009: deletion of the first 50 aa left shuttling intact; deletion of the first 130 aa abolished shuttling, placing a second NES in the first 60 aa. UniProt marks 1–77 disordered. No published point mutant names a residue in 1–60 in the papers read here.

homologNote: HSV-1 ICP27 NES is a leucine-rich motif at UL54 5–17 (Sandri-Goldin 1998). That is HSV numbering. KSHV ORF57 N-terminal NES/NLS cuts are recorded on the ORF57 page.

### nesb 61–146 — NES B / NXF1 interaction window

function: Hiriart et al. 2003: transferable CRM1-independent NES in peptide B, aa 61–140. Juillard et al. 2009: NES B 61–140 binds TAP/NXF1 through several arginine-rich stretches and can export MS2-tethered RNA. UniProt region 61–146 “Nuclear export signal and interaction with host NXF1,” citing Juillard 2009.

homologNote: HSV-1 ICP27 uses an RGG box and ALYREF, not this EBV NES B peptide. KSHV ORF57 binds ALYREF (Malik 2004). Those are homolog papers.

### kr1 127–130 and kr2 143–145 — NLS motifs (nested)

function: Hiriart et al. 2003: KR1 KRRR 126–130 and KR2 143–145 act independently; mutation of both almost completely abrogates nuclear translocation. Sequence on Q04360: KR1 is KRRR at 127–130; KR2 is KRR at 143–145. UniProt NLS features are 127–130 and 143–145.

homologNote: HSV-1 ICP27 strong NLS is UL54 110–137 (Mears, Lam & Rice 1995). KSHV ORF57 NLS motifs are ORF57 101–107, 121–130, and 143–152 (Majerciak, Yamanegi, Nie & Zheng 2006). Those numbers are homolog numbering.

### ref 213–236 — REF-interaction domain

function: Hiriart et al. 2003: deletion of 218–236 does not impair shuttling; the region is a REF interaction domain required for EB2-mediated mRNA export. Chen et al. 2001 had treated 227–236 as a leucine-rich NES; Hiriart 2003 revises that assignment. Debate: Chen 2001 versus Hiriart 2003 on whether 213–236 is an NES. Both papers are EBV measurements; keep both, and follow Hiriart 2003 for the REF assignment used here.

homologNote: HSV-1 ICP27 binds ALYREF through the RGG region (Chen 2002). That is HSV numbering.

### zf 354–454 — CHC2 zinc-finger window

function: UniProt zinc finger 354–454 CHC2-type, evidence UniProtKB P10238 (HSV-1 ICP27), not an EBV crystal. Binding-site cysteines/histidine listed at 354, 445, 449, and 454, also by similarity. No EBV paper read here mutated these residues.

homologNote: HSV-1 ICP27 CHC2 zinc finger is UL54 400–488, from the 2015 crystals (Tunnicliffe 2015; Patel 2015). KSHV ORF57 zinc finger is ORF57 333–432 on UniProt, and the 2018 crystals contain zinc (Yuan 2018). Those are homolog structures.

### Whole-protein EBV function

BMLF1 / SM / EB2 exports unspliced viral mRNA (Farjot et al. 2000; Ruvolo et al. 2001). Boyle et al. 1999 linked CRM1 association to localization; later Gruffat-lab papers place the transferable NES on a CRM1-independent TAP/NXF1 path (Hiriart 2003; Juillard 2009). SM binds mRNA in vivo (Ruvolo 2001) and can act as an alternative splicing factor (Verma & Swaminathan 2008). CK2 phosphorylation regulates infectious-virus production (Medina-Palazon et al. 2007). DHX9 interacts with SM and restricts EBV lytic replication (Fu et al. 2019).

## Gaps

- No BMLF1 crystal or cryo-EM structure.
- CHC2 zinc-finger bounds and zinc ligands are UniProt similarity to HSV-1 ICP27.
- Current pipeline core 207–478 is the homolog-map of the crystallized ICP27-family C-terminal body. HSV overlay n = 92, RMSD 2.12 Å.
- Chen 2001 NES assignment and Hiriart 2003 REF reassignment are both recorded.
- Exact RNA-binding arginine residues from Hiriart 2003 RNA paper were not remapped residue-by-residue in this pass.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0
- Boyle, Ruvolo, Gupta & Swaminathan 1999. Association with the cellular export receptor CRM 1 mediates function and intracellular localization of Epstein-Barr virus SM protein. J Virol 73:6872–6881. DOI 10.1128/jvi.73.8.6872-6881.1999
- Chen, Li & Sandri-Goldin 2001. Properties of two EBV Mta nuclear export signal sequences. Virology 288:119–128. DOI 10.1006/viro.2001.1057
- Farjot, Buisson, Duc Dodon & Gazzolo 2000. Epstein-Barr virus EB2 protein exports unspliced RNA via a Crm-1-independent pathway. J Virol 74:6068–6076. DOI 10.1128/jvi.74.13.6068-6076.2000
- Fu, Verma, Burton & Swaminathan 2019. Cellular RNA helicase DHX9 interacts with the essential Epstein-Barr virus (EBV) protein SM and restricts EBV lytic replication. J Virol 93:e01244-18. DOI 10.1128/jvi.01244-18
- Hiriart, Farjot, Gruffat, Nguyen, Sergeant & Manet 2003. A novel nuclear export signal and a REF interaction domain both promote mRNA export by the Epstein-Barr virus EB2 protein. J Biol Chem 278:335–342. DOI 10.1074/jbc.m208656200
- Hiriart et al. 2003 RNA paper. A region of the Epstein-Barr virus (EBV) mRNA export factor EB2 containing an arginine-rich motif mediates direct binding to RNA. J Biol Chem 278:37790–37798. DOI 10.1074/jbc.m305925200
- Juillard, Hiriart, Sergeant, Vingtdeux-Didier, Delsert & Manet 2009. Epstein-Barr virus protein EB2 contains an N-terminal transferable nuclear export signal that promotes nucleocytoplasmic export by directly binding TAP/NXF1. J Virol 83:12759–12768. DOI 10.1128/jvi.01276-09
- Juillard et al. 2012. Epstein-Barr virus protein EB2 stimulates cytoplasmic mRNA accumulation by counteracting the deleterious effects of SRp20 on viral mRNAs. Nucleic Acids Res 40:6834–6849. DOI 10.1093/nar/gks319
- Malik, Blackbourn & Clements 2004. J Biol Chem 279:33001–33011. DOI 10.1074/jbc.m313008200. KSHV comparator only.
- Medina-Palazon et al. 2007. Protein kinase CK2 phosphorylation of EB2 regulates its function in the production of Epstein-Barr virus infectious viral particles. J Virol 81:11850–11860. DOI 10.1128/jvi.01421-07
- Patel et al. 2015. J Virol 89:8828–8839. DOI 10.1128/jvi.00441-15. HSV comparator only. PDB 5BQK.
- Ruvolo, Gupta & Swaminathan 2001. Epstein-Barr virus SM protein interacts with mRNA in vivo and mediates a gene-specific increase in cytoplasmic mRNA. J Virol 75:6033–6041. DOI 10.1128/jvi.75.13.6033-6041.2001
- Sandri-Goldin 1998. Genes Dev 12:868–879. DOI 10.1101/gad.12.6.868. HSV comparator only.
- Tunnicliffe et al. 2015. Sci Rep 5:11234. DOI 10.1038/srep11234. HSV comparator only. PDB 4YXP.
- Verma & Swaminathan 2008. Epstein-Barr virus SM protein functions as an alternative splicing factor. J Virol 82:7180–7188. DOI 10.1128/jvi.00344-08
- Yuan et al. 2018. PLoS Pathog 14:e1007232. DOI 10.1371/journal.ppat.1007232. KSHV comparator only. PDB 5ZB1 / 5ZB3.
