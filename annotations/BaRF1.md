# EBV BaRF1 literature annotation

Priority chain: EBV B95-8 BaRF1, UniProt P0CAP6, 302 aa (sequence version 1).
Homologs: KSHV GK18 ORF60, UniProt F5HAW0, 305 aa; HSV-1 strain 17 UL40, UniProt P10224, 340 aa.
This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes.

BaRF1 is the RNR small subunit. BARF1 (UniProt P03228) is a different EBV gene, the secreted CSF1R-binding protein. Do not merge those two names.

## Homolog call

Reciprocal RNR small-subunit positional orthologs.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BaRF1 | P0CAP6 | B95-8 | 302 |
| KSHV | ORF60 | F5HAW0 | GK18 | 305 |
| HSV-1 | UL40 | P10224 | 17 | 340 |

Sources for the pairing:

- ICTV Orthoherpesviridae Table 2: ribonucleotide reductase subunit 2 is UL40 (HSV-1), lost in HCMV, ORF60 (KSHV). Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Gibson, Stockwell, Ginsburg & Barrell 1984: two EBV early genes are homologous to the HSV 140K and 38K ribonucleotide-reductase proteins. DOI 10.1093/nar/12.12.5087. PMID 6330697.
- Zmasek et al. 2019 DAIO Table 2 lists the large-subunit SOG UL39 / BORF2 / ORF61. This pass did not find a separate DAIO row for the small subunit. Pairing of BaRF1 / ORF60 / UL40 uses ICTV, Gibson et al. 1984, and UniProt recommended-name identity.

MSA identity / similarity (`pipeline/work/BaRF1/msa.afa`, ungapped columns, BLOSUM62 > 0):

- EBV–KSHV: 57.3% id / 73.8% sim, n=302
- EBV–HSV-1: 37.4% id / 54.6% sim, n=302
- KSHV–HSV-1: 37.0% id / 56.1% sim, n=305

## Domain / core cut

No current experimental structure of BaRF1, ORF60, or UL40. UniProt PDB cross-references for P0CAP6, F5HAW0, and P10224 are empty. RCSB entry lookups for 4A5E, 4A5F, and 4A5D returned 404.

Retracted / obsolete: Schmitzberger et al. 2012 reported EBV R2 crystals; the paper was retracted (DOI 10.1021/cb300098t) and the related PDB entries are not available. Those coordinates are not used. Residue claims that appear only in the retracted crystal paper are not treated as literature.

Published experimental facts on BaRF1:

- Tomter et al. 2011: recombinant EBV R2 reconstituted with Fe2+ forms a tyrosyl radical, about one radical per dimer; g1 = 2.0080; the dimetal/radical site is more accessible and Fe2+ affinity is lower than E. coli R2; hydroxyurea quenches the radical. The paper names Glu61 as the glutamate that occupies the sequence position of the common iron-coordinating aspartate in HSV-1 and mouse R2. The text read here does not name Tyr98. DOI 10.1371/journal.pone.0025022. PMID 21980375.
- Cheng et al. 2019: BaRF1 co-IP with BORF2 does not require BORF2 residues 26–50 and is less dependent on BORF2 688–739. That is a BORF2 deletion result, not a BaRF1 residue map. DOI 10.1038/s41564-018-0284-6.
- Shaban et al. 2022: 7RW6 has no BaRF1; the BaRF1 site is predicted opposite the A3B face. DOI 10.1126/sciadv.abm2827.

Database cuts:

- UniProt P0CAP6 HAMAP: active site 98; Fe binding sites 61, 91, 94, 154, 188, 191; transmembrane helix 147–167. Evidence codes are ECO:0000255 HAMAP-Rule MF_04028, not an EBV crystal. No paper read here supports a transmembrane assignment.
- B95-8 sequence: Glu61, Glu91, His94, Tyr98, Glu154, Glu188, His191. C-terminus YTMLVVDDL.
- AlphaFold of P0CAP6: longest pLDDT ≥ 70 island 4–275. Pipeline core is 4–275, labeled pLDDT island.

Overlay core stays EBV 4–275. No published BaRF1 domain cut exists. Do not refit.

## Ligands

None. No current RCSB complex. Do not seat iron, hydroxyurea, or a retracted crystal ligand. Tomter et al. 2011 used hydroxyurea as a radical scavenger in solution, not as a deposited complex.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–302 | BaRF1 RNR small subunit | literature |
| tray111 | 111–129 | Traylen peptide 111–129 | literature |
| tray172 | 172–186 | Traylen peptide 172–186 | literature |
| tray194 | 194–205 | Traylen peptide 194–205 | literature |
| tray211 | 211–219 | Traylen peptide 211–219 | literature |
| tray220 | 220–232 | Traylen peptide 220–232 | literature |
| tray233 | 233–242 | Traylen peptide 233–242 | literature |
| tray255 | 255–271 | Traylen peptide 255–271 | literature |
| ntip | 1–3 | N-terminal tip before the pLDDT island | predicted |
| body-n | 4–60 | Core before Glu61 | predicted |
| tray9 | 9–22 | Traylen peptide 9–22 | literature |
| e61 | 61 | Glu61, named by Tomter et al. 2011 | literature |
| fe1 | 91–94 | UniProt Fe ligands Glu91 and His94 | uniprot |
| y98 | 98 | Tyr98, UniProt active site | uniprot |
| fe2 | 154 | UniProt Fe ligand Glu154 | uniprot |
| fe3 | 188–191 | UniProt Fe ligands Glu188 and His191 | uniprot |
| ctail | 276–293 | Low-pLDDT C-terminal stretch before the nonapeptide | predicted |
| r1bind | 294–302 | C-terminal nonapeptide YTMLVVDDL | literature |

### chain 1–302

function: Gibson, Stockwell, Ginsburg & Barrell 1984 paired the EBV gene with the HSV 38K ribonucleotide-reductase protein. Tomter et al. 2011 reconstituted a tyrosyl radical in recombinant EBV R2 and quenched it with hydroxyurea. Cheng et al. 2019 used BaRF1 as the BORF2 partner. No EBV paper read here measured CDP reduction by a purified BORF2–BaRF1 complex. Traylen et al. 2015 Table S1 printed catalog-matching BaRF1 peptides nested on this table. Those windows are mass-spectrometry prints, not functional domain mutants.

### Nested Traylen et al. 2015 peptides

Traylen et al. 2015 Table S1 printed peptide sequences and no residue-number column. Catalog positions below are unique sequence matches on P0CAP6. These windows are mass-spectrometry peptide prints, not functional domain mutants. Do not copy them onto ORF60 or UL40. DOI 10.3390/pathogens4040739.

- tray9 9–22 `DHEGFACLTVETHR`
- tray111 111–129 `AAMNAYAEAIMADEALQAK`
- tray172 172–186 `GLMPGICLANNYISR`
- tray194 194–205 `AASLLYNSMTAK`
- tray211 211–219 `ATWIQELFR`
- tray220 220–232 `TAVEVETAFIEAR`
- tray233 233–242 `GEGVTLVDVR`
- tray255 255–271 `ILGDIGQAPLYGTPPPK`

### e61 61

function: Tomter et al. 2011: EBV R2 has Glu61 in the sequence position of the common iron-coordinating aspartate of HSV-1 and mouse R2. Sequence at 61 is E. No published Glu61 mutant was read. The retracted 2012 crystal description is not used.

homologNote: MSA pairs EBV Glu61 with KSHV Glu64 and HSV Asp94. The HSV aspartate is the comparator named by Tomter et al. 2011, not an EBV residue.

### y98 98

function: UniProt P0CAP6 lists Tyr98 as the active site (HAMAP). Sequence at 98 is Y. Tomter et al. 2011 measured the EBV R2 tyrosyl radical without naming Tyr98 in the text read here. Sjöberg et al. 1985 aligned EBV R2 with E. coli and proposed Tyr-122, in E. coli numbering, as the radical tyrosine. That paper did not print an EBV residue number. Confidence stays UniProt.

### r1bind 294–302

function: Gaudreau et al. 1987: a nonapeptide corresponding to the EBV R2 COOH terminus inhibited HSV-1 ribonucleotide reductase, 3.1-fold less potently than the HSV nonapeptide YAGAVVNDL. The abstract read here does not print the EBV peptide sequence. Catalog BaRF1 ends YTMLVVDDL. No BaRF1 truncation of this nonapeptide was found.

homologNote: The Gaudreau assay used the EBV peptide against HSV-1 reductase. Filatov et al. 1992 deleted HSV GAVVNDL. ORF60 ends YTTCVTDDL. Do not copy either homolog sequence onto BaRF1.

## Gaps

- No current experimental structure.
- Retracted 2012 crystal paper and unavailable PDB entries are excluded.
- UniProt transmembrane 147–167 is unsupported by the papers read here.
- Tomter et al. 2011 named Glu61 and did not name Tyr98.
- Gaudreau et al. 1987 tested an EBV C-terminal nonapeptide; the abstract does not print the peptide sequence. Catalog residues 294–302 are YTMLVVDDL.
- No published BaRF1 C-terminal truncation.
- Traylen et al. 2015 peptides are detection prints; catalog positions are unique sequence matches.
- Pipeline core 4–275 is a pLDDT island.

## Citations

- Cheng et al. 2019. Nat Microbiol 4:78–88. DOI 10.1038/s41564-018-0284-6. PMID 30420783.
- Filatov, Ingemarson, Gräslund & Thelander 1992. J Biol Chem 267:15816–15822. DOI 10.1016/S0021-9258(19)49608-7. PMID 1322407. HSV comparator only.
- Gaudreau, Michaud, Cohen, Langelier & Brazeau 1987. J Biol Chem 262:12413–12416. DOI 10.1016/S0021-9258(18)45218-0. PMID 3040743.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Gibson, Stockwell, Ginsburg & Barrell 1984. DOI 10.1093/nar/12.12.5087. PMID 6330697.
- Schmitzberger et al. 2012. Retraction notice. DOI 10.1021/cb300098t. Cited only as a retracted structure report.
- Shaban et al. 2022. DOI 10.1126/sciadv.abm2827. PMID 35476445.
- Sjöberg et al. 1985. FEBS Lett 183:99–102. DOI 10.1016/0014-5793(85)80962-5. PMID 2984052. Alignment proposal only; no EBV residue number.
- Tomter et al. 2011. PLoS One 6:e25022. DOI 10.1371/journal.pone.0025022. PMID 21980375.
- Traylen et al. 2015. Pathogens 4:739–751. DOI 10.3390/pathogens4040739.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005.
