# EBV BGLF5 literature annotation

Priority chain: EBV B95-8 BGLF5 / shutoff alkaline exonuclease, UniProt P03217, 470 aa.
Homologs: KSHV GK18 ORF37 / SOX, UniProt Q2HR95, 486 aa; HSV-1 strain 17 UL12, UniProt P04294, 626 aa.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. KSHV and HSV-1 biology is cited only as homolog notes and is labeled as such.

## Homolog call

Reciprocal alkaline exonuclease orthologs. Shutoff is a gammaherpesvirus job of this enzyme; HSV-1 UL12 is the DNase homolog and is not the HSV shutoff protein.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| EBV | BGLF5 | P03217 | B95-8 | 470 |
| KSHV | ORF37 (SOX) | Q2HR95 | GK18 | 486 |
| HSV-1 | UL12 | P04294 | 17 | 626 |

Sources for the pairing:

- Catalog `homologs` for BGLF5 lists `ebv: BGLF5`, `kshv: ORF37`, `hsv: UL12`. `homologSource`: Shutoff alkaline exonuclease / HSV UL12 alkaline nuclease.
- Horst et al. 2012: BGLF5 homologues are present throughout the herpesvirus family; shutoff is mediated by the alkaline exonucleases of gammaherpesviruses (EBV BGLF5, KSHV SOX). HSV-1 shutoff is vhs, a different protein. DOI 10.1128/jvi.00309-12
- Feederle et al. 2009: ΔBGLF5 phenotypes resemble the HSV-1 UL12-null phenotype, and UL12 partially complemented ΔBGLF5. DOI 10.1128/jvi.00170-09
- UniProt P03217, Q2HR95, and P04294: “Belongs to the herpesviridae alkaline nuclease family.”

Pairwise identity / similarity on `pipeline/work/BGLF5/msa.afa` (ungapped columns; BLOSUM62 > 0):

- EBV–KSHV: 43.0% id / 57.6% sim, n=465
- EBV–HSV-1: 28.1% id / 44.2% sim, n=437
- KSHV–HSV-1: 25.6% id / 42.2% sim, n=453

Do not overlay HSV-1 UL41 / vhs on this trio. vhs is the alphaherpesvirus shutoff RNase, not the UL12 homolog.

## Published domain / core cut

Published experimental cuts on BGLF5:

- Buisson et al. 2009: crystal structures 2W45 (wild type, 3.00 Å) and 2W4B (D203S, 3.50 Å). Catalytic core of the D-(D/E)XK superfamily; a bridge crosses the active-site canyon. DOI 10.1016/j.jmb.2009.06.034
- Liu et al. 2003: motif D203…E225XK227; substitutions of D203, E225, and K227 reduce nuclease activity; D195N also lost nuclease activity. DOI 10.1099/vir.0.18739-0
- Horst et al. 2012: D203S blocks DNase and RNase; P158 sits at the C-terminal side of the bridge; K231M and G305C were also tested. Bridge residues G156–V159. DOI 10.1128/jvi.00309-12
- UniProt P03217 sites 166, 203, 225, 227 required for function; mutagenesis 452 (98% loss of nuclease) and 458 (80% loss).

Modeled Cα in 2W45 chain A: 7–75, 80–147, 155–466. No ligand besides water.

Measured 2W45 chain A: 449 Cα, author 7–466, gaps 76–79 and 148–154. Catalog P03217 match, 0 mismatches. 2W4B chain A: 455 Cα, 7–466, gap 75–79 only. Overlay core stays 7–466. This pass upgrades literature windows inside 155–466 and does not rewrite PDBs.

Recommended overlay core for a later rebuild: BGLF5 7–466, the modeled crystal body, labeled experimental. Do not treat 184–372 as a paper cut.

## Ligands

None on the EBV crystals. 2W45 and 2W4B contain protein and water only. Do not seat DNA or RNA from a homolog complex.

KSHV SOX DNA complex 3POV (Bagnéris et al. 2011) maps to UniProt P88925, HHV-8 type M, not catalog Q2HR95. That DNA pose is KSHV type M, not an EBV ligand. HSV-1 UL12 has no RCSB hit for P04294.

## Sections (EBV BGLF5 numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| nbody | 1–153 | N-terminal body before the bridge | literature |
| bridge | 154–180 | Active-site bridge | literature |
| p158 | 158 | Bridge proline P158 (nested) | literature |
| canyon | 181–194 | Approach to the catalytic aspartate | literature |
| d195 | 195 | D195 nuclease residue | literature |
| cat | 196–227 | Catalytic canyon D203 / E225 / K227 | literature |
| d203 | 203 | Catalytic aspartate D203 (nested) | literature |
| exk | 225–227 | E225XK227 (nested) | literature |
| gap1 | 228–230 | Unnamed stretch 228–230 | literature |
| k231 | 231 | K231 | literature |
| mid | 232–304 | Body between K231 and G305 | literature |
| g305 | 305 | G305 | literature |
| cbody | 306–447 | C-terminal body | literature |
| ctail | 448–470 | C-terminal tail, F452 and V458 | literature |

### nbody 1–153 — N-terminal body before the bridge

function: Buisson et al. 2009 crystal includes this region (modeled from residue 7). No published point mutant in 1–153 was read here. Holds the N-lobe relative to the bridge.

homologNote: MSA pairs EBV 1–153 with KSHV 1–171 and HSV 1–262. UniProt P04294 marks HSV UL12 1–127 disordered and records isoform UL12.5 starting at Met-127. Those are HSV features. Do not copy UL12.5 onto BGLF5.

### bridge 154–180 — Active-site bridge

function: Buisson et al. 2009: a bridge crosses the active-site canyon. Horst et al. 2012: bridge residues, including G156–V159, are conserved among gammaherpesvirus alkaline exonucleases and contribute to shutoff; P158 mutants keep DNase activity for P158A and P158S, while P158G reduced DNA degradation.

homologNote: MSA pairs EBV 154–180 with KSHV 172–198 and HSV 263–294. Horst et al. 2012: the bridge is less conserved in alpha- and betaherpesvirus alkaline exonucleases. HSV-1 UL12 does not mediate host shutoff (Horst 2012; vhs does).

### p158 158 — Bridge proline P158 (nested)

function: Horst et al. 2012: P158 caps the helix that contains motif Ia. P158A and P158S retained DNase; P158G impaired DNase. Shutoff readouts were more sensitive to bridge mutation than DNase in their assays.

homologNote: MSA pairs EBV P158 with KSHV P176 and HSV A272. The proline is not conserved on UL12. Do not transfer the P158 phenotype onto UL12.

### canyon 181–194 — Approach to the catalytic aspartate

function: Buisson et al. 2009 PDB 2W45 chain A models Cα 7–75, 80–147, and 155–466. Residues 181–194 sit inside 155–466 with deposited Cα. No published point mutant in 181–194 in the papers read here. Modeled crystal body. This upgrade does not add a catalytic claim.

homologNote: MSA pairing of this short window was not tabulated separately.

### d195 195 — D195 nuclease residue

function: Liu et al. 2003: D195N lost nuclease activity. UniProt does not list 195 as a “required for function” site; the Liu mutant is the EBV evidence.

homologNote: No published ORF37 or UL12 D195-equivalent mutant was read here.

### cat 196–227 — Catalytic canyon D203 / E225 / K227

function: Liu et al. 2003 and Buisson et al. 2009: catalytic motif D203…E225XK227. UniProt sites 203, 225, 227 required for function. Horst et al. 2012: D203S blocks both DNase and RNase.

homologNote: MSA pairs EBV 195–203 with KSHV 213–221 and HSV 332–340; EBV 225–227 with KSHV 244–246 and HSV 364–366. UniProt Q2HR95 sites 184, 221, 244, 246; P04294 sites 280, 340, 364, 366. Those homolog numbers are database / homolog papers, not BGLF5 mutants.

### d203 203 — Catalytic aspartate D203 (nested)

function: Liu et al. 2003: D203 substitutions reduce nuclease activity. Buisson et al. 2009: D203S crystal 2W4B. Horst et al. 2012: D203S blocks DNase and RNase.

homologNote: MSA pairs EBV D203 with KSHV D221 and HSV D340.

### exk 225–227 — E225XK227 (nested)

function: Liu et al. 2003: E225 and K227 substitutions reduce nuclease activity; E225D altered the divalent-cation preference from Mg2+ toward Mn2+. Sequence on P03217: E225, K227.

homologNote: MSA pairs EBV E225/K227 with KSHV E244/K246 and HSV E364/K366.

### gap1 228–230 — Unnamed stretch 228–230

function: Buisson et al. 2009 PDB 2W45 chain A models Cα through 155–466. Residues 228–230 sit inside that span with deposited Cα. No published point mutant in this window was recorded in the papers read here. Modeled crystal body.

homologNote: MSA-paired homolog span only. Do not copy 2W45 onto ORF37 or UL12.

### k231 231 — K231

function: Horst et al. 2012 included K231M among the mutants tested after the Buisson structure. Figure 2 of that paper marks K231.

homologNote: MSA pairs EBV K231 with KSHV K250 and HSV K370. The K231M phenotype details beyond inclusion in the Horst mutant set were not re-extracted residue-by-residue in this pass.

### mid 232–304 — Body between K231 and G305

function: Buisson et al. 2009 PDB 2W45 chain A models Cα through 155–466. Residues 232–304 sit inside that span with deposited Cα. No published point mutant in 232–304 in the papers read here. Modeled crystal body. Nested K231 and G305 stay literature.

homologNote: Scaffold only.

### g305 305 — G305

function: Horst et al. 2012 included G305C, a mutant previously described by Zuo and Rowe and retested for DNase and shutoff.

homologNote: MSA pairs EBV G305 with KSHV L324 and HSV A447. Glycine is not conserved. Do not transfer G305C onto the homologs.

### cbody 306–447 — C-terminal body

function: Buisson et al. 2009 PDB 2W45 chain A models Cα through 466. Residues 306–447 sit inside 155–466 with deposited Cα. No published point mutant in 306–447 was read here. Modeled crystal body. Nested G305 stays literature.

homologNote: Scaffold only.

### ctail 448–470 — C-terminal tail, F452 and V458

function: UniProt P03217 mutagenesis: residue 452, 98% loss of nuclease activity; residue 458, 80% loss. Sequence F452 and V458. Modeled Cα in 2W45 ends at 466, so 467–470 stay outside the map.

homologNote: MSA pairs EBV 448–470 with KSHV 464–486 and HSV 604–626. UniProt Q2HR95 mutagenesis 443–444 affects AIM2 inflammasome inhibition without disrupting nuclease activity. That is a KSHV ORF37 result, not a BGLF5 result.

## Whole-protein EBV function

BGLF5 is the EBV alkaline exonuclease / DNase and the EBV host-shutoff factor. Rowe et al. 2007: host shutoff during productive EBV infection is mediated by BGLF5. DOI 10.1073/pnas.0611128104. Buisson et al. 2009: endonuclease and exonuclease on ssDNA and dsDNA, plus Mn2+-dependent RNase activity abolished by D203S. Feederle et al. 2009: ΔBGLF5 virus yield fell 17- to 21-fold; nucleocapsid maturation, nuclear egress, and genome processing were impaired; UL12 partially complemented. Horst et al. 2012: BGLF5 degrades cellular and viral mRNA; shutoff and DNase share the catalytic site but can be separated by bridge mutations. Zeng et al. 1997: BALF2 complexes with the EBV DNase.

## Gaps

- No DNA or RNA ligand on 2W45 / 2W4B.
- KSHV SOX crystals 3FHD / 3POV are HHV-8 type M (P88925), not GK18 Q2HR95. RCSB search for Q2HR95 returned no hit.
- No HSV-1 UL12 crystal for P04294.
- Pipeline core 7–466 is the Buisson et al. 2009 modeled crystal body. HSV overlay n = 257, RMSD 1.38 Å.
- UniProt FUNCTION on P03217 is family copy that also mentions shutoff; HSV UL12 UniProt function text does not assign gamma shutoff. Horst 2012 is the paper that restricts shutoff to gammaherpesvirus alkaline exonucleases.
- K231M and G305C quantitative shutoff numbers were not re-extracted beyond Horst 2012 inclusion of those alleles.
- canyon 181–194, gap1 228–230, mid 232–304, and cbody 306–447 are literature as modeled 2W45 crystal body. Nested literature sites stay literature. Residues 467–470 stay outside the 2W45 Cα map. Do not copy 2W45 onto KSHV ORF37 or HSV-1 UL12. Do not invent KSHV or HSV priority tables from EBV crystal numbers.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0.
- Bagnéris et al. 2011. Crystal structure of a KSHV–SOX–DNA complex. Nucleic Acids Res 39:5744–5756. DOI 10.1093/nar/gkr111. PMID 21421561. PDB 3POV. KSHV type M, not GK18.
- Buisson et al. 2009. A Bridge Crosses the Active-Site Canyon of the Epstein–Barr Virus Nuclease with DNase and RNase Activities. J Mol Biol 391:717. DOI 10.1016/j.jmb.2009.06.034. PMID 19538972. PDB 2W45 / 2W4B.
- Feederle et al. 2009. The Epstein-Barr Virus Alkaline Exonuclease BGLF5 Serves Pleiotropic Functions in Virus Replication. J Virol 83:4952–4962. DOI 10.1128/jvi.00170-09.
- Horst et al. 2012. The “Bridge” in the Epstein-Barr Virus Alkaline Exonuclease Protein BGLF5 Contributes to Shutoff Activity during Productive Infection. J Virol. DOI 10.1128/jvi.00309-12.
- Liu, Hu, Hsu & Chen 2003. Site-directed mutagenesis in a conserved motif of Epstein–Barr virus DNase. J Gen Virol 84:677. DOI 10.1099/vir.0.18739-0.
- Rowe et al. 2007. Host shutoff during productive Epstein–Barr virus infection is mediated by BGLF5 and may contribute to immune evasion. Proc Natl Acad Sci USA 104:3366–3371. DOI 10.1073/pnas.0611128104.
- Zeng et al. 1997. Virology 239:285–295. DOI 10.1006/viro.1997.8891.

PDB DOIs: 10.2210/pdb2W45/pdb; 10.2210/pdb2W4B/pdb.

Homolog-only papers used in homologNote lines are cited in ORF37.md and UL12.md.
