# EBV BDLF3 literature annotation

Priority chain: EBV B95-8 BDLF3 / gp150, UniProt P03224, 234 aa (sequence version 1).
Homolog call: **none**. Catalog `homologs` lists only `ebv: BDLF3`. `homologSource` is null.
This file is EBV-priority. No KSHV or HSV-1 chain is overlaid.
Overlay PDBs were not edited.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BDLF3 (gp150) | P03224 | B95-8 | 234 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Borza & Hutt-Fletcher 1998: gp150 does not have a homolog in the alpha- and betaherpesviruses. DOI 10.1128/jvi.72.9.7577-7582.1998. PMID 9696856.
- Gram et al. 2016: BDLF3 is unique to EBV and the closely related rhesus lymphocryptovirus. DOI 10.1371/journal.ppat.1005550. PMID 27077376.
- Catalog trio BDLF3 has one member. Pipeline fit is null: no shared globular core.

Do not overlay KSHV or HSV-1 gC or any other attachment glycoprotein on BDLF3.

## Domain / core cut

No experimental structure. RCSB UniProt search for P03224 returned no entry. Overlay core: none. `hasCore` stays false.

UniProt P03224 features:

- Signal 1–28; chain 29–234; TM 187–207
- Disordered / low complexity 29–62 and 116–138 (MobiDB-lite)
- Predicted N-linked glycosylation at 36, 56, 77, 96, 101, 110, 127, 144, 159 (ECO:0000255, sequence prediction)

Published experimental cuts:

- Kurilla et al. 1995: BDLF3 encodes gp150. DOI 10.1006/viro.1995.1235.
- Nolan & Morgan 1995: BDLF3 product is a 100–150 kDa glycoprotein. DOI 10.1099/0022-1317-76-6-1381. PMID 7782767.
- Borza & Hutt-Fletcher 1998: BDLF3-null virus has no defect in assembly, egress, binding, or B-cell infectivity; epithelial infection is enhanced. gp150 is sensitive to a sialomucin glycoprotease. DOI 10.1128/jvi.72.9.7577-7582.1998.
- Chesnokova, Valencia & Hutt-Fletcher 2016: gp150 binds heparan sulfate on epithelial cells; that attachment is not productive of infection. DOI 10.1016/j.virol.2016.04.002. PMID 27061054.
- Quinn et al. 2016: BDLF3 induces ubiquitination and downregulation of MHC-I and MHC-II. DOI 10.1128/jvi.02183-15.
- Gram et al. 2016: gp150 shields HLA-I, HLA-II, and CD1d by abundant ectodomain glycosylation. Deletion of 26 C-terminal residues (HA-gp150ΔC) did not impair HLA-I or CD1d shielding. The cytoplasmic tail is dispensable for that immune-evasion assay. DOI 10.1371/journal.ppat.1005550.

No published BDLF3 point mutant of an individual glycosylation site was found. Predicted UniProt glycosylation sites are not experimental occupancy calls.

## Ligands

None. Heparan sulfate binding is a functional observation (Chesnokova et al. 2016), not a crystal ligand.

## Sections (EBV numbering)

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–28 | Signal peptide | uniprot |
| ecto_n | 29–62 | N-terminal ectodomain, disordered / low complexity | uniprot |
| ecto | 63–186 | Ectodomain body | predicted |
| tm | 187–207 | Transmembrane helix | uniprot |
| ctail | 208–234 | Cytoplasmic tail | uniprot |
| tail26 | 209–234 | Last 26 residues deleted in gp150ΔC | literature |

### tail26 209–234

function: Gram et al. 2016 deleted 26 amino acids from the C-terminus and retained HLA-I and CD1d shielding. UniProt chain ends at 234, so the last 26 residues are 209–234. The paper did not publish a residue-level map of the remaining ectodomain.

homologNote: none.

### ecto and glycosylation

function: Kurilla 1995 and Nolan 1995 established gp150 as a heavily glycosylated BDLF3 product. Gram et al. 2016: immune shielding depends on ectodomain sialoglycans and does not require degradation of the antigen-presenting molecules. Chesnokova et al. 2016: heparan sulfate binding. UniProt lists nine predicted N-sites. No published mutant of those asparagines was found. No published mutant or structure was found for residues 63–186 beyond the whole-protein knockout and glycosylation studies.

homologNote: none.

### signal, tm, ctail

function: UniProt topology. Gram ΔC shows the tail is dispensable for the shielding assay. No published TM mutant was found.

homologNote: none.

## Whole-protein EBV function

gp150 is a late EBV glycoprotein unique to lymphocryptoviruses. Borza 1998: nonessential for B-cell infection in vitro. Chesnokova 2016: nonproductive heparan sulfate attachment on epithelial cells. Gram 2016 and Quinn 2016: immune evasion at the infected-cell surface, with different mechanistic emphases (glycan shield versus MHC ubiquitination / downregulation). Both papers are recorded.

## Gaps

- No experimental structure.
- No published point mutant of a glycosylation site.
- UniProt glycosylation sites are predicted.
- Literature is sufficient for tail and whole-protein cuts, thin for ectodomain section cuts.

## Citations

- Borza & Hutt-Fletcher 1998. J Virol 72:7577–7582. DOI 10.1128/jvi.72.9.7577-7582.1998. PMID 9696856.
- Chesnokova, Valencia & Hutt-Fletcher 2016. Virology 494:23–28. DOI 10.1016/j.virol.2016.04.002. PMID 27061054.
- Gram et al. 2016. PLoS Pathog 12:e1005550. DOI 10.1371/journal.ppat.1005550. PMID 27077376.
- Kurilla, Heineman, Davenport, Kieff & Hutt-Fletcher 1995. Virology. DOI 10.1006/viro.1995.1235.
- Nolan & Morgan 1995. J Gen Virol 76:1381–1392. DOI 10.1099/0022-1317-76-6-1381. PMID 7782767.
- Quinn et al. 2016. J Virol. DOI 10.1128/jvi.02183-15.
