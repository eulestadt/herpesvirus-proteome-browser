# EBV BGLF4 literature annotation

Priority chain: EBV B95-8 BGLF4, UniProt P13288, 429 aa (sequence version 2).
Homologs: KSHV GK18 ORF36 / vPK, UniProt F5HGH5, 444 aa; HSV-1 strain 17 UL13, UniProt P04290, 518 aa.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.

## Homolog call

Reciprocal CHPK / UL13-family positional orthologs, not a kinase-fold guess.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BGLF4 | P13288 | B95-8 | 429 |
| KSHV | ORF36 (vPK) | F5HGH5 | GK18 | 444 |
| HSV-1 | UL13 | P04290 | 17 | 518 |

Sources for the pairing:

- ViralZone herpesvirus tegument table: UL13 (HHV-1) · BGLF4 (EBV) · ORF36 (KSHV), function “Multifunctional kinase”, conservation “All”. https://viralzone.expasy.org/5636
- Kuny, Chinchilla, Culbertson & Kalejta 2010: the eight human herpesviruses each encode one kinase at a homologous genome position; names UL13, BGLF4, ORF36. DOI 10.1371/journal.ppat.1001092
- Gershburg & Pagano 2008 review: HSV UL13 homologues include EBV BGLF4 and KSHV ORF36. DOI 10.1016/j.bbapap.2007.08.009
- Smith & Smith 1989 and Chee, Lawrence & Barrell 1989 first called the kinase-related genes, including EBV. DOI 10.1128/jvi.63.1.450-455.1989 ; DOI 10.1099/0022-1317-70-5-1151
- Zmasek et al. 2019 DAIO table lists UL13 / BGLF4 / ORF36 as the serine/threonine protein kinase ortholog group. HerpesFolds / Soh et al. 2024 groups the same VPK set. DOI 10.1038/s41467-024-54668-2

Pairwise identity / similarity on the pipeline MAFFT L-INS-i alignment already in `pipeline/work/BGLF4/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 34.3% id / 53.0% sim, n=402
- EBV–HSV-1: 22.5% id / 36.8% sim, n=383
- KSHV–HSV-1: 27.0% id / 41.5% sim, n=400

Gershburg, Murphy, Marschall & Gershburg 2010 note that CHPK sequence identity is typically 15–20% and rises within a subfamily. The MSA numbers above are consistent with that limited identity plus a conserved catalytic skeleton (invariant Lys, catalytic Asp, CHPK subdomain VIa cluster).

Do not overlay EBV BXLF1 or any thymidine kinase on this trio. BGLF4 is a protein kinase, not a nucleoside kinase.

## Domain / core cut

No experimental crystal or cryo-EM chain break exists for BGLF4, ORF36, or UL13 (see Ligands).

Published experimental cuts on BGLF4:

- Wang et al. 2005: aa 1–26 dispensable for EA-D phosphorylation; deletion of aa 27–70 reduced kinase activity. Immunogenic epitopes map to aa 27–70 and 327–429. DOI 10.1099/vir.0.81313-0
- Gershburg, Marschall, Hong & Pagano 2004: C-terminal truncation leaving aa 1–374 (loss of aa 375–429) relocates the protein to the cytoplasm and abolishes EA-D hyperphosphorylation and GCV activity. DOI 10.1128/jvi.78.22.12140-12146.2004
- Gershburg et al. 2010: deletion of aa 386–393 or 389–391 is cytoplasmic; K102A/K102I, E113A, and subdomain VIa mutants F175A, L178A, F184A, L185A, N186A lose auto- and EA-D phosphorylation. DOI 10.1042/BJ20100558
- Li et al. 2012: SIM-N 37VTVI40 (UniProt records 36–40) and SIM-C 344VVLLEVL350; NES reporter uses aa 342–359. DOI 10.1128/JVI.00314-12
- Chang et al. 2012: d(1–26) stays nuclear; d(1–70) and d(27–70) increase cytoplasmic staining; d(294–429) and d(327–429) are cytoplasmic; deletion of 386–393 or 410–419, and proline hits Q299P / S300P, block nuclear targeting. Kinase-dead K102I still binds Nup62/Nup153. DOI 10.1128/JVI.01058-12

Computational / database cuts, not experimental domain boundaries:

- UniProt P13288 PROSITE domain “Protein kinase” 1–409; disordered 1–27; ATP-binding 110–118 and 128; proton acceptor D195. PROSITE ATP windows are checklist features, not a measured nucleotide pose.
- Chang et al. 2012 homology model (CK2α template PDB 3bqc) placed conserved catalytic domains at BGLF4 85–315. That is a model, not a crystal.
- AlphaFold model of P13288 in this repo: pLDDT < 50 at 1–31 and 429; longest pLDDT ≥ 70 island 37–425. Pipeline `fit.json` currently uses core 37–425 from that island (`coreSource: plddt_island`). Spec prefers an experimental cut when one exists. The literature catalytic body is closer to 85–315 (Chang 2012 model) or 71–327 (Wang 2005 N-terminal regulatory cut plus C-terminal epitope). Do not treat 37–425 as a published kinase-domain boundary.

Recommended overlay core for a later rebuild (annotation only; this job does not rewrite PDBs): EBV 85–315, labeled computational, with N-terminal 1–70 and C-terminal 316–429 omitted from the Kabsch fit. If the pipeline keeps 37–425, the fit note must say pLDDT island, not paper cut.

## Ligands

None. RCSB search by UniProt accession P13288, F5HGH5, P04290, and Q76RH4 returned HTTP 204 (no hits). PDBe best-structures mapping returned 404 for all three canonical accessions. UniProt entries list AlphaFoldDB and no PDB cross-reference.

Do not seat ATP, GCV, maribavir, or a docked nucleotide. Gershburg et al. 2010 and Meng et al. 2010 show BGLF4-dependent GCV sensitization in cells; that is not a crystal ligand. Bhatt et al. 2016 modeled KSHV ORF36 on human S6KB1 crystals 3A60/3A61/3A62; those PDBs are host kinase structures, not ORF36.

## Sections (EBV numbering)

Ranges are inclusive on BGLF4. Homolog windows are MSA-paired spans from `pipeline/work/BGLF4/msa.afa`, not the UniProt-seeded trio JSON (that JSON mapped EBV ATP 110–118 onto KSHV 116–124; UniProt F5HGH5 ATP windows are 90–98 and K108).

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–26 | Disordered N-terminus | literature |
| nreg | 27–35 | Start of the N-terminal regulatory stretch | literature |
| simn | 36–40 | SIM-N | literature |
| nreg2 | 41–70 | Remainder of the N-terminal regulatory stretch | literature |
| approach | 71–84 | Approach to the G-rich loop | literature |
| gloop | 85–101 | G-rich ATP loop | literature |
| kinv | 102 | Invariant lysine K102 | literature |
| chelix | 103–112 | C-helix approach | literature |
| e113 | 113 | Subdomain III glutamate E113 | literature |
| nlobe | 114–174 | N-lobe body after E113 | predicted |
| via | 175–186 | CHPK subdomain VIa cluster | literature |
| tocat | 187–192 | Approach to the catalytic loop | predicted |
| catloop | 193–203 | Catalytic loop HSDISPSN | literature |
| mg | 204–219 | Mg-chelating aspartate D219 | literature |
| clobe | 220–288 | C-lobe body | predicted |
| helix313 | 289–313 | Helix-coil-helix 290–313 | literature |
| clobe2 | 314–341 | C-lobe after the targeting helix | predicted |
| nes | 342–359 | NES overlapping SIM-C | literature |
| simc | 344–350 | SIM-C (nested in nes) | literature |
| cbody | 360–377 | C-terminal body after the NES | predicted |
| basic | 378–393 | Helix and RSLKKRFK | literature |
| cmid | 394–409 | C-terminal requirement 394–409 | literature |
| helix419 | 410–419 | C-terminal helix 410–419 | literature |
| ctail | 420–429 | Closing tail inside the 375–429 requirement | literature |

### nterm 1–26 — Disordered N-terminus

function: UniProt P13288 marks 1–27 disordered (MobiDB-lite) and 14–23 low complexity. AlphaFold pLDDT is < 50 across 1–31. Wang, Yang, Lee, Han, Tsai & Chen 2005 found aa 1–26 dispensable for EA-D phosphorylation. Chang et al. 2012: d(1–26) remains nuclear. No published point mutant names a residue in this window.

homologNote: KSHV ORF36 UniProt F5HGH5 marks 1–25 disordered; AlphaFold pLDDT < 50 across ORF36 1–48. HSV-1 UL13 UniProt P04290 marks 1–119 disordered. MSA pairs EBV 1–26 with KSHV 1–33 (n=15) and HSV 1–119 (n=26). Do not copy EBV SIM or NLS language onto those N-termini.

### nreg 27–35 — Start of the N-terminal regulatory stretch

function: Wang et al. 2005: deletion of aa 27–70 reduced BGLF4 kinase activity, and mAbs 2224 and others recognize epitopes in 27–70. Chang et al. 2012: d(27–70) increases cytoplasmic staining. This slice is the first nine residues of that published window, before SIM-N.

homologNote: MSA pairs EBV 27–35 with KSHV 34–38 and HSV 120–124. No published KSHV or HSV-1 mutant tests the equivalent slice.

### simn 36–40 — SIM-N

function: Li, Wang, Liao, Guzzo, Matunis, Zhu & Hayward 2012 mapped SIM-N as 37VTVI40; UniProt records 36–40. mSIM-N (VI39/40DR) lost SUMO1/SUMO2 binding in GST pulldown. mSIM-N alone stayed predominantly nuclear. SUMO binding is kinase-activity independent (kinase-dead BGLF4 still bound SUMO2). Both SIMs are required for full nuclear accumulation, suppression of ZTA SUMOylation, PML-body dispersion, DNA-damage signaling, and efficient extracellular virus.

homologNote: MSA pairs EBV 36–40 with KSHV 39–43 (KATRI) and HSV 125–129 (TLTRI). Those homolog windows are not published SIMs. Do not transfer Li 2012 SUMO binding onto ORF36 or UL13.

### nreg2 41–70 — Remainder of the N-terminal regulatory stretch

function: Still inside Wang et al. 2005 aa 27–70, the published kinase-regulatory N-terminal window, and inside Chang et al. 2012 d(27–70). No published point mutant in 41–70. Holds SIM-N relative to the G-rich loop.

homologNote: MSA pairs EBV 41–70 with KSHV 44–76 and HSV 130–156. Avey et al. 2016 mapped KSHV ORF45 binding to ORF36 aa 1–83; that is KSHV ORF45 biology, not an EBV BGLF4–ORF45 result.

### approach 71–84 — Approach to the G-rich loop

function: Wang et al. 2005 placed conserved kinase domain I (ATP binding) around aa 80. Chang et al. 2012 model starts the catalytic domains at aa 85. No published point mutant in 71–84. Scaffold between the N-terminal regulatory stretch and G85.

homologNote: MSA pairs EBV 71–84 with KSHV 77–90. HSV pairing is a single residue (HSV 157) because the UL13 G-loop starts immediately after the PROSITE domain start at 151.

### gloop 85–101 — G-rich ATP loop

function: BGLF4 carries GRGSYGAV at 85–92, the CHPK G-rich loop. Gershburg et al. 2010 list the invariable glycine of GXGXXG as a core kinase element and align G85-region residues across CHPKs. UniProt ATP-binding 110–118 is a PROSITE window on the C-helix side, not this G-loop. No BGLF4 G-loop glycine mutant was found in the papers read for this pass. No nucleotide crystal exists.

homologNote: KSHV G-loop is GRGAFG at ORF36 91–96 (Bhatt et al. 2016 motif K88–G96). HSV-1 G-loop is GGSGGYGD at UL13 157–164; UniProt P04290 ATP window 157–165. MSA pairs EBV 85–101 with KSHV 91–107 and HSV 158–175.

### kinv 102 — Invariant lysine K102

function: Gershburg et al. 2010: K102A (figure legend also uses K102I as the inactive control) loses autophosphorylation and EA-D hyperphosphorylation. Chang et al. 2012 use K102I as the kinase-dead allele; K102I still enters the nucleus and still binds Nup62/Nup153, so nuclear targeting is not kinase-activity dependent. Wang et al. 2005 also used K102I as the inactive control for EA-D phosphorylation.

homologNote: MSA pairs EBV K102 with KSHV K108 and HSV-1 K176. Park, Lee, Seo, Chung & Choe 2000: ORF36 K108Q loses autophosphorylation (KSHV paper). Kawaguchi et al. 2003: HSV-1 UL13 K176M loses kinase activity (HSV-1 paper). Same catalytic lysine, three virus-specific papers.

### chelix 103–112 — C-helix approach

function: UniProt P13288 ATP-binding 110–118 (LYHELMVCD) sits here and continues through E113. Gershburg et al. 2010 tested E109A and found wild-type auto- and EA-D phosphorylation, so E109 is not the subdomain III glutamate. No nucleotide pose.

homologNote: MSA pairs EBV 103–112 with KSHV 109–118 and HSV 177–186. Do not treat UniProt 110–118 as a crystal ATP contact list.

### e113 113 — Subdomain III glutamate E113

function: Gershburg et al. 2010: E113A loses auto- and EA-D phosphorylation; E109A and E128A do not. E113 is the EBV residue that matches PKA Glu91 in their gammaherpesvirus alignment. Residual activity of E113A fits a lysine-positioning role rather than direct chemistry.

homologNote: MSA pairs EBV E113 with KSHV E119 and HSV E187. No published ORF36 or UL13 E119/E187 mutant was read for this pass.

### nlobe 114–174 — N-lobe body after E113

function: Scaffold between E113 and the CHPK VIa cluster. Gershburg et al. 2010: E128A is dispensable, so UniProt ATP-binding residue 128 (E128, not a lysine) is not a catalytic requirement. No other published point mutant in 114–174 was found in the papers read here.

homologNote: MSA pairs EBV 114–174 with KSHV 120–180 (with a gap) and HSV 188–256. Confidence `predicted` for the cut; function of the window is “holds E113 relative to VIa,” not a named EBV motif.

### via 175–186 — CHPK subdomain VIa cluster

function: Gershburg et al. 2010: F175, L178, F184, L185, N186 are conserved in CHPKs and not in cellular kinases. L178A, F184A, N186A lose autophosphorylation; F175A and L185A reduce it; A181G stays active. EA-D hyperphosphorylation and in-cell GCV activity track those kinase results, except L185A retained near-wild-type EA-D phosphorylation. This is EBV mutagenesis, with HCMV UL97 comparisons labeled as homolog data in that paper.

homologNote: MSA pairs EBV 175–186 (FQGLKDAVYFLN) with KSHV 181–192 (FTGLMAAVSFLN) and HSV 257–268 (FTELARAVVFLN). The hydrophobic cluster is conserved; the EBV point mutants have not been repeated as published ORF36 or UL13 alleles in the papers read here.

### tocat 187–192 — Approach to the catalytic loop

function: No published point mutant. Holds the VIa cluster relative to H193.

homologNote: MSA pairs EBV 187–192 with KSHV 193–198 and HSV 269–274.

### catloop 193–203 — Catalytic loop HSDISPSN

function: Catalytic loop is H193–N200; D195 is the UniProt proton acceptor and Gershburg et al. 2010 catalytic aspartate. Chang et al. 2012: D195A and N200K lose histone H1 phosphorylation and remain nuclear. Kinase activity is not required for BGLF4 nuclear localization (Chang et al. 2012).

homologNote: MSA pairs EBV D195 with KSHV D201 and HSV D277 (UniProt proton acceptors on all three entries). No published ORF36 D201 or UL13 D277 mutant was read here.

### mg 204–219 — Mg-chelating aspartate D219

function: Chang et al. 2012 treat D219 as the Mg-chelating residue; D219E loses histone H1 phosphorylation and remains nuclear. BGLF4 does not carry a canonical DFG; the local sequence is DFT204. Gershburg et al. 2010 list DFG-motif aspartate as a core kinase element by alignment, but the EBV mutant that was actually made in Chang et al. 2012 is D219E. D204 itself has no published point mutant in the papers read here.

homologNote: MSA pairs EBV D219 with KSHV D225 (DFG225) and HSV D301. KSHV has a canonical DFG; EBV has DFT. Do not rewrite EBV 204–206 as DFG. Wang, Wang, Guo, Long, Wang & Sun 2016 mutated KSHV ORF36 D225A in an Hsp90-binding assay, not in an EBV kinase assay.

### clobe 220–288 — C-lobe body

function: No published point mutant in 220–288 in the papers read for this pass. Holds D219 relative to the 290–313 targeting helix. Wang et al. 2005 mapped one immunogenic region to 327–429, which begins later.

homologNote: MSA pairs EBV 220–288 with KSHV 226–295 and HSV 302–373.

### helix313 289–313 — Helix-coil-helix 290–313

function: Chang et al. 2012: d(290–300) and d(303–313) are cytoplasmic; Q299P and S300P are cytoplasmic; Q299A and S300A stay nuclear. S300P also lost kinase activity. Chang et al. 2012 call 297–302 the catalytic-loop-maintaining stretch and treat 290–313 as a nuclear-targeting helix-coil-helix. Q299 and S300 are EBV residues; the proline phenotype is a fold/localization result, not a catalytic-base assignment.

homologNote: MSA pairs EBV 289–313 with KSHV 296–320 and HSV 374–399. Q299/S300 are not conserved (KSHV S306/S307; HSV Y384/A385). Do not transfer the EBV proline phenotype onto the homologs.

### clobe2 314–341 — C-lobe after the targeting helix

function: No published point mutant. Holds helix 290–313 relative to the NES/SIM-C cassette.

homologNote: MSA pairs EBV 314–341 with KSHV 321–350 and HSV 400–430.

### nes 342–359 — NES overlapping SIM-C

function: Li et al. 2012: aa 342–359 transferred onto GFP-NLS-PK relocate that reporter to the cytoplasm, so this window contains a functional NES. SIM-C 344–350 sits inside it. Chang et al. 2012 cite the same NES. Funk et al. 2019 NEX-TRAP: unlike HSV-1 UL13, BGLF4 did not show export activity in that assay (BGLF4 stayed nuclear after rapamycin). Debate: Li 2012 NES reporter versus Funk 2019 NEX-TRAP. Both papers are EBV/HSV measurements of different assays; do not collapse them.

homologNote: MSA pairs EBV 342–359 with KSHV 351–368 and HSV 431–450. HSV-1 NES is 492LPPELKPLLVL502 (Funk et al. 2019), which MSA-pairs with EBV 401–415, not with this EBV NES. The two NES cassettes are not the same window.

### simc 344–350 — SIM-C (nested)

function: Li et al. 2012 SIM-C is 344VVLLEVL350. mSIM-C gave mixed nuclear / perinuclear-plus-cytoplasmic staining. Mutation of either SIM blocked SUMO binding; mutation of both SIMs made BGLF4 cytoplasmic. UniProt records 344–350 from this paper.

homologNote: MSA pairs EBV 344–350 with KSHV 353–359 (VVMTQIL) and HSV 433–439 (CVLHPAL). Not published SIMs on the homologs.

### cbody 360–377 — C-terminal body after the NES

function: No published point mutant. Holds the NES relative to helix 378–393.

homologNote: MSA pairs EBV 360–377 with KSHV 369–386 and HSV 451–468.

### basic 378–393 — Helix and RSLKKRFK

function: Debate, both EBV papers. Gershburg et al. 2004: truncation to 1–374 is cytoplasmic; they proposed a noncanonical NLS in 374–429 and named RSLKKRFK. Gershburg et al. 2010: deletion of 386–393 or 389–391 is cytoplasmic; 386–393 and even 375–429 fused to a reporter are not sufficient for nuclear import. Chang et al. 2012: d(386–393) is cytoplasmic, but R386A, K393A, K389A/K390A/R391A, and a 5A basic-residue mutant stay nuclear, so 386–393 is not a conventional NLS; d(378–389) stays nuclear. Chang et al. 2012 conclude that secondary structure around 386–393, not the basic side chains, is required. Keep both papers in the copy.

homologNote: MSA pairs EBV 378–393 with KSHV 387–402 and HSV 469–484. The RSLKKRFK string is not conserved (KSHV YLYKANQK; HSV INYQHTHK). Do not call the homolog windows an NLS.

### cmid 394–409 — Between RSLKKRFK and the last helix

function: Gershburg et al. 2004: truncation leaving aa 1–374, which removes 375–429, relocates BGLF4 to the cytoplasm and abolishes EA-D hyperphosphorylation and GCV activity. Residues 394–409 sit inside that published C-terminal requirement. UniProt PROSITE kinase domain ends at 409. No published point mutant names a residue in 394–409 alone.

homologNote: MSA pairs EBV 394–409 with KSHV 403–418 and HSV 485–496.

### helix419 410–419 — C-terminal helix 410–419

function: Chang et al. 2012: d(410–419) is cytoplasmic. GFP-B(369–429) is excluded from the nucleus and sits at the nuclear rim. C-terminal helices contribute to FG-Nup association; GFP-B(289–429) enters the nucleus inefficiently, so the C-terminus alone is not sufficient.

homologNote: MSA pairs EBV 410–419 with KSHV 419–428 and HSV 497–506. HSV NES 492–502 overlaps this HSV window; that NES is HSV-1 biology (Funk et al. 2019), not an EBV 410–419 NES.

### ctail 420–429 — Closing tail

function: Gershburg et al. 2004: loss of aa 375–429 relocates BGLF4 to the cytoplasm. Wang et al. 2005 epitope II includes 327–429. Chang et al. 2012: GFP-B(369–429) is excluded from the nucleus. UniProt chain ends at 429. No published point mutant of 420–429 alone.

homologNote: MSA pairs EBV 420–429 with KSHV 429–441 and HSV 507–516. KSHV 442–444 and HSV 517–518 have no EBV pair.

## Whole-protein EBV function (for the empty-state / gene card)

BGLF4 is the sole EBV protein kinase (Chen, Chang, Huang & Chen 2000; Gershburg & Pagano 2002). It is an early nuclear protein that co-localizes with BMRF1/EA-D in replication compartments and is a virion component (Wang et al. 2005; Asai et al. 2006). Kinase activity is required for efficient infectious virus (Gershburg, Raffa, Torrisi & Pagano 2007; Murata et al. 2009). Documented EBV substrates and jobs include BMRF1, BZLF1, EBNA2, lamin A/C and nuclear egress, condensin/TOP2A chromosome condensation, IRF3, Nup62/Nup153, and SAMHD1 (Lee et al. 2007, 2008; Wang et al. 2009; Chang et al. 2015; Zhang, Lv & Li 2019). Kuny et al. 2010: BGLF4 phosphorylates Rb and lamin A/C and complements yeast cdc28; HSV-1 UL13 does not; KSHV ORF36 phosphorylates Rb/lamin but did not complement cdc28 in that assay.

## Gaps

- No experimental structure and no experimental ligand for BGLF4, ORF36, or UL13.
- No published BGLF4 G-loop glycine mutant; G-loop assignment is sequence plus Gershburg 2010 alignment.
- UniProt ATP windows 110–118 and 128 are PROSITE, and E128A is dispensable (Gershburg et al. 2010).
- NLS debate (Gershburg 2004/2010 versus Chang 2012) is unresolved at the residue-chemistry level.
- NES debate (Li 2012 reporter versus Funk 2019 NEX-TRAP).
- Paywalled or abstract-only for this pass: Park 2000 full text (abstract + UniProt mutagenesis used); several JGV papers read as publisher abstract plus DOI. Chen 2000 full methods were not re-read beyond the citation trail in later papers.
- Pipeline core 37–425 is a pLDDT island, not a paper cut.
- Seeded trio JSON homolog ranges for ATP sites disagree with UniProt F5HGH5 / P04290 feature numbers.
- HSV-1 UL13 strain-17 model is present on this trio (`proteins.hsv.pdb` non-empty). Overlay n = 162, RMSD 1.51 Å. UniProt AlphaFoldDB xref remains empty.
- The 2007 NCBI Bookshelf core-gene table was not readable here (NCBI 403); pairing instead uses ViralZone, Kuny 2010, Gershburg 2008, and Zmasek 2019.

## Citations

Every Author-year token above resolves here. DOIs were checked against Crossref title/author/year.

- Asai, Kato, Kato, Kanamori-Koyama, Sugimoto, Sairenji, Nishiyama & Kawaguchi 2006. Epstein-Barr virus protein kinase BGLF4 is a virion tegument protein that dissociates from virions in a phosphorylation-dependent process and phosphorylates the viral immediate-early protein BZLF1. J Virol 80:5125–5134. DOI 10.1128/JVI.02674-05. PMID 16698993.
- Avey, Tepper, Pifer, Bahga, Williams, Gillen, Li, Ogden & Zhu 2016. Discovery of a coregulatory interaction between Kaposi's sarcoma-associated herpesvirus ORF45 and the viral protein kinase ORF36. J Virol 90:5953–5964. DOI 10.1128/jvi.00516-16. PMID 27099309.
- Bhatt, Wong, Weinberg & Host 2016. A viral kinase mimics S6 kinase to enhance cell proliferation. Proc Natl Acad Sci U S A 113:7876–7881. DOI 10.1073/pnas.1600587113.
- Baer et al. 1984. DNA sequence and expression of the B95-8 Epstein-Barr virus genome. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Chang, Lee, Huang, Yang, Wang & Chen 2012. Epstein-Barr virus protein kinase BGLF4 targets the nucleus through interaction with nucleoporins. J Virol 86:8072–8085. DOI 10.1128/JVI.01058-12. PMID 22623767.
- Chang, Lee, Su, Tsai & Chen 2015. BGLF4 kinase modulates the structure and transport preference of the nuclear pore complex to facilitate nuclear import of Epstein-Barr virus lytic proteins. J Virol 89:1703–1718. DOI 10.1128/JVI.02880-14. PMID 25410863.
- Chee, Lawrence & Barrell 1989. Alpha-, beta- and gammaherpesviruses encode a putative phosphotransferase. J Gen Virol 70:1151–1160. DOI 10.1099/0022-1317-70-5-1151. PMID 2543772.
- Chen, Chang, Huang & Chen 2000. A protein kinase activity associated with Epstein-Barr virus BGLF4 phosphorylates the viral early antigen EA-D in vitro. J Virol 74:3093–3104. DOI 10.1128/JVI.74.7.3093-3104.2000. PMID 10708424.
- Funk, Raschbichler, Lieber, Wetschky, Arnold, Leimser, Biggel, Friedel, Ruzsics & Bailer 2019. Comprehensive analysis of nuclear export of herpes simplex virus type 1 tegument proteins and their Epstein-Barr virus orthologs. Traffic 20:152–167. DOI 10.1111/tra.12627. PMID 30548142.
- Gershburg & Pagano 2002. Phosphorylation of the Epstein-Barr virus (EBV) DNA polymerase processivity factor EA-D by the EBV-encoded protein kinase and effects of the L-riboside benzimidazole 1263W94. J Virol 76:998–1003. DOI 10.1128/JVI.76.3.998-1003.2002. PMID 11773375.
- Gershburg & Pagano 2008. Conserved herpesvirus protein kinases. Biochim Biophys Acta 1784:203–212. DOI 10.1016/j.bbapap.2007.08.009. PMID 17881303.
- Gershburg, Marschall, Hong & Pagano 2004. Expression and localization of the Epstein-Barr virus-encoded protein kinase. J Virol 78:12140–12146. DOI 10.1128/jvi.78.22.12140-12146.2004. PMID 15507600.
- Gershburg, Murphy, Marschall & Gershburg 2010. Key motifs in EBV (Epstein-Barr virus)-encoded protein kinase for phosphorylation activity and nuclear localization. Biochem J 431:227–235. DOI 10.1042/BJ20100558. PMID 20704565.
- Gershburg, Raffa, Torrisi & Pagano 2007. Epstein-Barr virus-encoded protein kinase (BGLF4) is involved in production of infectious virus. J Virol 81:5407–5412. DOI 10.1128/JVI.02398-06. PMID 17360761.
- Kawaguchi, Kato, Tanaka, Kanamori, Nishiyama & Yamanashi 2003. Conserved protein kinases encoded by herpesviruses and cellular protein kinase cdc2 target the same phosphorylation site in eukaryotic elongation factor 1δ. J Virol 77:2359–2368. DOI 10.1128/JVI.77.4.2359-2368.2003. PMID 12551973.
- Kuny, Chinchilla, Culbertson & Kalejta 2010. Cyclin-dependent kinase-like function is shared by the beta- and gamma-subset of the conserved herpesvirus protein kinases. PLoS Pathog 6:e1001092. DOI 10.1371/journal.ppat.1001092.
- Lee, Chen, Wang, Kimura, Takemoto, Lu & Chen 2007. Epstein-Barr virus BGLF4 kinase induces premature chromosome condensation through activation of condensin and topoisomerase II. J Virol 81:5166–5180. DOI 10.1128/JVI.00120-07. PMID 17360754.
- Lee, Huang, Lin, Chang, Chang, Takada & Chen 2008. Epstein-Barr virus BGLF4 kinase induces disassembly of the nuclear lamina to facilitate virion production. J Virol 82:11913–11926. DOI 10.1128/JVI.01100-08. PMID 18815303.
- Li, Wang, Liao, Guzzo, Matunis, Zhu & Hayward 2012. SUMO binding by the Epstein-Barr virus protein kinase BGLF4 is crucial for BGLF4 function. J Virol 86:5412–5421. DOI 10.1128/JVI.00314-12. PMID 22398289.
- Meng et al. 2010. The EBV-encoded protein kinase, EBV-PK, but not the thymidine kinase (EBV-TK), is required for ganciclovir and acyclovir inhibition of lytic viral production. J Virol 84:4534–4542. DOI 10.1128/JVI.02487-09. PMID 20181711.
- Murata et al. 2009. Efficient production of infectious viruses requires enzymatic activity of Epstein-Barr virus protein kinase. Virology 389:75–81. DOI 10.1016/j.virol.2009.04.007. PMID 19427010.
- Park, Lee, Seo, Chung & Choe 2000. Kaposi's sarcoma-associated herpesvirus (human herpesvirus-8) open reading frame 36 protein is a serine protein kinase. J Gen Virol 81:1067–1071. DOI 10.1099/0022-1317-81-4-1067. PMID 10725434.
- Smith & Smith 1989. Identification of new protein kinase-related genes in three herpesviruses, herpes simplex virus, varicella-zoster virus, and Epstein-Barr virus. J Virol 63:450–455. DOI 10.1128/jvi.63.1.450-455.1989. PMID 2535748.
- Soh, Ognibene, Sanders, Schäper, Kaufer & Bosse 2024. A proteome-wide structural systems approach reveals insights into protein families of all human herpesviruses. Nat Commun 15:10230. DOI 10.1038/s41467-024-54668-2. PMID 39592652.
- Wang, Doong, Teng, Lee, Tsai & Chen 2009. Epstein-Barr virus BGLF4 kinase suppresses the interferon regulatory factor 3 signaling pathway. J Virol 83:1856–1869. DOI 10.1128/JVI.01099-08. PMID 19052084.
- Wang, Wang, Guo, Long, Wang & Sun 2016. Amino acids essential for the interaction between cellular heat shock protein 90 and a Kaposi's sarcoma-associated herpesvirus-encoded protein kinase ORF36. Virol Sin 31:509–512. DOI 10.1007/s12250-016-3839-9. PMID 27838882.
- Wang, Yang, Lee, Han, Tsai & Chen 2005. Detection of Epstein-Barr virus BGLF4 protein kinase in virus replication compartments and virus particles. J Gen Virol 86:3215–3225. DOI 10.1099/vir.0.81313-0. PMID 16298966.
- Zhang, Lv & Li 2019. Conserved herpesvirus protein kinases target SAMHD1 to facilitate virus replication. Cell Rep 28:449–459. DOI 10.1016/j.celrep.2019.04.020. PMID 31291580.
- Zhu, Liao, Shan, Zhang, Chen, Hayward, Hayward, Desai & Zhu 2009. Protein array identification of substrates of the Epstein-Barr virus protein kinase BGLF4. J Virol 83:5219–5231. DOI 10.1128/JVI.02378-08. PMID 19244323.
- Zmasek, Knipe, Pellett & Scheuermann 2019. Classification of human Herpesviridae proteins using Domain-architecture Aware Inference of Orthologs (DAIO). Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.

Homolog-only papers used in homologNote lines are cited in ORF36.md and UL13.md.
