# EBV BRLF1 literature annotation

Priority chain: EBV B95-8 BRLF1 / Rta, UniProt P03209, 605 aa (sequence version 1).
Homolog call: **KSHV ORF50 / Rta**, gammaherpesvirus RTA family. No HSV-1 homolog. Catalog already pairs BRLF1 with ORF50. This pass does not rewrite overlay PDBs.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is EBV-priority. KSHV ORF50 biology is cited as a homolog note and is labeled as such.

## Homolog call

Gammaherpesvirus Rta / ORF50 homologs. Not a three-virus core-gene overlay.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BRLF1 | P03209 | B95-8 | 605 |
| KSHV | ORF50 | F5HCV3 | GK18 | 691 |
| HSV-1 | — | — | — | no homolog |

Sources for the pairing:

- Sun et al. 1998: KSHV ORF50 is the homolog of EBV Rta; strongest homology in KSHV aa 103–202 (24% identity, no gaps); whole-protein identity 22% with gaps. DOI 10.1073/pnas.95.18.10866
- Zhu et al. 1999: KSHV ORF50 is a homolog of EBV Rta; overall identity 20%. DOI 10.1128/jvi.73.7.5556-5567.1999
- Staudt & Dittmer: KSHV Rta/ORF50 is the sequence homologue of EBV Rta/BRLF1. DOI 10.1007/978-3-540-34344-8_3. PMID 17089794
- UniProt P03209 similarity: herpesviridae Rta family. Catalog `homologSource`: “UniProt RTA; gammaherpesvirus-only.”
- Lukac et al. 2001: KSHV ORF50 and EBV Rta share N-terminal DNA-binding / oligomerization domains and C-terminal activation domains. DOI 10.1128/jvi.75.15.6786-6799.2001

Pairwise identity / similarity on `pipeline/work/BRLF1/msa.afa` (ungapped columns; similarity = BLOSUM62 > 0):

- EBV–KSHV: 23.6% id / 42.5% sim, n=560

The MSA identity is consistent with Sun 1998 and Zhu 1999.

Do not overlay HSV-1 proteins on this pair. Do not overlay BZLF1 or K-bZIP on Rta.

Current trio JSON `BRLF1.json`: `fit.core` is `[162, 230]` with KSHV n=50, RMSD 1.03 Å. That window is a pLDDT island inside the published N-terminal DNA-binding / dimerization region, not a crystal chain break. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental crystal or cryo-EM chain of BRLF1 exists (see Ligands). Overlay core used by the current pipeline is a pLDDT island.

Published experimental cuts on B95-8 BRLF1 (P03209 numbering):

- Manet et al. 1991: DNA-binding region within the 280 N-terminal amino acids; dimerization region within the 232 N-terminal amino acids; transcriptional activation domain in the C-terminal half. DOI 10.1093/nar/19.10.2661. PMID 1645863
- Manet et al. 1993: acidic activation domain A 515–605; proline-rich region Pro 350–500; A2 548–605 sufficient for activation in Gal4 fusions. PMID 8389627. No DOI on the PubMed record.
- Hsu et al. 2005: NLS narrowed to 401–441; critical basic cluster KRKK 410–413. DOI 10.1099/vir.0.80556-0
- Chen et al. 2005: C-terminal truncation of 30 aa increases DNA binding. DOI 10.1128/jvi.79.15.9635-9650.2005
- Chen et al. 2009: DBIS 555–605; F600 and F605 required for that inhibitory function. DOI 10.1016/j.virol.2009.01.022. PMID 19232420
- UniProt P03209: disordered 307–380 and 447–499. No UniProt DNA-binding domain feature.

Recommended overlay core for a later rebuild: a published N-terminal cut, not the pLDDT island 162–230. Manet 1991 dimerization 1–232 and DNA binding 1–280 are the experimental windows. They are long and include predicted disorder; a later rebuild should justify any shorter fit against those papers.

## Ligands

Experimental complexes only. Do not seat a docked pose.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 6NCA | X-ray 3.30 Å | BRLF1 peptide on HLA-A2 | Kamga 2019. RCSB maps UniProt Q3KSS7 109–117, not P03209. Peptide–MHC complex, not a DNA complex. |

No DNA co-crystal of BRLF1 was found on UniProt P03209 or in the RCSB accession search used here. DNA is the physiological ligand of the N-terminal domain.

## Sections (EBV BRLF1 numbering)

Ranges are inclusive on P03209. Homolog windows are MSA-unaware paper cuts on ORF50, labeled as such.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| dim | 1–232 | Dimerization domain | literature |
| dbd | 1–280 | DNA-binding region | literature |
| mid | 281–400 | Region after the DNA-binding cut, before the NLS window | predicted |
| nls | 401–441 | Nuclear localization window | literature |
| krkk | 410–413 | KRKK NLS core (nested in nls) | literature |
| pro | 350–500 | Proline-rich accessory activation region | literature |
| tad | 416–605 | C-terminal activation domain | literature |
| acid | 515–605 | Acidic activation domain A | literature |
| dbis | 555–605 | DNA-binding inhibitory sequence | literature |
| f600 | 600 | F600 (nested in dbis) | literature |
| f605 | 605 | F605 (nested in dbis) | literature |

### dim 1–232 — Dimerization domain

function: Manet et al. 1991: R binds RRE DNA as a homodimer; dimerization maps within the 232 N-terminal amino acids. Nested inside the DNA-binding region.

homologNote: KSHV ORF50 oligomerization is a tetramer cut, not this EBV dimer cut. Bu et al. 2007 map KSHV tetramerization to ORF50 aa 244–414. Do not copy 1–232 onto ORF50 1–232.

### dbd 1–280 — DNA-binding region

function: Manet et al. 1991: DNA binding within the 280 N-terminal amino acids; no match to a known DNA-binding motif. Chen et al. 2009 cite the same 1–280 / 1–232 cuts. Pipeline core 162–230 sits inside this window and is not a paper boundary.

homologNote: Lukac et al. 2001: KSHV DNA binding maps to ORF50 aa 1–272. That is a KSHV measurement, not an EBV residue map.

### mid 281–400 — Region after the DNA-binding cut, before the NLS window

function: No published point mutant names a residue in 281–400 in the papers read here. Holds the DNA-binding domain relative to the NLS. UniProt disordered 307–380. Confidence `predicted` for the cut.

homologNote: No residue-level homolog map in this pass.

### nls 401–441 — Nuclear localization window

function: Hsu et al. 2005: deletion analysis narrowed the NLS to aa 401–441. GFP–Rta fusions of 1–441 and 100–605 stayed nuclear.

homologNote: KSHV ORF50 NLS2 is aa 516–530 (Bu et al. 2008), not this EBV window.

### krkk 410–413 — KRKK NLS core (nested)

function: Sequence KRKK on P03209. Hsu et al. 2005: KRKK 410–413; mutation to AAAA relocates Rta to the cytoplasm and blocks BGLF5 promoter activation. The cytoplasmic mutant still activated Zp and Rp and could trigger reactivation.

homologNote: No homolog window.

### pro 350–500 — Proline-rich accessory activation region

function: Manet et al. 1993: proline-rich region 350–500 is insufficient alone and potentiates the acidic domain in a cell-specific manner. Overlaps the NLS window.

homologNote: No homolog window.

### tad 416–605 — C-terminal activation domain

function: Chen et al. 2009 cite Manet 1991 for transactivation domain 416–605. Manet 1991 located activation in the C-terminal half and named proline-rich and acidic regions without the later 416 start in the abstract used here.

homologNote: Lukac et al. 1999: KSHV activation domain 531–691 / Gal4-C50 486–691. KSHV numbering, not an EBV map.

### acid 515–605 — Acidic activation domain A

function: Manet et al. 1993: acidic domain A 515–605; A2 548–605 sufficient for Gal4 activation; interacts with TBP and TFIIB.

homologNote: No homolog window.

### dbis 555–605 — DNA-binding inhibitory sequence

function: Chen et al. 2009: aa 555–605 inhibit DNA binding when fused to Rta 1–350. Chen et al. 2005: deletion of the C-terminal 30 aa increases DNA binding.

homologNote: No homolog window.

### f600 600 — F600 (nested)

function: P03209 residue 600 is Phe. Chen et al. 2009: F600A/F605A abolishes DBIS activity and reduces transactivation.

homologNote: No homolog window.

### f605 605 — F605 (nested)

function: P03209 C-terminal residue is Phe. Same Chen 2009 double mutant as F600.

homologNote: No homolog window.

## Whole-protein EBV function

BRLF1 / Rta is an EBV immediate-early transcription factor that binds RRE DNA as a dimer and activates lytic promoters (Manet et al. 1991). Rta and Zta cooperate to drive the lytic cascade (Feederle et al. 2000). Rta can act indirectly at some promoters, including Sp1/Sp3 sites at Rp (Ragoczy & Miller 2001). UniProt also records DCR3 promoter binding (Ho et al. 2007), epithelial senescence (Chen et al. 2009 Cell Cycle), SUMO depletion (De La Cruz-Herrera et al. 2018), tegument association with BORF1 (Huang et al. 2020), and RNA Pol III / inflammasome effects (Long et al. 2021).

## Gaps

- No BRLF1 DNA co-crystal. 6NCA is an HLA peptide complex on a non-B95-8 accession.
- Pipeline core 162–230 is a pLDDT island. Manet cuts are 1–232 and 1–280.
- Manet 1993 has PMID 8389627 and no DOI on the PubMed record.
- DNA-binding domain citations sometimes say 1–320 or 1–350 (Chen 2009 minimal construct). Manet 1991 remains the primary cut used here.
- Current trio JSON sections are UniProt disorder seeds with empty function text. This file does not rewrite `public/data/trios/BRLF1.json`.
- ORF50 trio JSON is stored under the BRLF1 trio id. There is no separate `ORF50.json`.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Bu, Carroll, Palmeri & Lukac 2007. J Virol. DOI 10.1128/jvi.00140-07. PMID 17392367. Homolog note.
- Bu et al. 2008. J Virol 82:10709–10723. DOI 10.1128/jvi.01012-08. PMID 18715905. Homolog note.
- Chang et al. 2005. Nucleic Acids Res. DOI 10.1093/nar/gki956. PMID 16314315.
- Chen et al. 2005. J Virol 79:9635–9650. DOI 10.1128/jvi.79.15.9635-9650.2005.
- Chen et al. 2009. Virology 386:448–461. DOI 10.1016/j.virol.2009.01.022. PMID 19232420.
- Chen, Chen, Tsai et al. 2009. Cell Cycle 8:58–65. DOI 10.4161/cc.8.1.7411. PMID 19098430.
- De La Cruz-Herrera et al. 2018. PLoS Pathog 14:e1007176. DOI 10.1371/journal.ppat.1007176. PMID 29979787.
- Feederle et al. 2000. EMBO J 19:3080–3089. DOI 10.1093/emboj/19.12.3080. PMID 10856251.
- Ho et al. 2007. J Virol 81:4837–4847. DOI 10.1128/jvi.02448-06. PMID 17301127.
- Hsu et al. 2005. J Gen Virol 86:317–. DOI 10.1099/vir.0.80556-0.
- Huang et al. 2020. Biochem Biophys Res Commun 523:773–779. DOI 10.1016/j.bbrc.2020.01.017. PMID 31948747.
- Long et al. 2021. EMBO Rep 22:e50714. DOI 10.15252/embr.202050714. PMID 33225563.
- Lukac, Kirshner & Ganem 1999. J Virol 73:9348–9361. DOI 10.1128/jvi.73.11.9348-9361.1999. Homolog note.
- Lukac et al. 2001. J Virol 75:6786–6799. DOI 10.1128/jvi.75.15.6786-6799.2001. PMID 11435557. Homolog note.
- Manet et al. 1991. Nucleic Acids Res 19:2661–2667. DOI 10.1093/nar/19.10.2661. PMID 1645863.
- Manet et al. 1993. Gene Expr 3:49–59. PMID 8389627. No DOI on the PubMed record.
- Ragoczy & Miller 2001. J Virol 75:5240–5251. DOI 10.1128/jvi.75.11.5240-5251.2001.
- Staudt & Dittmer. Curr Top Microbiol Immunol 312:71–100. DOI 10.1007/978-3-540-34344-8_3. PMID 17089794.
- Sun et al. 1998. Proc Natl Acad Sci USA 95:10866–10871. DOI 10.1073/pnas.95.18.10866.
- Zhu et al. 1999. J Virol 73:5556–5567. DOI 10.1128/jvi.73.7.5556-5567.1999.

PDB DOI: 10.2210/pdb6NCA/pdb.
