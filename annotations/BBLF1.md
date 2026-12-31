# EBV BBLF1 — cytoplasmic envelopment protein 3

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. EBV biology is not copied onto KSHV ORF38 or HSV-1 UL11 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is EBV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BBLF1 |
| UniProt | P0CK51 (CEP3_EBVB9), 75 aa, reviewed, sequence version 1 |
| Protein | Cytoplasmic envelopment protein 3 |
| Sequence source | UniProt P0CK51; B95-8 proteome UP000153037 |

UniProt FUNCTION: cytoplasmic envelopment of tegumented capsids; also listed as participating in viral entry at the fusion step. The entry-step sentence is family-level UniProt text. This pass did not find an EBV BBLF1 paper that measured a fusion phenotype.

## Homolog call

Catalog homologs: KSHV ORF38 (F5HHY1, 61 aa) and HSV-1 UL11 (P04289, 96 aa). Catalog `homologSource`: UniProt recommended name identity, cytoplasmic envelopment protein 3. ViralZone tegument table pairs UL11 · BBLF1 · ORF38, conservation “All”. https://viralzone.expasy.org/5636

MAFFT L-INS-i already on disk (`pipeline/work/BBLF1/msa.afa`), ungapped columns; similarity = BLOSUM62 > 0:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| BBLF1 vs ORF38 | 23.0% | 49.2% | 61 |
| BBLF1 vs UL11 | 28.8% | 50.8% | 59 |
| ORF38 vs UL11 | 24.5% | 41.5% | 53 |

Chiu et al. 2012 wrote that BBLF1 shares 13–15% amino-acid identity with HSV-1 UL11 and HCMV UL99. That paper identity is lower than this MSA identity; both numbers are recorded.

Catalog `hasCore` is false. Current `pipeline/work/BBLF1/fit.json` has `core: null` and note “No shared globular core — models are not overlaid.” This pass does not rewrite that fit or any PDB.

## Published domain / core cut

No experimental structure of BBLF1 was found. RCSB UniProt search for P0CK51 returned no hit. Overlay core: none.

Published experimental cuts on BBLF1, from Chiu et al. 2012 and Hung et al. 2020:

- N-terminal MGALWS resembles the myristoylation signal MGxxxS. G2A protein was unstable unless MG132 was present. Myristoylation requires a free N-terminus.
- Palmitoylation at Cys8. C8S lost [3H]palmitate labeling. C48S remained labeled. Cys48 is not the palmitoylation site in that assay.
- Acidic cluster NDE, amino acids 28–31 in Chiu et al. 2012. Hung et al. 2020 name the same stretch NDYEE 31 / DYEE 31. B95-8 sequence 28–31 is DYEE; 27–31 is NDYEE. Both paper phrases are recorded.
- Acidic cluster SDE, amino acids 58–65 in Chiu et al. 2012. Hung et al. 2020 name DEDSENDE 65. B95-8 sequence 58–65 is DEDSENDE.
- UniProt P0CK51: lipidation Gly2 N-myristoyl; region 28–31 interaction with BGLF2; disordered 53–75; acidic compositional bias 53–65.

**Recommended overlay core:** none. The protein is 75 aa and has no published globular domain.

## Sections (EBV BBLF1 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| myr | 1–7 | Myristoylation signal MGALWS | literature |
| c8 | 8 | Palmitoyl Cys8 | literature |
| mid | 9–27 | Stretch between Cys8 and the NDE cluster | predicted |
| nde | 28–31 | Acidic cluster DYEE / NDE | literature |
| linker | 32–57 | Stretch between the two acidic clusters | predicted |
| sde | 58–65 | Acidic cluster DEDSENDE / SDE | literature |
| ctail | 66–75 | C-terminal tail | uniprot |

## Function and homologNote drafts

### myr (1–7) and c8 (8)

Function: Chiu et al. 2012: BBLF1-GFP, not GFP-BBLF1, incorporated [3H]myristate. G2A destabilized the protein. C8S lost palmitate labeling; C48S did not. TGN localization required myristoylation. UniProt records Gly2 N-myristoyl glycine.

HomologNote: Loomis et al. 2001 mapped HSV-1 UL11 myristoylation and palmitoylation on N-terminal cysteines 11–13. That is HSV-1 numbering. Wu et al. 2016 found KSHV ORF38 myristoylated in a UL11-family comparison; this pass did not re-read an ORF38 Cys8 mutant. Do not paste BBLF1 Cys8 onto UL11 or ORF38.

### nde (28–31) and sde (58–65)

Function: Chiu et al. 2012: mutating NDE or SDE alone did not block CD4-BBLF1 TGN retrieval; mutating both did. Both clusters were required for PACS-1 interaction in the GST pulldown. Hung et al. 2020: NDE, not SDE, is required for BGLF2 co-precipitation and for BGLF2 recruitment to the TGN. UniProt records region 28–31 as the BGLF2 interaction.

HomologNote: Loomis et al. 2003 and Yeh et al. 2008 mapped HSV-1 UL11 acidic-cluster binding to UL16. Hung et al. 2020 cite that HSV result as a comparison, not as an EBV residue map. KSHV ORF38–ORF33 binding is Wu et al. 2016. Do not paste BBLF1 28–31 onto UL11 DIESEEE 37–43.

### mid, linker, ctail

Function: No published point mutant in 9–27, 32–57, or 66–75 was read in this pass, except C48S, which did not remove palmitoylation. UniProt marks 53–75 disordered.

HomologNote: No catalog-homolog residue map was transferred onto these windows.

## Ligands

No experimental ligand. No PDB.

## Honest gaps

- UniProt FUNCTION includes an entry/fusion sentence. No EBV BBLF1 fusion paper was found in this pass.
- Chiu et al. 2012 NDE bounds are 28–31; Hung et al. 2020 write NDYEE 31. Both are recorded.
- Knockdown, not a clean null virus, was the Chiu 2012 replication assay.
- No KSHV or HSV-1 paper read here mutated the MSA-paired residues of BBLF1 28–31.

## Citations (DOI or PubMed verified)

1. Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PubMed 6087149.
2. Johannsen et al. 2004. Proteins of purified Epstein-Barr virus. Proc Natl Acad Sci U S A 101:16286–16291. DOI 10.1073/pnas.0407320101. PubMed 15534216.
3. Chiu et al. 2012. Characterization and intracellular trafficking of Epstein-Barr virus BBLF1. J Virol 86:9647–9655. DOI 10.1128/JVI.01126-12. PubMed 22740416.
4. Hung et al. 2020. Interaction Between BGLF2 and BBLF1 Is Required for the Efficient Production of Infectious Epstein–Barr Virus Particles. Front Microbiol 10:3021. DOI 10.3389/fmicb.2019.03021. PubMed 32038519.
5. Loomis et al. 2001. J Virol 75:12209–12219. DOI 10.1128/JVI.75.24.12209-12219.2001. PubMed 11711612. Homolog comparison only.
6. Loomis et al. 2003. J Virol 77:11417–11424. DOI 10.1128/jvi.77.21.11417-11424.2003. PubMed 14557627. Homolog comparison only.
7. Yeh et al. 2008. Analysis of the interaction between the UL11 and UL16 tegument proteins of herpes simplex virus. J Virol 82:10693–10700. DOI 10.1128/JVI.01230-08. PubMed 18715918. Homolog comparison only.
8. Wu et al. 2016. ORF33 and ORF38 of KSHV. J Virol 90:1741–1756. DOI 10.1128/JVI.02738-15. PubMed 26637455. Homolog comparison only.
