# KSHV ORF50 / Rta literature annotation

Priority chain: KSHV GK18 ORF50 / Rta, UniProt F5HCV3, 691 aa (sequence version 1).
Homolog call: **EBV BRLF1 / Rta**, gammaherpesvirus RTA family. No HSV-1 homolog. Catalog already pairs ORF50 with BRLF1. This pass does not rewrite overlay PDBs.
Annotation confidence for this pass: `literature` where a paper names the cut; otherwise labeled.

This file is KSHV-priority. EBV BRLF1 biology is cited as a homolog note and is labeled as such.

## Homolog call

Gammaherpesvirus Rta / ORF50 homologs. Not a three-virus core-gene overlay.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF50 | F5HCV3 | GK18 | 691 |
| EBV | BRLF1 | P03209 | B95-8 | 605 |
| HSV-1 | — | — | — | no homolog |

Sources for the pairing: same papers as the BRLF1 page. Sun et al. 1998 DOI 10.1073/pnas.95.18.10866; Zhu et al. 1999 DOI 10.1128/jvi.73.7.5556-5567.1999; Staudt & Dittmer DOI 10.1007/978-3-540-34344-8_3; Lukac et al. 2001 DOI 10.1128/jvi.75.15.6786-6799.2001. Catalog `homologSource`: “UniProt RTA; gammaherpesvirus-only.”

Pairwise identity / similarity on `pipeline/work/BRLF1/msa.afa`: EBV–KSHV 23.6% id / 42.5% sim, n=560.

There is no `public/data/trios/ORF50.json`. The overlay lives under trio id BRLF1. Current fit core is EBV 1–232, the Manet et al. 1991 dimerization window, not a published ORF50 cut. This pass writes `segmentsByPriority.kshv` on `BRLF1.json` and does not rewrite overlay PDBs.

## Published domain / core cut

No experimental crystal or cryo-EM chain of ORF50 was found on UniProt F5HCV3 or in the RCSB accession search used here.

Published experimental cuts on KSHV ORF50 (F5HCV3 / 691-aa numbering):

- Sun et al. 1998: spliced product is 691 aa; strongest EBV homology in aa 103–202. DOI 10.1073/pnas.95.18.10866
- Lukac, Kirshner & Ganem 1999: activation domain at the C-terminus, aa 531–691; Gal4-C50 uses aa 486–691; deletion of the C-terminal 161 aa (ORF50ΔSTAD, truncated at 530) retains DNA binding and acts as a dominant negative. DOI 10.1128/jvi.73.11.9348-9361.1999
- Lukac et al. 2001: DNA binding mediated by the amino-terminal 272 amino acids; C-terminal fragment 525–691 does not bind the ORF57/K-bZIP element. DOI 10.1128/jvi.75.15.6786-6799.2001
- Chang et al. 2002: DNA-binding / dimerization domain cited as aa 1–530; activation domain aa 486–691; putative NLS aa 1–13 and 516–530. DOI 10.1128/jvi.76.7.3168-3178.2002
- Bu et al. 2007: leucine heptapeptide repeat 244–275 necessary but not sufficient for oligomerization; tetramerization uses 244–414; tetramers suffice for transactivation and reactivation. DOI 10.1128/jvi.00140-07
- Chen et al. 2000: N-terminal NLS sufficient to move β-galactosidase to the nucleus; cloned ORF50 without the spliced N-terminal exon neither localizes to nuclei nor transactivates. DOI 10.1128/jvi.74.18.8623-8634.2000
- Bu et al. 2008: NLS2 aa 516–530 is necessary and sufficient for nuclear localization; putative NLS1 aa 6–12 is dispensable in their assays. DOI 10.1128/jvi.01012-08
- UniProt F5HCV3: disordered 482–582 and 626–677; O-GlcNAc Thr366/Thr367; mutagenesis C141, H145, K152.

Recommended overlay core for a later rebuild: none that is a crystal cut. Experimental DNA-binding window is 1–272 (Lukac 2001). Tetramerization window is 244–414 (Bu 2007). Pipeline core on the EBV-priority trio is BRLF1 1–232 and must not be labeled an ORF50 paper cut.

## Ligands

Experimental complexes only. Do not seat a docked pose.

No ORF50 PDB is listed on UniProt F5HCV3. RCSB accession search for F5HCV3 returned no entry. DNA is the physiological ligand of the N-terminal domain. Host proteins (Oct-1, PARP1, ORF57) are partners, not seated ligands.

## Sections (KSHV ORF50 numbering)

Ranges are inclusive on F5HCV3. Homolog windows: none at residue level.

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nls1 | 6–12 | Putative NLS1 | literature |
| dbd | 1–272 | N-terminal DNA-binding region | literature |
| homol | 103–202 | Strongest EBV Rta homology window (nested) | literature |
| stub | 141–152 | STUbL / DNA-binding mutagenesis cluster | literature |
| lr | 244–275 | Proline-rich leucine heptapeptide repeat | literature |
| tet | 244–414 | Tetramerization domain | literature |
| mid | 415–485 | Region after tetramerization, before Gal4-C50 | predicted |
| nls2 | 516–530 | Functional NLS2 | literature |
| tad | 531–691 | C-terminal activation domain | literature |
| c50 | 486–691 | Gal4-C50 activation fragment | literature |

### nls1 6–12 — Putative NLS1

function: Bu et al. 2008: putative NLS1 aa 6–12. Deletion of exon 1, including this motif, did not block nuclear localization, transactivation, or reactivation in their assays. Chen et al. 2000 had assigned nuclear localization to an N-terminal NLS. Both papers are recorded; Bu 2008 is the later deletion test.

homologNote: EBV Rta NLS is KRKK 410–413 (Hsu 2005), not this N-terminal KSHV motif.

### dbd 1–272 — N-terminal DNA-binding region

function: Lukac et al. 2001: N-terminal 272 aa contain the primary DNA-binding activity for the ORF57/K-bZIP element. Chang et al. 2002 cite a broader 1–530 DNA-binding / dimerization domain for the dominant-negative ΔSTAD construct. Both cuts are recorded.

homologNote: EBV Rta DNA binding maps to BRLF1 1–280 (Manet 1991). Do not copy 1–272 onto BRLF1 1–272.

### homol 103–202 — Strongest EBV Rta homology window (nested)

function: Sun et al. 1998: strongest homology with EBV Rta in aa 103–202, 24% identity, no gaps. This is a sequence-comparison window, not a functional deletion cut.

homologNote: Homolog note only. The window is KSHV numbering.

### stub 141–152 — STUbL / DNA-binding mutagenesis cluster

function: Izumiya et al. 2013: K-Rta has STUbL-like activity; mutation of C141 or H145 diminishes SUMO depletion, and C155 lies outside the Ring-like domain. DOI 10.1371/journal.ppat.1003506. The 141–152 span is the annotation cluster around C141 and H145 plus UniProt mutagenesis K152. Izumiya et al. 2013 do not publish 141–152 as a deletion window.

homologNote: No homolog window.

### lr 244–275 — Proline-rich leucine heptapeptide repeat

function: Bu et al. 2007: LR aa 244–275 is necessary but not sufficient for oligomer formation. Proline content, not leucine content, determines oligomeric state. L3P mutant forms tetramers and retains transactivation.

homologNote: EBV Rta dimerization is the N-terminal 232 aa (Manet 1991), a different cut.

### tet 244–414 — Tetramerization domain

function: Bu et al. 2007: LR functions with the central portion 245–414. Wild-type and mutant ORF50 form tetramers and higher-order multimers, not monomers, in solution.

homologNote: No residue-level EBV map.

### mid 415–485 — Region after tetramerization, before Gal4-C50

function: No published ORF50 deletion or point mutant names a residue in 415–485 in the papers used here. Bu et al. 2007 stop the tetramerization cut at 414. Lukac, Kirshner & Ganem 1999 start Gal4-C50 at 486. Confidence is predicted.

homologNote: MSA pairs KSHV 415–485 with EBV 371–439. That is an alignment window, not an EBV paper cut.

### nls2 516–530 — Functional NLS2

function: Sequence on F5HCV3 516–530 is KRKQRSKERSSKKRK. Bu et al. 2008: deletion of 516–530 confines Rta to the cytoplasm and blocks transactivation; NLS2 fused to GFP is nuclear. Chang et al. 2002 had listed this stretch as a putative NLS.

homologNote: EBV NLS is BRLF1 410–413, not this window.

### tad 531–691 — C-terminal activation domain

function: Lukac et al. 1999: principal activation domain between aa 531 and 691; truncation at 530 loses transactivation and reactivation.

homologNote: EBV activation domain is cited as BRLF1 416–605 / acidic 515–605. Different numbering.

### c50 486–691 — Gal4-C50 activation fragment

function: Lukac et al. 1999: C50, the C-terminal 205 aa (486–691), retains full Gal4 transactivation. Overlaps NLS2 and the activation domain.

homologNote: No homolog window.

## Whole-protein KSHV function

ORF50 / Rta is necessary and sufficient for KSHV reactivation from latency (Lukac et al. 1999; Bu et al. 2007). It binds viral promoters directly (Lukac et al. 2001; Chang et al. 2002) and cooperates with ORF57 (Malik, Blackbourn et al. 2004). UniProt also records PARP1 inhibition (Ko et al. 2012), STUbL-like activity (Izumiya et al. 2013), MyD88 degradation (Zhao et al. 2015), Itch-dependent vFLIP turnover (Chmura et al. 2017), SMC5/6 antagonism (Han et al. 2022), and RNF20/40 use (Spires et al. 2023). Direct targets identified by Bu et al. 2008 include PAN, ORF57, ORF56, K2, ORF37, K14, K9, and ORF52.

## Gaps

- No ORF50 experimental structure.
- DNA-binding cuts differ: 1–272 (Lukac 2001) versus 1–530 (ΔSTAD citations).
- NLS1 function differs between Chen 2000 and Bu 2008.
- Pipeline fit is stored on the BRLF1 trio and uses EBV core 1–232.
- UniProt F5HCV3 lists no PDB cross-reference.
- Residues 415–485 have no published ORF50 cut in the papers used here and stay predicted on the KSHV table.
- Izumiya et al. 2013 name C141 and H145; they do not publish 141–152 as a deletion window. UniProt lists K152. The 141–152 cluster is the annotation span around those named residues.
- This file does not rewrite overlay PDBs.

## Citations

- Bu, Carroll, Palmeri & Lukac 2007. J Virol. DOI 10.1128/jvi.00140-07. PMID 17392367.
- Bu et al. 2008. J Virol 82:10709–10723. DOI 10.1128/jvi.01012-08. PMID 18715905.
- Carroll et al. 2007. J Virol. DOI 10.1128/jvi.00265-07. PMID 17537858.
- Chang et al. 2002. J Virol 76:3168–3178. DOI 10.1128/jvi.76.7.3168-3178.2002.
- Chen et al. 2000. J Virol 74:8623–8634. DOI 10.1128/jvi.74.18.8623-8634.2000.
- Chmura et al. 2017. Virology. DOI 10.1016/j.virol.2016.11.016. PMID 27912080.
- Glenn et al. 1999. J Virol 73:6953–6963. DOI 10.1128/jvi.73.8.6953-6963.1999. PMID 10400794.
- Han et al. 2022. PLoS Pathog. DOI 10.1371/journal.ppat.1010744. PMID 35914008.
- Izumiya et al. 2013. PLoS Pathog 9:e1003506. DOI 10.1371/journal.ppat.1003506. PMID 23990779.
- Ko et al. 2012. J Biomed Sci 19:12. DOI 10.1186/1423-0127-19-12. PMID 22300411.
- Lukac, Kirshner & Ganem 1999. J Virol 73:9348–9361. DOI 10.1128/jvi.73.11.9348-9361.1999.
- Lukac et al. 2001. J Virol 75:6786–6799. DOI 10.1128/jvi.75.15.6786-6799.2001. PMID 11435557.
- Malik, Blackbourn et al. 2004. J Gen Virol. DOI 10.1099/vir.0.79784-0. PMID 15269354.
- Manet et al. 1991. Nucleic Acids Res 19:2661–2667. DOI 10.1093/nar/19.10.2661. Homolog note.
- Spires et al. 2023. J Virol. DOI 10.1128/jvi.01389-23. PMID 37888983.
- Staudt & Dittmer. Curr Top Microbiol Immunol 312:71–100. DOI 10.1007/978-3-540-34344-8_3. PMID 17089794.
- Sun et al. 1998. Proc Natl Acad Sci USA 95:10866–10871. DOI 10.1073/pnas.95.18.10866.
- Zhao et al. 2015. J Virol. DOI 10.1128/jvi.02591-14. PMID 25320320.
- Zhu et al. 1999. J Virol 73:5556–5567. DOI 10.1128/jvi.73.7.5556-5567.1999.
