# HSV-1 UL3 literature annotation

Priority chain: HSV-1 strain 17 UL3, UniProt P10187, 235 aa (sequence version 1).
Homolog call: **none**. Catalog `homologs` lists only `hsv: UL3`. `homologSource` is null.
This file is HSV-1-priority. HSV-2 UL3 papers are labeled HSV-2. Overlay PDBs were not edited.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| HSV-1 | UL3 | P10187 | 17 | 235 | single chain |
| EBV | — | — | — | — | no homolog |
| KSHV | — | — | — | — | no homolog |

Catalog `catalog.json` lists UL3 as an HSV-only singleton. No EBV or KSHV gene is recorded as a homolog.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1 (HHV-1), strain 17 |
| Gene | UL3 |
| UniProt | P10187 (NP03_HHV11), 235 aa, reviewed, sequence version 1 |
| Protein | Nuclear phosphoprotein UL3 |
| Sequence source | UniProt P10187; strain 17 proteome UP000009294 |

UniProt FUNCTION is absent. UniProt SUBCELLULAR LOCATION Host nucleus is ECO:0000250 (by similarity). UniProt PTM Phosphorylated is ECO:0000250. UniProt PE 3, inferred from homology. UniProt CAUTION: it is uncertain whether Met-1 or Met-12 is the initiator. UniProt REGION 38–89 and 138–157 disordered (MobiDB-lite). UniProt P10187 has no PDB cross-reference and no AlphaFoldDB cross-reference. RCSB UniProt search for P10187 returned HTTP 204. AlphaFold API for P10187 returned HTTP 404. Current trio JSON `UL3.json` has `proteins.hsv.pdb` `/structures/UL3/priority.pdb` and `fit` null.

## Published domain / core cut

No experimental structure of HSV-1 UL3.

Published experimental cuts, numbered on the 235-aa ORF that matches P10187 at the cited windows:

- Markovitz, Filatov & Roizman 1999: UL3 is translated predominantly from the second in-frame methionine, Met-12. Six isoforms; bands 4–6 depend on UL13. Strain F. DOI 10.1128/jvi.73.10.8010-8018.1999
- Markovitz 2007: the UL3 transcript starts inside the ORF and encodes a 224-aa protein initiating at Met-12 in HSV-1(F). Strain 17+ was included in the RACE comparison. DOI 10.1128/jvi.00123-07
- Zheng et al. 2011: HSV-1 F UL3. NLS 190RKPRK194; NES 118IRKDLRLSL126. NLS mutation redistributes UL3-EYFP; NES 118–126 is CRM1-dependent and leptomycin B sensitive. Those windows match P10187. DOI 10.1016/j.jviromet.2011.08.004

Database cuts:

- UniProt disordered 38–89 and 138–157. Computational.
- Catalog numbering remains the 235-aa P10187 chain. Met-12 initiation is recorded as a translation fact, not a renumbering of the catalog sequence.

Recommended overlay core: none. `hasCore` stays false. No shared globular core with another herpesvirus chain.

## Ligands

None. No UL3 PDB. Do not seat a ligand.

## Sections (HSV-1 numbering)

| id | HSV-1 | title | confidence |
| --- | --- | --- | --- |
| ninit | 1–11 | N-terminus before the predominant Met-12 start | literature |
| nbody | 12–37 | Body after Met-12, before the first disordered window | predicted |
| dis1 | 38–89 | UniProt disordered window | uniprot |
| mid | 90–117 | Body between disordered windows | predicted |
| nes | 118–126 | NES IRKDLRLSL | literature |
| mid2 | 127–137 | Body between NES and the second disordered window | predicted |
| dis2 | 138–157 | UniProt disordered window | uniprot |
| cbody | 158–189 | Body before the NLS | predicted |
| nls | 190–194 | NLS RKPRK | literature |
| ctail | 195–235 | C-terminus after the NLS | predicted |

### ninit (1–11) and nbody (12–37)

function: Markovitz, Filatov & Roizman 1999: translation is predominantly from Met-12. Markovitz 2007: a monocistronic UL3 transcript starts downstream of the first ATG and encodes the 224-aa Met-12 product in HSV-1(F). UniProt P10187 still records the Met-1 versus Met-12 uncertainty. Catalog length remains 235.

homologNote: none. No EBV or KSHV chain.

### nes (118–126) and nls (190–194)

function: Zheng et al. 2011, HSV-1 F: NES 118–126 and NLS 190–194. Nuclear import is RanGTP-dependent; export is CRM1-dependent. Heterokaryon assay showed nucleocytoplasmic shuttling of UL3-EYFP. Strain 17 P10187 carries the same two peptides.

homologNote: none.

### dis1, dis2, and remaining body windows

function: UniProt MobiDB-lite marks 38–89 and 138–157 disordered. No published HSV-1 point mutant in those windows was read. Markovitz & Roizman 2000: UL3 localizes to small dense nuclear bodies with ICP22 and UL4; that localization requires ICP22/US1.5. Xing et al. 2011: UL3 binds ICP22 directly and brings UL4 to those bodies.

homologNote: none.

## Whole-protein HSV-1 function

Baines & Roizman 1991: UL3 is dispensable for replication in cell culture. Ghiasi et al. 1996: UL3 is a phosphoprotein, not an N-glycosylated glycoprotein; infected-cell bands of about 27 and 33 kDa. Markovitz, Filatov & Roizman 1999: six isoforms; UL13-dependent and UL13-independent phosphorylation. Markovitz & Roizman 2000: late nuclear dense-body localization. Xing et al. 2011: direct ICP22 interaction. Zheng et al. 2011: nucleocytoplasmic shuttle. The molecular job of UL3 in infection remains unassigned in the papers read here. Dambach et al. 2006: some γ34.5-deleted oncolytic derivatives of R3616 encode a truncated UL3; that is a strain/construct observation.

HSV-2 Yamada et al. 1999 reported nucleolar localization of HSV-2 UL3. That is an HSV-2 result and is not written as HSV-1 UL3 localization.

## Gaps

- No experimental structure and no experimental ligand. This repo has the strain-17 UL3 model.
- UniProt localization and phosphorylation comments are by similarity; the HSV-1 papers above are the experimental sources.
- Zheng 2011 used HSV-1 F. Residue windows match P10187; a strain-17 versus F UL3 alignment was not tabulated in this pass.
- Function of UL3 remains thin.

## Citations (DOI or PubMed verified)

1. McGeoch et al. 1988. J Gen Virol 69:1531–1574. DOI 10.1099/0022-1317-69-7-1531. PMID 2839594.
2. Perry & McGeoch 1988. J Gen Virol 69:2831–2846. DOI 10.1099/0022-1317-69-11-2831. PMID 2846760.
3. Baines & Roizman 1991. J Virol 65:938–944. DOI 10.1128/jvi.65.2.938-944.1991.
4. Ghiasi, Perng, Cai, Nesburn & Wechsler 1996. Virus Res 44:137–142. DOI 10.1016/0168-1702(96)01330-5. PMID 8879142.
5. Markovitz, Filatov & Roizman 1999. J Virol 73:8010–8018. DOI 10.1128/jvi.73.10.8010-8018.1999.
6. Markovitz & Roizman 2000. J Virol 74:523–528. DOI 10.1128/jvi.74.1.523-528.2000.
7. Dambach, Trecki, Martin & Markovitz 2006. Mol Ther 13:891–898. DOI 10.1016/j.ymthe.2006.02.006. PMID 16574492.
8. Markovitz 2007. J Virol 81:10524–10531. DOI 10.1128/jvi.00123-07.
9. Xing et al. 2011. J Virol 85:1881–1886. DOI 10.1128/jvi.01730-10.
10. Zheng, Lin, Wang & Xing 2011. J Virol Methods 177:206–210. DOI 10.1016/j.jviromet.2011.08.004. PMID 21864580.
11. Yamada, Jiang, Zhu, Inagaki-Ohara & Nishiyama 1999. J Gen Virol 80:2157–2164. DOI 10.1099/0022-1317-80-8-2157. PMID 10466815. HSV-2 only.
