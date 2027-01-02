# KSHV ORF59 — DNA polymerase processivity factor (PF-8)

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Function sentences below are drafts tied to those sources. KSHV biology is not copied onto EBV BMRF1 or HSV-1 UL42 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF59 |
| UniProt | F5HID2 (PAP_HHV8P), 396 aa, reviewed, sequence version 1 |
| Protein | DNA polymerase processivity factor; also PF-8 |
| Sequence source | UniProt F5HID2; GK18 proteome UP000000942 |

UniProt F5HID2 FUNCTION is “by similarity” and cites no KSHV paper. Protein existence is inferred from homology. PDB structures 3HSL and 3I2M are cross-referenced on TrEMBL Q77ZG5, not on F5HID2. Q77ZG5 and F5HID2 have the same 396-aa sequence (CRC64 826E60A83989D4F1). Catalog accession F5HID2 is the reviewed GK18 entry.

KSHV papers used for function: Lin, Dai & Ricciardi 1998; Chan & Chandran 2000; Chen, Lin & Ricciardi 2004; Chen, Ciustea & Ricciardi 2005; Baltz et al. 2009.

## Homolog call

Core-gene orthologs of the DNA polymerase processivity subunit.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF59 (PF-8) | F5HID2 | GK18 | 396 |
| EBV | BMRF1 | P03191 | B95-8 | 404 |
| HSV-1 | UL42 | P10226 | 17 | 488 |

Sources for the pairing:

- ICTV Orthoherpesviridae report, Table 2: UL42 (HSV-1), UL44 (HCMV), ORF59 (KSHV), protein name “DNA polymerase processivity subunit.” https://ictv.global/report/chapter/orthoherpesviridae/orthoherpesviridae
- Zmasek et al. 2019 DAIO: BMRF1 and ORF59 share Herpes_DNAp_acc (subunit_G); UL42 is subunit_A. DOI 10.1016/j.virol.2019.01.005.
- Chan & Chandran 2000: PF-8 is homologous to HSV-1 UL42 and EBV BMRF1.
- Lin, Dai & Ricciardi 1998: PF-8 binds Pol-8 specifically; HSV-1 UL30 did not bind GST–PF-8 in their assay.

MAFFT L-INS-i already on disk (`pipeline/work/BMRF1/msa.afa`), ungapped columns:

| Pair | Identity | Similarity (BLOSUM62 > 0) | n |
| --- | --- | --- | --- |
| ORF59 vs BMRF1 | 31.4% | 52.4% | 376 |
| ORF59 vs UL42 | 26.7% | 41.6% | 329 |

RCSB 3HSL/3I2M map UniProt Q77ZG5, chains X = 2–304. Catalog numbering is F5HID2; the sequences match.

## Published domain / core cut

Baltz et al. 2009 (PDB 3HSL native, 3I2M Se-Met) is the crystal domain cut.

- Construct: PF-8ΔC305–396 (residues 1–304). Deletion of 302–396 was already known not to be required for DNA binding, Pol-8 binding, or processivity in vitro (Chen 2004; Chan 2000, cited by Baltz).
- Ordered in the native structure: residues 4–112 and 123–300. N-terminus, C-terminus, and loop 113–122 disordered.
- Interdomain connector loop: 146–163.
- D2E2 loop: 218–235.
- Gap loop: six residues, two positively charged residues (Baltz text comparing PF-8 with the UL44 gap loop). Exact gap-loop residue numbers were not extracted from the figure in this pass.
- Baltz Fig. 2 labels secondary-structure elements. Residue bounds of those elements were not extracted from the figure in this pass.

Chan & Chandran 2000 truncation map:

- C-terminal 95 residues (302–396) dispensable for processivity, dsDNA binding, and Pol-8 binding
- Residues 10–27 and 279–301 critical for processivity
- Residues 10–27 essential for Pol-8 binding
- Residues 1–62 and 279–301 involved in dsDNA binding

Chen, Lin & Ricciardi 2004 abstract: residues 277–304 and the N-terminal 21 amino acids required for dimerization. Full text was not re-read.

Chen, Ciustea & Ricciardi 2005: NLS 369-KRPHKRRSD-377; KRR 373–375 required; residues 366–396 sufficient for nuclear localization of PF-8. Chen 2005 cites Chen 2004 that PF-8 N-terminal residues 1–21 and C-proximal residues 277–304 bind Pol-8. PF271–396 transported Pol-8 into the nucleus; PF366–396 did not.

UniProt F5HID2: disordered 306–396 (MobiDB-lite).

**Recommended overlay core for a KSHV-priority rebuild:** ORF59 **4–300** (Baltz ordered core). Leave out disordered 1–3, loop 113–122 if the fit is poor, and tail 301–396. Current pipeline fit is EBV-priority on BMRF1 1–299.

## Sections (KSHV ORF59 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–9 | Extreme N-terminus, disordered in 3HSL after residue 3 | literature |
| n21 | 1–21 | N-terminal dimerization and Pol-8 binding stretch | literature |
| pol-n | 10–27 | Pol-8 binding and processivity stretch | literature |
| dna-n | 1–62 | N-terminal dsDNA-binding stretch | literature |
| ntd | 4–112 | Ordered N-terminal domain | literature |
| loop | 113–122 | Disordered loop in 3HSL | literature |
| mid | 123–145 | Ordered stretch after the loop, before the connector | literature |
| connector | 146–163 | Interdomain connector loop | literature |
| ctd | 164–217 | Start of the C-terminal domain | literature |
| d2e2 | 218–235 | D2E2 loop | literature |
| body | 236–276 | C-terminal domain body | literature |
| cprox | 277–304 | C-proximal dimerization and Pol-8 stretch | literature |
| dna-c | 279–301 | C-terminal dsDNA-binding and processivity stretch | literature |
| ctail | 305–365 | C-terminal tail dispensable for in vitro DNA, Pol-8, and processivity | literature |
| nls-block | 366–396 | C-terminal block sufficient for nuclear localization | literature |
| nls | 369–377 | NLS KRPHKRRSD | literature |
| krr | 373–375 | KRR, required for nuclear localization | literature |

## Function and homologNote drafts

### nterm (1–9), n21 (1–21), pol-n (10–27), dna-n (1–62)

Function: Chan & Chandran 2000: ΔN1–9 was less efficient than full-length PF-8 in the processivity assay; residues 10–27 were essential for Pol-8 binding and processivity; residues 1–62 were involved in dsDNA binding. Chen et al. 2004 abstract: N-terminal 21 residues required for dimerization. Chen et al. 2005: PF-8Δ1–21 still localized to the nucleus; N-terminal residues participate in Pol-8 cotransport. Baltz et al. 2009: residues 1–3 disordered in 3HSL. These deletion windows overlap and are not the same experiment.

HomologNote: Kiehl & Dorsky 1995 mapped EBV BMRF1 DNA-binding deletions; that is EBV numbering. Digard, Chow et al. 1993 found that HSV-1 UL42 N-terminal mutations altered DNA binding. Those papers stay on the homolog pages.

### ntd (4–112) and loop (113–122)

Function: Baltz et al. 2009: ordered N-terminal portion 4–112; loop 113–122 disordered in the native structure. Chan residues 10–27 sit inside this ordered domain. No published point mutant of a named PF-8 residue in 4–112 was read.

HomologNote: Murayama et al. 2009 N-terminal subdomain of BMRF1 is 1–148. That is an EBV crystal cut.

### mid (123–145), connector (146–163), ctd (164–217), d2e2 (218–235), body (236–276)

Function: Baltz et al. 2009: connector loop 146–163; D2E2 loop 218–235. Baltz predicted that connector-loop residues I150, L151, and F153, plus V57, I276, L296, L298, and V300, could contact Pol-8 in a rigid-body model. That model is a prediction, not a crystal of the complex. Baltz also wrote that no study of PF-8 basic-face DNA binding had been reported at the time of the crystal paper; DNA contacts in the docking model (R20, R21, R181, K186, R257) are model predictions.

HomologNote: Zuccola et al. 2000: HSV-1 UL42 connector loop 160–175 binds the UL30 peptide. That is an HSV crystal, not a PF-8 result. Murayama et al. 2009 BMRF1 insertion 213–228 is an EBV crystal feature.

### cprox (277–304) and dna-c (279–301)

Function: Chen et al. 2004 abstract: residues 277–304 required for dimerization. Chan & Chandran 2000: residues 279–301 critical for processivity and dsDNA binding; ΔC279–396 lost processivity. Chen et al. 2005: cites Chen 2004 that residues 277–304 bind Pol-8; PF271–396 cotransported Pol-8. Baltz et al. 2009: C-terminus of the ordered model ends at 300. Baltz noted that deletions of 277–396 or 1–21 likely disrupt the fold, because those deletions would disrupt βA1, αA1, and βI2.

HomologNote: Murayama et al. 2009 placed the BMRF1 dimer interface at Cys95 / βI1. That is EBV. Do not paste PF-8 277–304 onto BMRF1 277–304.

### ctail (305–365), nls-block (366–396), nls (369–377), krr (373–375)

Function: Chan & Chandran 2000: residues 302–396 dispensable for processivity, dsDNA binding, and Pol-8 binding in vitro. Chen et al. 2004 abstract: removing only 26 residues from the C terminus did not block dimerization or Pol-8 binding, but only short DNA chains (<100 nt) were synthesized; full-length PF-8 was required for thousands of nucleotides. Chen et al. 2005: residues 366–396 suffice for PF-8 nuclear localization; NLS 369-KRPHKRRSD-377; K373, R374, and R375 required; the nine-residue peptide targeted GFP to the nucleus. GK18 sequence at 369–377 is KRPHKRRSD.

HomologNote: Zhang et al. 1999 mapped EBV BMRF1 residues 378–404 as required for nuclear localization and transactivation; the EBV NLS peptide was not named in the abstract read here. Alvisi et al. 2008 mapped an HSV-1 UL42 bipartite NLS ending at residue 413. Neither is a KSHV result. Chen et al. 2005 stated that PF-8 cotransports Pol-8; they also wrote that it remains to be shown whether BMRF1 cotransports BALF5.

## Ligands (experimental PDB only)

Verified on RCSB. 3HSL has no small-molecule ligand (four waters). 3I2M has selenomethionine and three Leu-to-Met mutations used for phasing. Do not seat those as PF-8 ligands.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 3HSL | X-ray 2.80 Å | none | Native PF-8 1–304. UniProt Q77ZG5. Baltz et al. 2009. PDB DOI 10.2210/pdb3HSL/pdb. |
| 3I2M | X-ray 2.81 Å | none | Se-Met PF-8 L60M/L167M/L258M, residues 2–304. Same paper. |

RCSB search by F5HID2 returned no hits. Search by Q77ZG5 / PF-8 / ORF59 returned 3HSL and 3I2M only. No DNA-bound or Pol-8-bound PF-8 structure was found. Baltz et al. 2009 Pol-8 peptides inhibited DNA synthesis in vitro; those peptides are not crystal ligands.

## Honest gaps

- UniProt F5HID2 function and subunit comments are by similarity. KSHV function text must come from the papers above.
- Chen, Lin & Ricciardi 2004 full text was not re-read; 277–304 and 1–21 are from the abstract plus Chen 2005.
- Baltz gap-loop residue numbers and Fig. 2 secondary-structure bounds were not extracted from the figures.
- Baltz DNA-contact and Pol-8-contact residue lists are docking-model predictions.
- Chan & Chandran 2000 could not test Pol-8 binding of ΔC279–396 because the MAb 11D1 epitope was lost.
- No PF-8 phosphorylation-site map was found. Chan 2000 showed phosphorylation without naming residues.
- Current pipeline overlay is EBV-priority; this file does not rewrite PDBs.
- Pfam PF04929 is on UniProt; residue ranges were not retrieved.

## Citations (DOI or PubMed verified)

1. Lin, Dai & Ricciardi 1998. Cloning and functional analysis of Kaposi’s sarcoma-associated herpesvirus DNA polymerase and its processivity factor. J Virol 72:6228–6232. DOI 10.1128/jvi.72.7.6228-6232.1998. PubMed 9621095.
2. Chan, Bloomer & Chandran 1998. Identification and characterization of human herpesvirus-8 lytic cycle-associated ORF 59 protein and the encoding cDNA by monoclonal antibody. Virology 240:118–126. DOI 10.1006/viro.1997.8911. PubMed 9448696. UniProt Q77ZG5 citation.
3. Chan & Chandran 2000. Characterization of human herpesvirus 8 ORF59 protein (PF-8) and mapping of the processivity and viral DNA polymerase-interacting domains. J Virol 74:10920–10929. DOI 10.1128/jvi.74.23.10920-10929.2000. PubMed 11069986.
4. Chen, Lin & Ricciardi 2004. Human Kaposi’s sarcoma herpesvirus processivity factor-8 functions as a dimer in DNA synthesis. J Biol Chem 279:28375–28386. DOI 10.1074/jbc.M400032200. PubMed 15075322. Abstract read; full text not retrieved.
5. Chen, Ciustea & Ricciardi 2005. Processivity factor of KSHV contains a nuclear localization signal and binding domains for transporting viral DNA polymerase into the nucleus. Virology 340:183–191. DOI 10.1016/j.virol.2005.06.017. PubMed 16043206.
6. Baltz et al. 2009. The crystal structure of PF-8, the DNA polymerase accessory subunit from Kaposi’s sarcoma-associated herpesvirus. J Virol 83:12215–12228. DOI 10.1128/JVI.01158-09. PubMed 19759157. PDB 3HSL, 3I2M.
7. Murayama et al. 2009. Crystal structure of Epstein-Barr virus DNA polymerase processivity factor BMRF1. J Biol Chem 284:35896–35905. DOI 10.1074/jbc.M109.051581. Homolog comparison only on this page.
8. Zmasek et al. 2019. DAIO classification of human Herpesviridae proteins. Virology 529:29–42. DOI 10.1016/j.virol.2019.01.005.
9. Gatherer et al. 2021. ICTV Virus Taxonomy Profile: Herpesviridae 2021. J Gen Virol 102:001673. DOI 10.1099/jgv.0.001673. Processivity row read from the ICTV Orthoherpesviridae chapter.
10. Glenn et al. 1999. Identification of a spliced gene from Kaposi’s sarcoma-associated herpesvirus encoding a protein with similarities to latent membrane proteins 1 and 2A of Epstein-Barr virus. J Virol 73:6953–6963. DOI 10.1128/jvi.73.8.6953-6963.1999. PubMed 10400794. UniProt F5HID2 sequence citation.

PDB DOIs: 10.2210/pdb3HSL/pdb; 10.2210/pdb3I2M/pdb.
