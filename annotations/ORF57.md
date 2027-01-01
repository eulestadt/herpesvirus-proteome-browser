# KSHV ORF57 — post-transcriptional regulator MTA

Literature pass for the herpesvirus proteome browser. Evidence is limited to papers, UniProt, and RCSB. KSHV sentences stay on KSHV papers. EBV BMLF1 and HSV-1 UL54 results are cited only as labeled homolog notes.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV (HHV-8), strain GK18 |
| Gene | ORF57 |
| UniProt | Q2HR75 (MTA_HHV8P), 455 aa, reviewed |
| Protein | Post-transcriptional regulator MTA |
| Sequence source | UniProt Q2HR75; proteome UP000000942 |

UniProt FUNCTION: essential for viral lytic gene expression; stabilizes PAN RNA with host PABPC1; viral splicing factor. UniProt: ORF50 and ORF57 are among the earliest lytic genes. Caspase-7 cleavage inactivates ORF57 (Majerciak et al. 2010).

## Homolog call

Catalog homologs: EBV BMLF1 and HSV-1 UL54.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF57 | Q2HR75 | GK18 | 455 |
| EBV | BMLF1 | Q04360 | B95-8 | 479 |
| HSV-1 | UL54 | P10238 | 17 | 512 |

MAFFT of this trio:

| Pair | Identity | Similarity (BLOSUM62 > 0) | n |
| --- | --- | --- | --- |
| ORF57 vs BMLF1 | 26.8% | 42.8% | 418 |
| ORF57 vs UL54 | 18.5% | 31.1% | 399 |

Current overlay lives under `BMLF1.json`. Live `fit.core` is `[207, 478]`. HSV n=92, RMSD 2.12 Å. This pass does not rewrite trio JSON or PDBs.

## Published domain / core cut

Yuan et al. 2018: crystal structures of ORF57. Monomer PDB 5ZB1, 3.06 Å, chain A = 168–455. Dimer PDB 5ZB3, 3.51 Å, chains A/B = 168–455. RCSB maps both to UniProt Q2HR75. Homodimerization is required for transactivation; W292 is required for dimerization (UniProt mutagenesis; Yuan 2018). Zinc is present in both crystals.

Other published KSHV cuts:

- Malik et al. 2004: ORF57 interacts with REF/ALYREF and with TAP/NXF1 in an RNA-containing export complex. DOI 10.1074/jbc.m313008200
- Majerciak et al. 2010: caspase-7 cleavage at D33; D33A abolishes cleavage. DOI 10.1074/jbc.m109.068221
- UniProt NLS motifs 101–107, 121–130, 143–152; zinc finger 333–432 by similarity to HSV-1 P10238; disordered 17–163.

**Recommended overlay core:** ORF57 **168–455**, the crystallized folded domain. The N-terminal 1–167 fragment is the disordered regulatory half and should ride outside the fit.

## Ligands

Zinc in 5ZB1 and 5ZB3. No nucleotide or RNA ligand is modeled in those crystals. Do not seat a docked RNA pose.

## Sections (KSHV ORF57 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–32 | N-terminus before the caspase-7 site | literature |
| casp | 33–34 | Caspase-7 cleavage site | literature |
| nls1 | 101–107 | NLS motif 1 | literature |
| nls2 | 121–130 | NLS motif 2 | literature |
| nls3 | 143–152 | NLS motif 3 | literature |
| nflex | 35–167 | N-terminal disordered half after cleavage | uniprot |
| fold | 168–332 | Crystallized body before the zinc finger | literature |
| w292 | 292 | Dimerization residue W292 (nested) | literature |
| zf | 333–432 | CHC2 zinc-finger window | literature |
| ctail | 433–455 | C-terminal tail after the zinc finger | literature |

### casp 33–34 — Caspase-7 cleavage site

function: Majerciak et al. 2010: host caspase-7 cleaves ORF57; UniProt site 33–34; D33A abolishes cleavage; mutations at 25–29 or 30 do not. Sequence at 33–34 is DA. Cleavage inactivates ORF57 and limits lytic gene expression.

homologNote: No EBV BMLF1 caspase-7 cleavage paper was read here. HSV-1 ICP27 caspase cleavage was not used as an ORF57 measurement.

### nls1 / nls2 / nls3

function: Majerciak, Yamanegi, Nie & Zheng 2006 named three ORF57 NLSs: NLS1 101–107 RYGKKIK, NLS2 121–130 KRPRRRPRDR, and NLS3 143–152 RAAPKRATRR. Single or dual NLS point mutants stayed mostly nuclear; mutation of all three localized ORF57-GFP to the cytoplasm. Each NLS redirected cytoplasmic HPV6 E6 into the nucleus. Catalog Q2HR75 carries those three sequences. This is the JBC NLS paper, DOI 10.1074/jbc.M603095200, not the 2006 J Virol ORF56–ORF59 gene-structure paper.

homologNote: EBV BMLF1 NLS motifs are BMLF1 127–130 and 143–145 (Hiriart et al. 2003). HSV-1 ICP27 strong NLS is UL54 110–137 (Mears, Lam & Rice 1995). Those are homolog numbers.

### fold 168–332 and w292

function: Yuan et al. 2018: crystals begin at residue 168; homodimerization is required for transactivation; W292A abolishes dimerization (UniProt mutagenesis citing PMID 30096191). PDB 5ZB1 is the monomer; 5ZB3 is the dimer.

homologNote: HSV-1 ICP27 C-terminal dimer crystals cover UL54 241–512 (Tunnicliffe 2015; Patel 2015). EBV BMLF1 has no crystal.

### zf 333–432 — CHC2 zinc-finger window

function: UniProt zinc finger 333–432, similarity to P10238. Yuan 2018 crystals contain zinc. Binding-site residues 333, 423, 427, and 432 are UniProt similarity calls. No ORF57 zinc-site mutant paper was read here.

homologNote: HSV-1 ICP27 zinc ligands were assigned from the 2015 crystals. Do not write that ORF57 Cys333 was seen coordinating zinc unless the Yuan 2018 maps are cited for that contact; this pass confirmed zinc as a crystal ligand and did not re-read the contact table.

### Whole-protein KSHV function

ORF57 / MTA is required for lytic KSHV gene expression. It binds ALYREF and TAP/NXF1 (Malik 2004), stabilizes PAN RNA with PABPC1 (Massimelli et al. 2013), promotes splicing of KSHV transcripts (Majerciak et al. 2008), cooperates with K-bZIP on viral chromatin (Hunter et al. 2013), protects viral transcripts from nuclear decay (Ruiz et al. 2019), and inhibits stress granules and P-bodies (Sharma et al. 2017, 2019).

## Gaps

- NLS bounds are the Majerciak, Yamanegi, Nie & Zheng 2006 cuts.
- Zinc-contact residues are UniProt similarity plus crystal zinc, not a remapped contact table.
- Pipeline overlay is EBV-priority BMLF1 207–478; HSV n=92, RMSD 2.12 Å.
- Hunter 2013 is cited for K-bZIP cooperation; K-bZIP itself is annotated on K8.md, not collapsed into ORF57.

## Citations

- Hunter, Sei, Richardson & Conrad 2013. Chromatin immunoprecipitation and microarray analysis suggest functional cooperation between KSHV ORF57 and K-bZIP. J Virol 87:4005–4016. DOI 10.1128/jvi.03459-12
- Majerciak, Yamanegi, Allemand, Kruhlak & Zheng 2008. KSHV ORF57 functions as a viral splicing factor and promotes expression of intron-containing viral lytic genes in spliceosome-mediated RNA splicing. J Virol 82:2792–2801. DOI 10.1128/jvi.01856-07
- Majerciak & Zheng 2009. KSHV ORF57 in viral RNA processing. Front Biosci 14:1516–1528. DOI 10.2741/3322. Review used to find primary papers.
- Majerciak et al. 2010. Caspase-7 cleavage of Kaposi sarcoma-associated herpesvirus ORF57 confers a cellular function against viral lytic gene expression. J Biol Chem 285:11297–11307. DOI 10.1074/jbc.m109.068221
- Malik, Blackbourn & Clements 2004. The evolutionarily conserved KSHV ORF57 protein interacts with REF protein and acts as an RNA export factor. J Biol Chem 279:33001–33011. DOI 10.1074/jbc.m313008200
- Massimelli, Majerciak, Kruhlak & Zheng 2013. Interplay between polyadenylate-binding protein 1 and KSHV ORF57 in accumulation of polyadenylated nuclear RNA, a viral long noncoding RNA. J Virol 87:243–256. DOI 10.1128/jvi.01693-12
- Ruiz, Hunter & Conrad 2019. KSHV ORF57 protein protects viral transcripts from specific nuclear RNA decay pathways. PLoS Pathog 15:e1007596. DOI 10.1371/journal.ppat.1007596
- Sharma, Majerciak, Kruhlak & Zheng 2017. KSHV inhibits stress granule formation by viral ORF57 blocking PKR activation. PLoS Pathog 13:e1006677. DOI 10.1371/journal.ppat.1006677
- Sharma et al. 2019. KSHV RNA-binding protein ORF57 inhibits P-body formation to promote viral multiplication by interaction with Ago2 and GW182. Nucleic Acids Res 47:9368–9385. DOI 10.1093/nar/gkz683
- Majerciak, Yamanegi, Nie & Zheng 2006. Structural and functional analyses of Kaposi sarcoma-associated herpesvirus ORF57 nuclear localization signals in living cells. J Biol Chem 281:28365–28378. DOI 10.1074/jbc.M603095200. PMID 16829516.
- Yuan et al. 2018. The crystal structure of KSHV ORF57 reveals dimeric active sites important for protein stability and function. PLoS Pathog 14:e1007232. DOI 10.1371/journal.ppat.1007232. PDB 5ZB1, 5ZB3.
- Hiriart et al. 2003. DOI 10.1074/jbc.m208656200. EBV comparator only.
- Tunnicliffe et al. 2015. DOI 10.1038/srep11234. HSV comparator only.
- Patel et al. 2015. DOI 10.1128/jvi.00441-15. HSV comparator only.

PDB DOIs: 10.2210/pdb5ZB1/pdb; 10.2210/pdb5ZB3/pdb.
