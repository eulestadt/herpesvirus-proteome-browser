# EBV BPLF1 literature annotation

Priority chain: EBV B95-8 BPLF1 / large tegument protein deneddylase, UniProt P03186, 3149 aa.
Homologs: KSHV GK18 ORF64, UniProt Q2HR64, 2635 aa; HSV-1 strain 17 UL36, UniProt P10220, 3164 aa.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.

## Homolog call

Reciprocal large tegument protein / deneddylase orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BPLF1 | P03186 | B95-8 | 3149 |
| KSHV | ORF64 | Q2HR64 | GK18 | 2635 |
| HSV-1 | UL36 | P10220 | 17 | 3164 |

Sources for the pairing:

- Catalog `homologs` for BPLF1 lists `ebv: BPLF1`, `kshv: ORF64`, `hsv: UL36`. `homologSource`: UniProt recommended name identity: large tegument protein deneddylase.
- ViralZone tegument table: UL36 (HHV-1) · BPLF1 (EBV) · ORF64 (KSHV), function “Secondary envelopment/trafficking”, conservation “All”. https://viralzone.expasy.org/5636
- Whitehurst et al. 2009: herpesvirus DUBs, including BPLF1, share a conserved Cys-His-Asp triad. DOI 10.1128/jvi.02195-08
- Gastaldello et al. 2010: BPLF1 and homologs encoded by other herpesviruses share deneddylase activity. DOI 10.1038/ncb2035

Pairwise identity / similarity on `pipeline/work/BPLF1/msa.afa` (ungapped columns; BLOSUM62 > 0):

- EBV–KSHV: 28.1% id / 44.9% sim, n=2537
- EBV–HSV-1: 24.2% id / 38.3% sim, n=2706
- KSHV–HSV-1: 18.1% id / 32.6% sim, n=2332

Catalog `hasCore` is true. Live `fit.core` is `[41, 258]`, the UniProt peptidase C76 domain. Iterative 3.5 Å Kabsch on that window superimposed KSHV ORF64 at 203 Cα / 1.03 Å and HSV-1 UL36 at 105 Cα / 1.35 Å. HSV-1 UL36 strain-17 ColabFold model P10220 is the fitted homolog ribbon (mean Cα pLDDT 43.23). Displayed EBV chain is full-length UniProt P03186 1–3149. Displayed KSHV ORF64 chain is full-length UniProt Q2HR64 1–2635. Displayed HSV UL36 chain is UniProt P10220 1–3164.

## Published domain / core cut

Published experimental cuts on BPLF1:

- Whitehurst et al. 2009: DUB activity within the first 205 aa; clone used for RR work was BPLF1 1–246; C61S loses DUB activity. Catalytic triad Cys-His-Asp. DOI 10.1128/jvi.02195-08
- UniProt P03186: Peptidase C76 domain 41–258; active sites 61, 193, 195; site 48 important for catalysis; mutagenesis C61 complete loss of ubiquitin and NEDD8 binding and DUB activity; region 1–268 deubiquitination activity.
- Gastaldello et al. 2012: helix-2 Asp86 and Asp90 mediate cullin binding; mutation of those aspartates does not kill enzyme activity but abolishes cullin binding. DOI 10.1093/jmcb/mjs012
- Liu et al. 2020 and Li et al. 2020: EBV capsid cryo-EM models a short C-terminal BPLF1 segment at the capsid vertex, not the catalytic domain.
- He et al. 2020: N-terminal BPLF1 residues 1–1027 co-precipitated with BBRF2. Catalog P03186 residue 1027 is S. DOI 10.1038/s41467-020-19259-x

Modeled Cα: 6W2D chain y 3113–3149; 7BQX chain B 3115–3149. UniProt lists the full chain 1–3149 on those entries; the coordinates cover only the C-terminal CATC stub.

No experimental structure of the BPLF1 catalytic domain. Gastaldello et al. modeled the N-terminal domain on MCMV M48; that template is murine cytomegalovirus, not an EBV crystal.

Recommended overlay core for a later rebuild: BPLF1 41–258, the UniProt peptidase C76 domain, labeled database plus Whitehurst N-terminal activity, not a crystal. Do not fit the 3149-aa chain as a globular core. The CATC stub 3113–3149 is a second experimental island and is not a homolog-wide catalytic core.

## Ligands

None. Capsid cryo-EM entries 6W2D, 6W2E, 7BQX, 7BR7 contain no non-polymer ligand on the BPLF1 entity. Do not seat ubiquitin or NEDD8 from a homolog or host DUB crystal.

HSV-1 UL36 fragment crystal 4TT0 / 4TT1 maps to catalog P10220 1625–1750 after author-to-UniProt offset +25. Author 1597–1725 on 4TT0 chain A are deposit numbers, not catalog P10220. That HSV crystal is not the catalytic domain and is not a BPLF1 residue map. Iodide (4TT0) and phosphate (4TT1) are crystallization ions. 8X9Z / 8XA0 map UniProt P10220 onto VZV capsid models; those are VZV structures, not HSV-1 strain 17 UL36.

## Sections (EBV BPLF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–40 | N-terminus before peptidase C76 | uniprot |
| n1027 | 1–1027 | He 2020 truncation 1–1027 (nested) | literature |
| c76 | 41–258 | Peptidase C76 / catalytic domain | literature |
| c61 | 61 | Active-site cysteine C61 (nested) | literature |
| helix2 | 86–90 | Cullin-binding helix-2 aspartates (nested) | literature |
| triad | 193–195 | Active-site Asp193 and His195 (nested) | uniprot |
| post | 259–334 | After the catalytic domain, before the PASAA repeats | predicted |
| pasaa | 335–374 | Eight PASAA repeats | uniprot |
| disorder | 382–656 | Disordered stretch | uniprot |
| itp | 554–584 | Inner-tegument interaction window | uniprot |
| body | 585–3112 | Long central body | predicted |
| catc | 3113–3149 | Capsid-vertex C-terminal stub | literature |

Long unstudied stretches stay quiet on purpose: BPLF1 is 3149 aa, and the papers read here map the N-terminal enzyme and the capsid-proximal C-terminus. Internal windows without a published EBV mutant are marked `predicted` or `uniprot`.

### nterm 1–40 — N-terminus before peptidase C76

function: UniProt disordered 1–30. Whitehurst et al. 2009 place DUB activity in the N-terminal 205 aa, so this slice is inside that activity window. No published point mutant in 1–40. Nested literature row n1027 is He et al. 2020 truncation 1–1027, which includes 1–40.

homologNote: MSA pairs EBV 1–40 with KSHV 1–8 and HSV 1–27. The short KSHV span reflects ORF64 being 2635 aa and starting its peptidase domain at UniProt 9. Do not treat KSHV 1–8 as the EBV 1–40 biology.

### c76 41–258 — Peptidase C76 / catalytic domain

function: UniProt domain 41–258. Whitehurst et al. 2009: activity in the first 205 aa; 1–246 clone is active. Gastaldello et al. 2010: N-terminal domain is a deneddylase that binds cullins and stabilizes CRL substrates including CDT1.

homologNote: MSA pairs EBV 41–258 with KSHV 9–221 and HSV 28–242. UniProt ORF64 peptidase 9–223; UL36 peptidase 45–263. Those are database bounds.

### c61 61 — Active-site cysteine C61 (nested)

function: Whitehurst et al. 2009: C61S loses DUB activity. UniProt active site 61; mutagenesis complete loss of ubiquitin/NEDD8 binding and DUB activity. Sequence C61.

homologNote: MSA pairs EBV C61 with KSHV C29 and HSV C65. UniProt ORF64 active site 29; UL36 active site 65; UL36 mutagenesis C65 complete loss of deubiquitination. Those homolog cysteines are database / HSV records, not BPLF1 mutants.

### helix2 86–90 — Cullin-binding helix-2 aspartates (nested)

function: Gastaldello et al. 2012 (J Mol Cell Biol): BPLF1 Asp86 and Asp90 on helix-2; D86/D90 to Arg or Gly reduces cullin pulldown and blocks CRL inactivation without removing enzyme activity. Sequence on P03186: D86 and D90 sit in TSRPELDEVLDEGARL (80–95).

homologNote: MSA pairs EBV 86–90 with KSHV 55–59 and HSV 91–95. HSV partner of D90 is V95, not an aspartate. Do not transfer the EBV D90 cullin result onto UL36 V95.

### triad 193–195 — Active-site Asp193 and His195 (nested)

function: UniProt active sites 193 and 195. Whitehurst et al. 2009: triad is Cys-His-Asp. Sequence D193 and H195. No EBV paper read here mutated D193 or H195; the C61S mutant is the published EBV catalytic-site allele.

homologNote: MSA pairs EBV 193–195 with KSHV 159–161 and HSV 197–199. UniProt ORF64 active sites 159/161; UL36 197/199.

### post 259–334 — After the catalytic domain, before the PASAA repeats

function: No published point mutant. UniProt deubiquitination region ends at 268. Confidence `predicted`.

homologNote: MSA pairs EBV 269–334 with KSHV 232–259 and HSV 243–244. The short HSV span is an alignment gap, not evidence that HSV lacks this stretch.

### pasaa 335–374 — Eight PASAA repeats

function: UniProt repeat region 335–374, 8 × 5 aa repeats of P-A-S-A-A. No published functional mutant of these repeats was read here.

homologNote: MSA pairs EBV 335–374 with KSHV 260–270 and HSV 245–284. The PASAA string is an EBV UniProt feature. Do not copy it onto the homologs.

### disorder 382–656 — Disordered stretch

function: UniProt disordered 382–656. No published point mutant in this window was read here. Quiet because the literature does not name a motif here.

homologNote: UniProt ORF64 disordered 243–497; UL36 disordered 289–508. Those are database disorder calls, not EBV measurements.

### itp 554–584 — Inner-tegument interaction window

function: UniProt region 554–584 “Interaction with inner tegument protein.” This pass did not re-read the primary EBV paper behind that UniProt region. Confidence stays `uniprot`.

homologNote: MSA pairs EBV 554–584 with KSHV 387–409 and HSV 466–493. UniProt ORF64 inner-tegument window 316–325; UL36 UL37-interaction window 579–609. Those homolog windows are not the EBV 554–584 MSA partners. Do not equate the three database windows.

### body 585–3112 — Long central body

function: No published EBV point mutant across most of 585–3112 was read here. UniProt marks several disordered islands inside this span (901–923, 1143–1166, 1412–1434, 1644–1677, 2583–2839, 2852–2981, 2995–3019). Those are MobiDB-style features, not paper cuts. The stretch stays quiet because it is unstudied at residue grain in the papers read here.

homologNote: HSV UL36 crystal 4TT0 / 4TT1 covers catalog P10220 1625–1750 (Scrima et al. 2015). Author 1597–1725 are deposit numbers, not catalog P10220. That is HSV structure, not a BPLF1 map. Do not transfer UL36 central-fragment helices onto BPLF1 numbering.

### catc 3113–3149 — Capsid-vertex C-terminal stub

function: Liu et al. 2020 and Li et al. 2020: EBV capsid cryo-EM models BPLF1 at the portal and penton vertices as part of the capsid-associated tegument complex. Modeled Cα 3113–3149 (6W2D) or 3115–3149 (7BQX). This is a capsid-proximal stub, not the catalytic domain.

homologNote: MSA pairs EBV 3113–3149 with KSHV 2599–2635 and HSV 3105–3146. KSHV capsid models 6PPB / 6PPH model ORF64 Cα 2596–2635 (Gong et al. 2019). That is KSHV CATC, not an EBV residue map.

## Whole-protein EBV function

BPLF1 is the EBV large tegument protein. Whitehurst et al. 2009: N-terminal DUB that deubiquitinates EBV ribonucleotide reductase large subunit and lowers RR activity. Whitehurst et al. 2012: BPLF1 deubiquitinates PCNA and attenuates polymerase η recruitment. DOI 10.1128/jvi.00588-12. Gastaldello et al. 2010: deneddylase that promotes viral DNA replication by regulating cullin-RING ligases. Liu et al. 2020 and Li et al. 2020: C-terminal BPLF1 sits in the EBV CATC on the capsid. UniProt FUNCTION also assigns capsid transport and nuclear-pore routing; those sentences are family-level and are not rewritten here as EBV measurements unless an EBV paper above supports them.

## Gaps

- No crystal of the BPLF1 catalytic domain.
- Catalog `hasCore` true. Live `fit.core` is 41–258; KSHV overlay 203 Cα / 1.03 Å, HSV overlay 105 Cα / 1.35 Å. Nested 1–1027 did not change that overlay core.
- UniProt inner-tegument window 554–584 was kept. He et al. 2020 did not print 554–584.
- HSV-1 UL36 numbers were not copied onto BPLF1.
- Most of residues 585–3112 have no published EBV point mutant in the papers read here.
- 8X9Z / 8XA0 are VZV capsid entries that map P10220; they are not HSV-1 strain 17 structures.
- KSHV ORF64 UniProt lists only two references; ORF64 catalytic biology is mostly family copy plus the Gong 2019 CATC stub.
- Live trio JSON `BPLF1.json` has nested literature row n1027 1–1027 with non-empty function text.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0.
- Gastaldello et al. 2010. A deneddylase encoded by Epstein–Barr virus promotes viral DNA replication by regulating the activity of cullin-RING ligases. Nat Cell Biol. DOI 10.1038/ncb2035.
- Gong et al. 2019. DNA-Packing Portal and Capsid-Associated Tegument Complexes in the Tumor Herpesvirus KSHV. Cell. DOI 10.1016/j.cell.2019.07.035. PMID 31447177. PDB 6PPB / 6PPH. KSHV comparator only.
- Li et al. 2020. CryoEM structure of the tegumented capsid of Epstein-Barr virus. Cell Res. DOI 10.1038/s41422-020-0363-0. PMID 32620850. PDB 7BQX / 7BR7.
- Liu et al. 2020. Structures of capsid and capsid-associated tegument complex inside the Epstein–Barr virus. Nat Microbiol. DOI 10.1038/s41564-020-0758-1. PMID 32719506. PDB 6W2D / 6W2E.
- Scrima et al. 2015. Insights into Herpesvirus Tegument Organization from Structural Analyses of the 970 Central Residues of HSV-1 UL36 Protein. J Biol Chem. DOI 10.1074/jbc.M114.612838. PMID 25678705. PDB 4TT0 / 4TT1. HSV comparator only.
- Whitehurst et al. 2009. The Epstein-Barr Virus (EBV) Deubiquitinating Enzyme BPLF1 Reduces EBV Ribonucleotide Reductase Activity. J Virol. DOI 10.1128/jvi.02195-08.
- Whitehurst et al. 2012. Epstein-Barr Virus BPLF1 Deubiquitinates PCNA and Attenuates Polymerase η Recruitment to DNA Damage Sites. J Virol. DOI 10.1128/jvi.00588-12.

- Gastaldello et al. 2012. Herpes virus deneddylases interrupt the cullin-RING ligase neddylation cycle by inhibiting the binding of CAND1. J Mol Cell Biol 4:242–251. DOI 10.1093/jmcb/mjs012. PMID 22474075.
- He et al. 2020. Structure of Epstein-Barr virus tegument protein complex BBRF2-BSRF1 reveals its potential role in viral envelopment. Nat Commun 11:5405. DOI 10.1038/s41467-020-19259-x.

PDB DOIs: 10.2210/pdb6W2D/pdb; 10.2210/pdb7BQX/pdb; 10.2210/pdb6PPB/pdb; 10.2210/pdb4TT0/pdb.
