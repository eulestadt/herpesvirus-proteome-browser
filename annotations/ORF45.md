# KSHV ORF45 literature annotation

Priority chain: KSHV GK18 ORF45, UniProt F5HDE4, 407 aa.
Homolog call: **none**.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF45 | F5HDE4 | GK18 | 407 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Why the call is none:

- Catalog `homologs` for ORF45 lists only `kshv: ORF45`. `homologSource` is null.

Current trio JSON `ORF45.json`: `fit` is null. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false.

Published experimental cuts on F5HDE4:

- UniProt: disordered 1–183, 196–318, 332–407; NES 284–294; NLS 297–300; phosphoserine 41 and 162. Mutagenesis S41 and S162 impair IRF7 inhibition; F66 loses sustained ERK-RSK activation; R223/R226 lose p53 cytoplasmic sequestration.
- Zhu et al. 2002: ORF45 binds IRF7 and blocks virus-induced IRF7 phosphorylation. DOI 10.1073/pnas.082420599
- Zhu et al. 2003: ORF45 is a tegument protein. DOI 10.1128/jvi.77.7.4221-4230.2003
- Li et al. 2009: NES 284–294 VLSQRIGLMDV; NLS 297–300 KRKR; V284A/L285A and I289A/L291A cause nuclear accumulation. DOI 10.1128/jvi.02209-08. Those sequences match F5HDE4.
- Liang et al. 2012: ORF45 inhibits IRF7 phosphorylation by acting as an alternative substrate for IKKε / TBK1. DOI 10.1128/jvi.05224-11
- Li et al. 2019: ORF45-derived peptide inhibits sustained RSK activation; F66 is required. DOI 10.1128/jvi.02154-18
- Alexa et al. 2022: ORF45 docking motifs on ERK2 and RSK2 (PDB 7OPM peptide 27–40; PDB 7OPO residues 16–76). DOI 10.1038/s41467-022-28109-x. UniProt maps 7OPM chain C to F5HDE4 27–40 and 7OPO to 16–76.

Recommended overlay core for a later rebuild: none.

## Ligands

Experimental peptide complexes only. ANP and the ERK inhibitor in 7OPM/7OPO are host-kinase ligands, not ORF45 ligands.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 7OPM | X-ray 2.45 Å | ORF45 peptide 27–40 on ERK2 | Alexa 2022. UniProt F5HDE4. |
| 7OPO | X-ray 2.75 Å | ORF45 16–76 on RSK2 | Alexa 2022. UniProt F5HDE4. |

## Sections (KSHV ORF45 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–15 | N-terminus before the RSK crystal peptide | predicted |
| rsk | 16–76 | ERK/RSK docking region | literature |
| s41 | 41 | TBK1/IKKε substrate Ser41 (nested) | literature |
| f66 | 66 | RSK-activation residue Phe66 (nested) | literature |
| mid | 77–161 | Acidic / disordered mid-chain | uniprot |
| s162 | 162 | TBK1/IKKε substrate Ser162 | literature |
| pre | 163–283 | Disordered stretch before NES | predicted |
| nes | 284–294 | Nuclear export signal | literature |
| nls | 297–300 | Nuclear localization signal KRKR | literature |
| ctail | 301–407 | C-terminus after NLS | predicted |

### nterm 1–15 — N-terminus before the RSK crystal peptide

function: 7OPO ORF45 construct starts at 16. No published point mutant of 1–15 was read here.

homologNote: No homolog window. Confidence `predicted`.

### rsk 16–76 — ERK/RSK docking region

function: Alexa et al. 2022 crystals 7OPM and 7OPO. Li et al. 2019: sustained RSK activation. UniProt disordered annotation covers 1–183, so this docking island sits inside a predicted disordered stretch.

homologNote: No homolog window.

### s41 41 — TBK1/IKKε substrate Ser41 (nested)

function: UniProt phosphoserine 41; mutagenesis impairs IRF7 inhibition. Liang et al. 2012 alternative-substrate mechanism.

homologNote: No homolog window.

### f66 66 — RSK-activation residue Phe66 (nested)

function: UniProt mutagenesis 66: loss of sustained ERK-RSK activation and decreased lytic replication. Li et al. 2019.

homologNote: No homolog window.

### mid 77–161 — Acidic / disordered mid-chain

function: UniProt acidic bias 91–115; basic bias 128–139. No published point mutant of a named residue in 77–161 was read here.

homologNote: No homolog window. Confidence `uniprot`.

### s162 162 — TBK1/IKKε substrate Ser162

function: UniProt phosphoserine 162; mutagenesis impairs IRF7 inhibition.

homologNote: No homolog window.

### pre 163–283 — Disordered stretch before NES

function: UniProt mutagenesis R223/R226: loss of p53 cytoplasmic sequestration. Alzhanova et al. 2021: ORF45 inhibits p53 signaling. DOI 10.1128/jvi.01459-21

homologNote: No homolog window.

### nes 284–294 — Nuclear export signal

function: Li et al. 2009: 284VLSQRIGLMDV294; V284A/L285A and I289A/L291A accumulate in the nucleus. Sequence matches F5HDE4.

homologNote: No homolog window.

### nls 297–300 — Nuclear localization signal KRKR

function: Li et al. 2009: 297KRKR300 is a transferable NLS; alanine substitution restricts ORF45 to the cytoplasm. Sequence matches F5HDE4.

homologNote: No homolog window.

### ctail 301–407 — C-terminus after NLS

function: UniProt disordered 332–407. No published point mutant of 301–407 was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

ORF45 is a tegument protein that blocks IRF7 activation (Zhu et al. 2002; Liang et al. 2012), scaffolds ERK-RSK signaling (Li et al. 2019; Alexa et al. 2022), and shuttles by NES/NLS (Li et al. 2009).

## Gaps

- Homolog call is none.
- Current trio JSON sections are UniProt seeds with empty function text.
- 7OPM/7OPO are peptide/domain complexes, not full-length ORF45.

## Citations

- Alexa et al. 2022. A non-catalytic herpesviral protein reconfigures ERK-RSK signaling by targeting kinase docking systems in the host. Nat Commun 13:472. DOI 10.1038/s41467-022-28109-x. PMID 35078976. PDB 7OPM, 7OPO.
- Alzhanova et al. 2021. The ORF45 protein of Kaposi sarcoma-associated herpesvirus is an inhibitor of p53 signaling during viral reactivation. J Virol 95:e01459-21. DOI 10.1128/jvi.01459-21. PMID 34523970.
- Li et al. 2009. Identification of the nuclear export and adjacent nuclear localization signals for ORF45 of Kaposi's sarcoma-associated herpesvirus. J Virol 83:2531–2539. DOI 10.1128/jvi.02209-08. PMID 19116250.
- Li et al. 2019. Development of an ORF45-derived peptide to inhibit the sustained RSK activation and lytic replication of Kaposi's sarcoma-associated herpesvirus. J Virol 93:e02154-18. DOI 10.1128/jvi.02154-18. PMID 30842327.
- Liang et al. 2012. ORF45 of Kaposi's sarcoma-associated herpesvirus inhibits phosphorylation of interferon regulatory factor 7 by IKKε and TBK1 as an alternative substrate. J Virol 86:10162–10172. DOI 10.1128/jvi.05224-11. PMID 22787218.
- Zhu et al. 2002. A Kaposi's sarcoma-associated herpesviral protein inhibits virus-mediated induction of type I interferon by blocking IRF-7 phosphorylation and nuclear accumulation. Proc Natl Acad Sci USA 99:5573–5578. DOI 10.1073/pnas.082420599. PMID 11943871.
- Zhu et al. 2003. The ORF45 protein of Kaposi's sarcoma-associated herpesvirus is associated with purified virions. J Virol 77:4221–4230. DOI 10.1128/jvi.77.7.4221-4230.2003. PMID 12634379.

PDB DOIs: 10.2210/pdb7OPM/pdb; 10.2210/pdb7OPO/pdb.
