# KSHV ORF38 — cytoplasmic envelopment protein 3

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. KSHV biology is not copied onto EBV BBLF1 or HSV-1 UL11 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF38 |
| UniProt | F5HHY1, 61 aa, reviewed, sequence version 1 |
| Protein | Cytoplasmic envelopment protein 3 |
| Sequence source | UniProt F5HHY1; GK18 proteome UP000000942 |

UniProt FUNCTION is family-level cytoplasmic-envelopment text. UniProt PTM says myristoylation and palmitoylation “probably” on nearby N-terminal cysteines. That palmitoylation sentence is not an ORF38 mutagenesis result.

## Homolog call

Catalog homologs: EBV BBLF1 (P0CK51, 75 aa) and HSV-1 UL11 (P04289, 96 aa). ViralZone pairs UL11 · BBLF1 · ORF38. https://viralzone.expasy.org/5636

MSA on `pipeline/work/BBLF1/msa.afa`:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| ORF38 vs BBLF1 | 23.0% | 49.2% | 61 |
| ORF38 vs UL11 | 24.5% | 41.5% | 53 |

Catalog `hasCore` is false. Overlay core: none.

## Published domain / core cut

No experimental structure. RCSB search for F5HHY1 returned no hit.

Wu et al. 2016: ORF38 is a late ~10 kDa tegument protein, ~1,659 copies per virion, envelope-associated rather than capsid-associated, and required with ORF33 for optimal progeny yield (~10-fold drop in ORF38-null, ORF33-null, and double-null viruses). No ORF38 residue map of the ORF33 contact was extracted in this pass.

UniProt F5HHY1: lipidation Gly2 N-myristoyl glycine. Sequence starts MGFLLSIC. Cys8 is present; this pass found no ORF38 paper that mutated Cys8.

**Recommended overlay core:** none.

## Sections (KSHV ORF38 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nmyr | 1–8 | N-terminus, Gly2 myristoyl annotation | uniprot |
| body | 9–61 | Remainder of the 61-aa chain | predicted |
| gtg1 | 1 | Start codon ATG to GTG, literature null | literature |

Wu et al. 2016 changed the ORF38 start codon ATG to GTG. Catalog residue 1 is M; residue 2 is G. Landed as a literature start-codon null.

## Function and homologNote drafts

### nmyr (1–8)

Function: UniProt records Gly2 N-myristoyl glycine. Wu et al. 2016 localized ORF38 to vesicle membranes, Golgi, or early endosomes, without mapping a lipidated residue. Wu et al. 2016 changed the start codon ATG to GTG. No ORF38 G2A or cysteine mutant was found.

HomologNote: Chiu et al. 2012 mapped EBV BBLF1 myristoylation and Cys8 palmitoylation. Loomis et al. 2001 mapped HSV-1 UL11 lipids. Those are homolog papers, not ORF38 mutants.

### body (9–61)

Function: Wu et al. 2016: ORF38 interacts with ORF33; ORF38-null virions lack certain tegument proteins including ORF45; reduced virion-containing vesicles. No published ORF38 point mutant was found.

HomologNote: Hung et al. 2020 mapped EBV BBLF1 DYEE to BGLF2. That is EBV numbering. Do not paste it onto ORF38.

## Ligands

None. No PDB.

## Honest gaps

- Thin residue-level literature. No ORF38 crystal, no published ORF38 point mutant, no mapped acidic cluster.
- UniProt palmitoylation text is family-level (“probably”).
- Catalog overlay is not fitted.

## Citations (DOI or PubMed verified)

1. Glenn et al. 1999. J Virol 73:6953–6963. DOI 10.1128/JVI.73.8.6953-6963.1999. PubMed 10400794. UniProt sequence citation.
2. Zhu et al. 2005. Virion proteins of KSHV. J Virol 79:800–811. DOI 10.1128/JVI.79.2.800-811.2005. PubMed 15613308.
3. Wu et al. 2016. ORF33 and ORF38 of KSHV interact and are required for optimal production of infectious progeny viruses. J Virol 90:1741–1756. DOI 10.1128/JVI.02738-15. PubMed 26637455.
4. Chiu et al. 2012. DOI 10.1128/JVI.01126-12. Homolog comparison only.
5. Loomis et al. 2001. DOI 10.1128/JVI.75.24.12209-12219.2001. Homolog comparison only.
