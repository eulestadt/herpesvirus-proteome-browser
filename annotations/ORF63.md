# KSHV ORF63 — inner tegument protein

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. KSHV biology is not copied onto EBV BOLF1 or HSV-1 UL37 except where a cited paper itself makes the comparison, and then it is labeled as such.

This file is KSHV-priority. Overlay PDBs were not edited.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF63 |
| UniProt | F5HEU7, 928 aa, reviewed, sequence version 1 |
| Protein | Inner tegument protein |
| Sequence source | UniProt F5HEU7; GK18 proteome UP000000942 |

UniProt FUNCTION is family-level secondary-envelopment text. UniProt: region 482–928 interaction with large tegument protein. RefSeq YP_001129420.1 matches F5HEU7, 928 aa.

## Homolog call

Catalog homologs: EBV BOLF1 and HSV-1 UL37. ViralZone pairs UL37 · BOLF1 · ORF63.

MSA on `pipeline/work/BOLF1/msa.afa`:

| Pair | Identity | Similarity | n |
| --- | --- | --- | --- |
| ORF63 vs BOLF1 | 27.1% | 42.7% | 892 |
| ORF63 vs UL37 | 16.0% | 30.5% | 817 |

Current EBV-priority fit superimposes KSHV with n = 236, RMSD 2.00 Å on EBV homolog-map envelope 18–544. HSV fit n = 44, RMSD 2.07 Å.

## Published domain / core cut

No ORF63 crystal. RCSB search for F5HEU7 returned no hit.

Gregory et al. 2011: ORF63 is a viral homolog of NLRP1; binds NLRP1, NLRP3, and NOD2; blocks NLRP1-dependent caspase-1 activation and IL-1β/IL-18 processing; ORF63 knockdown raises IL-1β and lowers progeny. A Science erratum exists (2011 Sep 23). Main text: Orf63-N contains most of the NBD-similar region and lacks the LRR-aligned region; Orf63ΔN contains the entire LRR and only part of the NBD. Either fragment bound NLRP1 and inhibited NLRP1 inflammasome activity. Supporting methods and fig. S5A: Orf63-N is amino acids 1–200 and Orf63ΔN is amino acids 201–928. Bioinformatics used KSHV Orf63 YP_001129420.1, which is identical to catalog F5HEU7. Those windows therefore map onto catalog numbering.

Rozen et al. 2008: yeast two-hybrid and co-IP of KSHV virion proteins from BC-1 cosmids (GenBank U75698). ORF63 bait and prey were full-length cDNA (2,784 bp). ORF64N was ORF64 aa 1–849. ORF63 interacted with ORF45, ORF64N, ORF64M, and ORF64. The paper does not name an ORF63 residue window. UniProt 482–928 stays UniProt.

**Recommended overlay core:** none published on ORF63. Do not transfer HSV-1 UL37N domain bounds.

## Sections (KSHV ORF63 numbering)

| id | range | title | confidence |
| --- | --- | --- | --- |
| nbd | 1–200 | Orf63-N, NLRP1-binding fragment | literature |
| dn | 201–928 | Orf63ΔN, NLRP1-binding fragment | literature |
| ltp | 482–928 | UniProt LTP-interaction region | uniprot |

This table is written to `segmentsByPriority.kshv` on `BOLF1.json`. The EBV primary table is unchanged.

## Function and homologNote drafts

Function: Gregory et al. 2011 inflammasome inhibition and the 1–200 / 201–928 fragments. Zhu et al. 2005 virion proteome context is not an ORF63 functional map. Rozen et al. 2008 ORF63–ORF64 interaction is whole-protein on ORF63.

HomologNote: HSV-1 UL37 deamidase and crystal domains are HSV-1. EBV BOLF1 infectivity/nuclear-transport phenotype is EBV (Masud et al. 2019 Virology). Do not paste UL37 Cys819 onto ORF63. Gregory et al. 2011 is KSHV-specific and is not written onto BOLF1 or UL37.

## Ligands

None. No PDB.

## Honest gaps

- No ORF63 crystal or published ORF63 domain deletion series for the tegument job.
- UniProt 482–928 LTP contact was not re-derived from a KSHV truncation table in this pass.
- Gregory et al. 2011 did not name individual NLR contact residues inside 1–200 or 201–928.

## Citations (DOI or PubMed verified)

1. Glenn et al. 1999. DOI 10.1128/JVI.73.8.6953-6963.1999. PubMed 10400794.
2. Zhu et al. 2005. DOI 10.1128/JVI.79.2.800-811.2005. PubMed 15613308.
3. Gregory et al. 2011. Discovery of a viral NLR homolog that inhibits the inflammasome. Science 331:330–334. DOI 10.1126/science.1199478. PubMed 21252346.
4. Rozen et al. 2008. DOI 10.1128/JVI.02745-07. PubMed 18321973. ORF63–ORF64 interaction; ORF63 used full-length.
5. Masud et al. 2019 Virology. DOI 10.1016/j.virol.2019.02.015. Homolog comparison only.
6. Koenigsberg & Heldwein 2017. DOI 10.1128/JVI.01244-17. Homolog structure only.
