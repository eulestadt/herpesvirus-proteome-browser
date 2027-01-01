# EBV BILF2 literature annotation

Priority chain: EBV B95-8 BILF2 / gp78/55, UniProt P03218, 248 aa (sequence version 1).
Homolog call: **none**. Catalog `homologs` lists only `ebv: BILF2`. `homologSource` is null.
This file is EBV-priority. No KSHV or HSV-1 chain is overlaid.
Overlay PDBs were not edited.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BILF2 (gp78/55) | P03218 | B95-8 | 248 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog trio BILF2 has one member. Pipeline fit is null.
- Mackett et al. 1990 characterized BILF2 as an EBV glycoprotein. DOI 10.1128/jvi.64.6.2545-2552.1990. PMID 2159529.
- Hutt-Fletcher 2015 review: BILF2 is an orphan glycoprotein; nothing published since the original description as gp78/55. Reviews are used only to locate primary papers. DOI 10.2217/fvl.15.80. PMID 26843889.
- Rhesus lymphocryptovirus encodes a BILF2 counterpart. That is a lymphocryptovirus relative, not a catalog homolog edge.

## Domain / core cut

No experimental structure. RCSB UniProt search for P03218 returned no entry. Overlay core: none. `hasCore` stays false.

UniProt P03218 features:

- Signal 1–17; chain 18–248; TM 210–230
- Ig-like domain 19–125 (database domain call)
- Disulfide 40–115 (PRU00114)
- Disordered 167–191; basic compositional bias 175–188
- Predicted N-linked sites 27, 37, 45, 73, 83, 92, 95, 104, 116, 121, 131, 144 (ECO:0000255)

Published experimental observations:

- Mackett et al. 1990: BILF2 ORF B95-8 nucleotides 150525–149782. Vaccinia recombinants produce diffuse glycoproteins around 80 kDa and 55 kDa. N-glycanase of the EBV-produced protein yields a 28 kDa polypeptide. gp78/55 is a late envelope glycoprotein. Most EBV-seropositive sera recognize it. A sequence representing residues 173 to 190 within this reading frame was selected for synthesis, and a rabbit antibody was made to it. Catalog P03218 173–190 is TSHRPHRRPVSKRPTHKP. DOI 10.1128/jvi.64.6.2545-2552.1990.

No published BILF2 deletion virus, point mutant, or structure was found. The Mackett 173–190 peptide is serology, not a functional domain deletion. Hutt-Fletcher 2015 states that no function had been ascribed.

## Ligands

None.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–17 | Signal peptide | uniprot |
| ig | 19–125 | Predicted Ig-like domain | uniprot |
| cys | 40–115 | Predicted disulfide | uniprot |
| stalk | 126–209 | Ectodomain after the Ig-like window | predicted |
| pep173 | 173–190 | Mackett 1990 antibody peptide 173–190 | literature |
| basic | 175–188 | Basic disordered stretch | uniprot |
| tm | 210–230 | Transmembrane helix | uniprot |
| ctail | 231–248 | Cytoplasmic tail | uniprot |

### ig 19–125 and cys 40–115

function: UniProt Ig-like domain and disulfide 40–115. Mackett et al. 1990 established that BILF2 is a heavily N-glycosylated membrane glycoprotein. No published mutant of Cys40, Cys115, or the Ig-like window was found. No published structure was found.

homologNote: none.

### stalk, tm, ctail, basic

function: UniProt topology and MobiDB disorder. Mackett et al. 1990: type-1-like membrane glycoprotein in the virion envelope, inferred from the original characterization. Nested literature peptide pep173 records the Mackett 173–190 antibody peptide as serology, not as a functional domain deletion. UniProt basic 175–188 stays uniprot.

homologNote: none.

## Whole-protein EBV function

BILF2 encodes gp78/55, a late virion glycoprotein with a ~28 kDa backbone after N-glycanase (Mackett et al. 1990). No later primary paper assigning a receptor, fusion, or immune-evasion function was found in this pass.

## Gaps

- Mackett et al. 1990 antibody peptide 173–190 is literature serology. No functional domain deletion was landed.
- No published mutant or structure.
- UniProt Ig-like domain and glycosylation sites are predictions.
- Function remains unassigned in the primary literature read here.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Hutt-Fletcher 2015. Future Virol. DOI 10.2217/fvl.15.80. PMID 26843889.
- Mackett, Conway, Arrand, Haddad & Hutt-Fletcher 1990. J Virol 64:2545–2552. DOI 10.1128/jvi.64.6.2545-2552.1990. PMID 2159529.
