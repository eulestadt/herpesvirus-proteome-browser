# EBV BNRF1 literature annotation

Priority chain: EBV B95-8 BNRF1 / major tegument protein, UniProt P03179, 1318 aa.
Homolog call in this catalog: **none**. Catalog `homologs` lists only `ebv: BNRF1`. `homologSource` is null.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. KSHV ORF75 is discussed only as a literature comparison. It is not a catalog overlay partner.

## Homolog call

**none** in `public/data/catalog.json`.

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BNRF1 | P03179 | B95-8 | 1318 | single chain |
| KSHV | — | — | — | — | no catalog homolog |
| HSV-1 | — | — | — | — | no homolog |

Literature comparison, not a catalog edge:

- ViralZone tegument table, gamma row: BNRF1 (EBV) · ORF75 (KSHV), function “Inhibition of DAXX/PML”, conservation “Gamma”. https://viralzone.expasy.org/5636
- Catalog lists KSHV ORF75 (UniProt Q9QR70, 1296 aa) as its own unique gene, `homologs: {kshv: ORF75}`.
- Tsai et al. 2011: BNRF1 homologues are present in gammaherpesviruses and absent from alpha- and betaherpesviruses; KSHV ORF75 did not appear to interact with Daxx in their unpublished comparison. DOI 10.1371/journal.ppat.1002376
- Huang et al. 2016: BNRF1 binds DAXX–H3.3–H4; KSHV ORF75 does not; DAXX-contact residues are not conserved on ORF75. DOI 10.1038/ncomms12707
- Full et al. 2014: KSHV ORF75 depletes ATRX and is essential for KSHV lytic replication. DOI 10.1371/journal.ppat.1003863. That is KSHV biology.

Why the overlay call stays none: the catalog does not list the edge, and this pass does not invent homolog edges. HSV-1 has no BNRF1 ortholog in ViralZone or the catalog. Do not overlay ORF75 or any HSV tegument protein on BNRF1.

Current trio JSON `BNRF1.json`: one EBV chain; `fit.core` `[1035, 1288]` with note “No shared globular core — models are not overlaid.” That window is a pLDDT island, not a published domain cut. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with a catalog homolog. Overlay core: none. Catalog `hasCore` is false.

Published experimental cuts on BNRF1:

- Tsai et al. 2011: Daxx-interaction domain DID 360–600; deletion d2 (300–600) loses Daxx binding; DID alone binds Daxx. FGARAT / AIR synthetase homology regions are separate from the DID. DOI 10.1371/journal.ppat.1002376
- Huang et al. 2016: crystal of DID fragment 381–599 with DAXX HBD and H3.3–H4 (PDB 5KDM, 3.50 Å). Loops L1, L5, L11, L12 contact the chaperone. DOI 10.1038/ncomms12707
- Feederle et al. 2006: ΔBNRF1 virus still replicates and produces particles; primary B-cell infection and EBNA2 expression drop about 20-fold. DOI 10.1128/jvi.00473-06
- Yiu et al. 2022: BNRF1 targets SMC5/6 for calpain-, Cul7-, and proteasome-dependent degradation. No residue map of the SMC5/6 contact was extracted in this pass. DOI 10.1016/j.celrep.2022.110411

Strain note: 5KDM BNRF1 chain is UniProt Q1HVJ0, EBV strain AG876, not B95-8 P03179. Pairwise comparison of the two 1318-aa sequences: eight substitutions, including B95-8 S587 versus AG876 R587, inside the DID. Contact residues named by Huang et al. 2016 (Y390, P460, K461, G462, V546, L548, D568, D569) are identical in both sequences. Modeled Cα on 5KDM chain D: 383–400, 413–480, 488–581. UniProt P03179 has no PDB cross-reference; RCSB search by P03179 returned no hit; PDBe maps 5KDM to Q1HVJ0.

Pipeline pLDDT island 1035–1288 is not a published BNRF1 domain. Recommended overlay core: none, until a catalog homolog edge exists. The only experimental globular fragment is the DID, approximately 381–599.

## Ligands

No small-molecule ligand. PDB 5KDM contains BNRF1 DID, DAXX, histone H3.3, and histone H4. Those are protein partners, not a ligand toggle. Do not seat a docked DAXX peptide on the B95-8 AlphaFold chain.

## Sections (EBV BNRF1 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–359 | N-terminus before the DID | literature |
| did | 360–600 | Daxx-interaction domain | literature |
| crystal | 381–599 | Crystallized DID fragment | literature |
| y390 | 390 | L1 contact Tyr390 (nested) | literature |
| l5 | 460–462 | L5 contact Pro460–Gly462 (nested) | literature |
| l11 | 546–549 | L11 contact Val546–Gly549 (nested) | literature |
| l12 | 568–569 | L12 contact Asp568–Asp569 (nested) | literature |
| mid | 601–1034 | Body after the DID, including FGARAT homology | literature |
| cfrag | 1035–1288 | C-terminal high-pLDDT island | predicted |
| ctail | 1289–1318 | Closing tail | predicted |

### nterm 1–359 — N-terminus before the DID

function: Tsai et al. 2011 deletion d1 covers the first 300 aa and still binds Daxx. No published point mutant names a residue in 1–359 in the papers read here. Feederle et al. 2006 studied a gene knockout, not an N-terminal truncation series.

homologNote: No catalog homolog. Do not map BNRF1 1–359 onto KSHV ORF75 1–359. ORF75 DAXX binding is absent (Tsai 2011; Huang 2016).

### did 360–600 — Daxx-interaction domain

function: Tsai et al. 2011: DID 360–600 binds Daxx and is required for disruption of DAXX–ATRX; DID alone binds Daxx but only partially displaces ATRX. d26, which deletes part of this window, loses Daxx binding and fails to support the BNRF1 rescue of primary infection in their complementation assay. Tsai et al. 2014: BNRF1 forms a ternary complex with Daxx and H3.3–H4. DOI 10.1128/jvi.01895-14

homologNote: No catalog homolog. Huang et al. 2016: KSHV ORF75 does not bind DAXX–H3.3–H4. Full et al. 2014: ORF75 depletes ATRX. That ATRX job is KSHV, not a BNRF1 residue result.

### crystal 381–599 — Crystallized DID fragment

function: Huang et al. 2016 crystallized BNRF1 381–599 (AG876) with DAXX HBD and H3.3–H4. The DID fold is similar to the B-lobe of Salmonella FGARAT / PurL. Modeled density on 5KDM chain D covers 383–400, 413–480, and 488–581, not the full 381–599 construct.

homologNote: No catalog homolog. The 5KDM chain is AG876 Q1HVJ0.

### y390 390 — L1 contact Tyr390 (nested)

function: Huang et al. 2016: Y390 on loop L1 contacts the DAXX–histone complex. Y390A severely disrupted BNRF1–DAXX interaction and PML-NB localization.

homologNote: No catalog homolog. Do not transfer Y390 onto ORF75.

### l5 460–462 — L5 contact Pro460–Gly462 (nested)

function: Huang et al. 2016: P460, K461, G462 on loop L5. K461A had a modest effect; Y390A/K461A severely disrupted DAXX binding.

homologNote: No catalog homolog.

### l11 546–549 — L11 contact Val546–Gly549 (nested)

function: Huang et al. 2016: V546 and L548; P547 and G549 hydrogen-bond the H4 tail; L548 inserts into a DAXX hydrophobic pocket. V546D/L548D and V546A/L548A disrupt complex formation. Recombinant virus with V546D/L548D is defective for latent-gene activation and B-cell proliferation.

homologNote: No catalog homolog.

### l12 568–569 — L12 contact Asp568–Asp569 (nested)

function: Huang et al. 2016: D568 and D569 on the long L12 loop contact basic residues of H3.3 and DAXX. D568A/D569A abrogates quaternary-complex formation; the mutant protein was unstable in their immunoprecipitation. Recombinant D568A/D569A virus fails to drive latent transcription and B-cell outgrowth.

homologNote: No catalog homolog. B95-8 S587 versus AG876 R587 sits inside the DID but was not named as a DAXX contact in Huang 2016.

### mid 601–1034 — Body after the DID, including FGARAT homology

function: Tsai et al. 2011: FGARAT and AIR synthetase homology regions lie outside the DID; deletions that hit those regions still pulled down Daxx and ATRX, and the authors suggested those regions may contribute to ATRX displacement. No enzymatic FGARAT activity has been shown for BNRF1 orthologues (Tsai 2011). Yiu et al. 2022 SMC5/6 degradation is a whole-protein BNRF1 result; this pass did not extract a residue cut inside 601–1034.

homologNote: No catalog homolog. FGARAT homology is shared with ORF75 (Tsai 2011); that is family homology, not a catalog overlay.

### cfrag 1035–1288 — C-terminal high-pLDDT island

function: Pipeline pLDDT island only. No published BNRF1 point mutant in 1035–1288 was read here. Confidence `predicted`. Function copy: unstudied stretch at literature grain; the island is a computational observation, not a named motif.

homologNote: No catalog homolog.

### ctail 1289–1318 — Closing tail

function: UniProt chain ends at 1318. No published point mutant of 1289–1318 was read here. Confidence `predicted` because the cut is the remainder after the pLDDT island, not a paper boundary.

homologNote: No catalog homolog.

## Whole-protein EBV function

BNRF1 is the EBV major tegument protein. Feederle et al. 2006: required for efficient primary B-cell infection after endosomal entry, not for particle production. Tsai et al. 2011 and 2014: binds Daxx, disrupts DAXX–ATRX, and reprograms Daxx–H3.3 loading. Huang et al. 2016: DAXX contact is required for PML-NB localization and latent-gene activation. Yiu et al. 2022: BNRF1 depletes SMC5/6 to support replication-compartment formation. UniProt P03179 FUNCTION cites DAXX–ATRX disruption and SMC5/6 degradation.

## Gaps

- Catalog homolog call is none. ViralZone and several papers call KSHV ORF75 the gamma homolog. This pass records that disagreement and does not add an overlay edge.
- 5KDM is AG876 Q1HVJ0, not B95-8 P03179. Eight substitutions distinguish the chains.
- No experimental structure of full-length BNRF1. RCSB / PDBe / UniProt P03179 list no PDB.
- Pipeline core 1035–1288 is a pLDDT island on a singleton chain that is not overlaid.
- Yiu 2022 SMC5/6 contact residues were not mapped in this pass.
- FGARAT enzymatic inactivity is a Tsai 2011 statement about orthologues; no BNRF1 active-site mutant was read here.
- Current trio JSON is a single predicted segment. This file does not rewrite `public/data/trios/BNRF1.json`.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0.
- Feederle et al. 2006. Epstein-Barr Virus BNRF1 Protein Allows Efficient Transfer from the Endosomal Compartment to the Nucleus of Primary B Lymphocytes. J Virol. DOI 10.1128/jvi.00473-06. PMID 16973549.
- Full et al. 2014. KSHV ORF75 is essential for viral lytic replication. PLoS Pathog 10:e1003863. DOI 10.1371/journal.ppat.1003863. KSHV comparator only.
- Huang et al. 2016. Structural basis underlying viral hijacking of a histone chaperone complex. Nat Commun 7:12707. DOI 10.1038/ncomms12707. PMID 27581705. PDB 5KDM.
- Murata 2023. Tegument proteins of Epstein-Barr virus. Tumour Virus Res 15:200260. DOI 10.1016/j.tvr.2023.200260. Review; used only to locate primary papers.
- Tsai et al. 2011. EBV Tegument Protein BNRF1 Disrupts DAXX-ATRX to Activate Viral Early Gene Transcription. PLoS Pathog 7:e1002376. DOI 10.1371/journal.ppat.1002376.
- Tsai et al. 2014. Viral Reprogramming of the Daxx Histone H3.3 Chaperone during Early Epstein-Barr Virus Infection. J Virol. DOI 10.1128/jvi.01895-14.
- Yiu et al. 2022. Epstein-Barr virus BNRF1 destabilizes SMC5/6 cohesin complexes to evade its restriction of replication compartments. Cell Rep 38:110411. DOI 10.1016/j.celrep.2022.110411. PMID 35263599.

PDB DOI: 10.2210/pdb5KDM/pdb.
