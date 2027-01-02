# EBV BMRF2 literature annotation

Priority chain: EBV B95-8 BMRF2, UniProt P03192, 357 aa, reviewed.
Homolog call: **none** in the catalog.
Annotation confidence for this pass: `literature` where a paper names the cut; UniProt transmembrane bounds are labeled `uniprot`.

This file is EBV-priority. The trio sequence matches UniProt P03192. Residues 199–201 are RGD. Residues 349–352 are YLLV.

## Identity

| Field | Value |
| --- | --- |
| Virus | EBV (HHV-4), strain B95-8 |
| Gene | BMRF2 |
| UniProt | P03192 (BMRF2_EBVB9), 357 aa, reviewed |
| Protein | Protein BMRF2 |
| Sequence source | UniProt P03192; proteome UP000153037 |

UniProt FUNCTION: facilitates attachment to oral epithelial cells by binding host beta1 integrins; participates in actin rearrangement by binding BDLF2. SUBUNIT: BDLF2 and host beta1 integrins. SUBCELLULAR LOCATION: virion membrane and host cell membrane. DOMAIN: the RGD motif is the presumed main integrin site. PTM: extensively O-glycosylated. SIMILARITY: herpesviridae BMRF2 family. That family comment is not a catalog homolog edge.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BMRF2 | P03192 | B95-8 | 357 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` lists only `ebv: BMRF2`. `homologSource` is null. Gill et al. 2008 treat MHV-68 ORF58 as the positional counterpart of BMRF2. That is an analog note, not a catalog edge.

Current trio JSON `BMRF2.json`: `fit` is null; one EBV chain. Nested Xiao / Gore immunogen and immunization windows are literature rows on that JSON. Overlay PDBs were not rewritten.

## Published domain / core cut

No shared globular core. Overlay core: none.

Published observations:

- Pfitzner et al. 1987: cDNA from the BamHI M fragment; overlapping mRNAs. DOI 10.1128/JVI.61.9.2943-2946.1987. PMID 2441081.
- Modrow, Höflacher & Wolf 1992: peptide antiserum detected a membrane-associated 53/55-kDa complex in induced B95-8, P3HR1, and Raji cells. DOI 10.1007/BF01309601. PMID 1333758.
- Tugizov, Berline & Palefsky 2003: cell-free EBV enters polarized epithelial cells through basolateral membranes in part through beta1 or alpha5beta1 integrins and BMRF-2. DOI 10.1038/nm830. PMID 12592401.
- Xiao et al. 2007: BMRF-2 is O-glycosylated, forms oligomers, associates with the virion envelope, and has a cytoplasmic C-terminal tail. The RGD motif is exposed on the cell surface. The protein binds beta1, alpha5, alpha3, and alphav integrins. DOI 10.1016/j.virol.2006.09.047. PMID 17081581.
- Xiao et al. 2008: a BMRF2-null recombinant reduced attachment to oral epithelial cells by about 50% and did not reduce attachment to B lymphocytes. RGD-peptide adhesion assays showed that RGD is critical for integrin binding. DOI 10.1016/j.virol.2007.09.012. PMID 17945327.
- Xiao, Berline et al. 2009: mutation of the cytoplasmic YLLV basolateral sorting signal blocked TGN accumulation and basolateral transport. DOI 10.1016/j.virol.2009.03.030. PMID 19394065.
- Xiao, Sunshine et al. 2009: EBV-positive sera react strongly with extracellular domain 170–213, which contains RGD. DOI 10.1016/j.virol.2009.07.025. PMID 19698968.
- Gore et al. 2009 raised a BMRF2 antibody to residues 173–217, which include RGD. DOI 10.1016/j.virol.2008.10.010. PMID 18995876.
- UniProt: eleven transmembrane helices; motif 199–201 integrin-binding site. Catalog sequence 199–201 is RGD. Catalog sequence 349–352 is YLLV, matching the Xiao, Berline et al. 2009 sorting motif.

AlphaFold pLDDT on the local model: mean 84.6. Islands ≥ 70 cover much of the chain, including 43–93, 101–152, 202–241, and 265–354. pLDDT is not used to name a motif.

Recommended overlay core: none.

## Ligands

No experimental structure. RCSB UniProt search for P03192 returned no entry. Integrin binding is a published interaction, not a seated ligand.

## Sections (EBV BMRF2 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| ecto | 170–213 | Extracellular window used as antigen, including RGD | literature |
| rgd | 199–201 | RGD integrin motif | literature |
| yllv | 349–352 | YLLV basolateral sorting signal | literature |
| xiao2 | 2–73 | Xiao, Sunshine 2009 N-terminus immunization 2–73 | literature |
| xiao171 | 171–218 | Xiao 2008 / Xiao, Sunshine 2009 immunogen 171–218 | literature |
| gore173 | 173–217 | Gore 2009 immunogen 173–217 | literature |
| xiao178 | 178–218 | Xiao, Sunshine 2009 immunogen 178–218 | literature |
| xiao315 | 315–354 | Xiao, Sunshine 2009 C-terminus immunization 315–354 | literature |
| tm | 12–356 | UniProt multi-span transmembrane topology | uniprot |

The UniProt topology lists transmembrane helices at 12–32, 47–67, 71–91, 99–121, 134–154, 159–179, 218–238, 241–261, 268–288, 299–319, and 336–356. Those bounds stay `uniprot` until a paper remeasures them.

### ecto 170–213 — Extracellular window used as antigen, including RGD

function: Xiao, Sunshine et al. 2009 map strong serum reactivity to extracellular domain 170–213. Gore et al. 2009 used residues 173–217 as an immunogen. Catalog 170–213 contains RGD at 199–201.

homologNote: No catalog homolog.

### rgd 199–201 — RGD integrin motif

function: UniProt motif 199–201. Xiao et al. 2008: RGD is critical for integrin binding. Xiao et al. 2007: the RGD motif is exposed on the cell surface. Catalog sequence is RGD.

homologNote: No homolog window.

### yllv 349–352 — YLLV basolateral sorting signal

function: Xiao, Berline et al. 2009: mutation of YLLV blocked TGN accumulation and basolateral transport. Catalog sequence 349–352 is YLLV.

homologNote: No homolog window.


### Nested Xiao / Gore windows

These windows are immunogen or immunization prints, not crystal topology.

| id | EBV | catalog sequence |
| --- | --- | --- |
| xiao2 | 2–73 | FSCKQHLSLGACVFCLGLLASTPFIWCFVFANLLSLEIFSPWQTHVYRLGFPTACLMAVLWTLVPAKHAVRA |
| xiao171 | 171–218 | LGSGSLAGARRNQIYTSGLERRRSIFCARGDHSVASLKETLHKCPWDL |
| gore173 | 173–217 | SGSLAGARRNQIYTSGLERRRSIFCARGDHSVASLKETLHKCPWD |
| xiao178 | 178–218 | GARRNQIYTSGLERRRSIFCARGDHSVASLKETLHKCPWDL |
| xiao315 | 315–354 | LSAAMRYKLKKFVNGPLVHLRVVYMCCFVFTFCEYLLVTF |

### tm 12–356 — UniProt multi-span transmembrane topology

function: UniProt annotates a multi-span virion and plasma-membrane topology. Xiao et al. 2007 place the C-terminal tail in the cytoplasm. The helix bounds themselves remain UniProt.

homologNote: No homolog window.

## Gaps

- Transmembrane bounds are UniProt, not a crystal topology.
- Nested Xiao / Gore windows are immunogen or immunization prints, not crystal topology.
- No experimental structure.

## Citations

- Pfitzner et al. 1987. J Virol 61:2943–2946. DOI 10.1128/JVI.61.9.2943-2946.1987. PMID 2441081.
- Modrow et al. 1992. Arch Virol 127:379–386. DOI 10.1007/BF01309601. PMID 1333758.
- Tugizov et al. 2003. Nat Med 9:307–314. DOI 10.1038/nm830. PMID 12592401.
- Xiao et al. 2007. Virology 359:382–396. DOI 10.1016/j.virol.2006.09.047. PMID 17081581.
- Xiao et al. 2008. Virology 370:430–442. DOI 10.1016/j.virol.2007.09.012. PMID 17945327.
- Gill et al. 2008. PLoS One 3:e1808. DOI 10.1371/journal.pone.0001808. PMID 18350146.
- Gore & Hutt-Fletcher 2009. Virology 383:162–167. DOI 10.1016/j.virol.2008.10.010. PMID 18995876.
- Xiao, Berline et al. 2009. Virology 388:335–343. DOI 10.1016/j.virol.2009.03.030. PMID 19394065.
- Xiao, Sunshine et al. 2009. Virology 393:151–159. DOI 10.1016/j.virol.2009.07.025. PMID 19698968.
