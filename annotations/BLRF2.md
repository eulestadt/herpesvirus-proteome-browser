# EBV BLRF2 — tegument protein VCA-p23

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. Catalog homologs: none. BLRF2 is not HSV-1 VP16.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BLRF2 |
| UniProt | P03197, 162 aa, reviewed, sequence version 1 |
| Protein | Tegument protein BLRF2; VCA-p23 |
| Sequence source | UniProt P03197; B95-8 proteome UP000153037 |

UniProt FUNCTION currently describes cGAS inhibition by DNA phase separation and names ORF52 in that paragraph. That text is homology-transferred from KSHV ORF52 papers. This pass did not find an EBV BLRF2 paper that measured cGAS inhibition. The UniProt FUNCTION is therefore not used as EBV evidence.

## Homolog call

**none** in `public/data/catalog.json`. Catalog `homologs` lists only `ebv: BLRF2`.

Literature comparison, not a catalog edge:

- ViralZone tegument table, gamma row: BLRF2 (EBV) · ORF52 (KSHV), function “Viral maturation and release”. https://viralzone.expasy.org/5636
- Duarte et al. 2013: BLRF2 can complement an MHV68 ORF52-null egress defect; they treat ORF52 as the BLRF2 homolog in MHV68. That is a paper comparison.
- Catalog lists KSHV ORF52 as its own unique gene. This pass does not invent a homolog edge and does not overlay ORF52.

HSV-1 VP16 is UL48, catalog-unique, and is not a BLRF2 homolog.

Current trio JSON: one EBV chain; pipeline pLDDT island 59–122; note “No shared globular core — models are not overlaid.” This pass does not rewrite JSON or PDBs.

## Published domain / core cut

No BLRF2 crystal. RCSB search for P03197 returned no hit.

Duarte et al. 2013: central dimerization domain 66–122, by comparison with MHV68 ORF52 structure cited in that paper. C-terminal RS motif; S148A+S150A (ARA) loses phospho-SR antibody signal. SRPK2 binds C-terminal fragment 42–162, not N-terminal 1–130. ARA mutant still binds SRPK2. ARA mutant fails to complement MHV68 ORF52-null virion release.

Hara et al. 2022: BLRF2 knockout lowers infectious titer without blocking DNA replication; BLRF2 self-associates; BLRF2 sits in the tegument interaction network.

UniProt: coiled coil 12–43; disordered 118–162. Those UniProt bounds are not the Duarte 66–122 dimerization cut.

**Recommended overlay core:** none. Catalog `hasCore` is false. Pipeline island 59–122 overlaps the Duarte dimerization window but is a pLDDT island, not a BLRF2 crystal.

## Sections (EBV BLRF2 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–65 | N-terminus before the dimerization window | literature |
| dimer | 66–122 | Central dimerization window | literature |
| cterm | 123–147 | C-terminus before the RS motif | literature |
| rs | 148–150 | RS motif, Ser148 and Ser150 | literature |
| ctail | 151–162 | Closing tail | uniprot |

## Function and homologNote drafts

Function: Duarte et al. 2013 RS/SRPK2 and MHV68 complementation. Hara et al. 2022 knockout and self-association. Duarte et al. 2013 also reported BLRF2 interaction with BNRF1.

HomologNote: No catalog homolog. KSHV ORF52 cGAS papers (Wu et al. 2015; Bhowmik et al. 2021/2022) are KSHV biology. Xu et al. 2021 included gamma tegument proteins in a cGAS phase-separation study; this pass did not extract an EBV BLRF2 residue map from that paper. Do not write ORF52 R117–R120 or 7TDQ contacts onto BLRF2. Do not call BLRF2 VP16.

## Ligands

None. No PDB.

## Honest gaps

- UniProt FUNCTION copies ORF52 cGAS language onto BLRF2. No EBV BLRF2 cGAS paper was found in this pass.
- Duarte dimerization bounds 66–122 are taken from an MHV68 ORF52 comparison inside an EBV paper.
- No BLRF2 crystal.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. DOI 10.1038/310207a0. PubMed 6087149.
2. Johannsen et al. 2004. DOI 10.1073/pnas.0407320101. PubMed 15534216.
3. Duarte et al. 2013. An RS Motif within the Epstein-Barr Virus BLRF2 Tegument Protein Is Phosphorylated by SRPK2 and Is Important for Viral Replication. PLoS One 8:e53512. DOI 10.1371/journal.pone.0053512. PubMed 23326445.
4. Hara et al. 2022. Comprehensive Analyses of Intraviral Epstein-Barr Virus Protein-Protein Interactions Hint Central Role of BLRF2 in the Tegument Network. J Virol 96:e00518-22. DOI 10.1128/jvi.00518-22. PubMed 35862711.
5. Wu et al. 2015. DOI 10.1016/j.chom.2015.07.015. PubMed 26320998. KSHV ORF52 comparison only.
6. Bhowmik et al. 2021. DOI 10.1093/nar/gkab689. PubMed 34387695. KSHV ORF52 comparison only.
