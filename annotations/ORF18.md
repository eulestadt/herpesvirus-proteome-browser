# KSHV ORF18 — late-gene transactivator, ORF30 partner

Priority chain: KSHV GK18 ORF18, UniProt Q2HRB4, 257 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF18`. UniProt names the protein “UL79 homolog”; that family name is not a catalog overlay edge.
Annotation confidence for this pass: `literature` where a paper names the residue.

Numbering: Q2HRB4 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF18 | Q2HRB4 | GK18 | 257 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: EBV BVLF1 and HSV-1 UL79 are the beta/gamma late-gene family names used by UniProt and by Davis et al. 2016. Catalog does not list those edges.

Current trio JSON `ORF18.json`: pipeline `fit.core` `[1, 229]` with note “No shared globular core — models are not overlaid.” This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No experimental structure. Overlay core: none. `hasCore` stays false.

- Gong et al. 2014: ORF18 and ORF30 are essential for late gene expression during lytic replication; the two proteins interact.
- Castañeda & Glaunsinger 2019: ORF18–ORF30 interaction is required for late gene expression. Conserved-residue alanine scan. L29A, E36A, L151A, W170A, E36A/L37A, and W170A/G171A drop ORF30 binding. E36A/L37A abolishes ORF30 binding, fails to complement ORF18-null virus for K8.1 expression and virion production. Q2HRB4 residues: L29, E36, L37, L151, W170, G171.
- Nishimura et al. 2017: ORF18 interacts with ORF34.
- UniProt Q2HRB4: disruption phenotype — IE/E genes and DNA synthesis proceed, late genes fail, no detectable virions (Castañeda & Glaunsinger 2019).

## Ligands

No experimental ORF18 complex was found.

## Sections (KSHV ORF18 numbering, Q2HRB4)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ncap | 1–28 | N-terminus before L29 | predicted |
| l29 | 29 | ORF30-contact leucine L29 | literature |
| e36 | 36–37 | ORF30-contact pair E36 L37 | literature |
| mid | 38–150 | Body between mapped ORF30 contacts | predicted |
| l151 | 151 | ORF30-contact leucine L151 | literature |
| mid2 | 152–169 | Body before W170 | predicted |
| w170 | 170–171 | ORF30-contact pair W170 G171 | literature |
| ctail | 172–257 | C-terminus after W170/G171 | predicted |

### ncap 1–28 — N-terminus before L29

function: Castañeda & Glaunsinger 2019 start the severe ORF30-contact set at L29. No published point mutant of 1–28 was singled out in the main text read here.

homologNote: No homolog window. Confidence `predicted`.

### l29 29 — ORF30-contact leucine L29

function: Castañeda & Glaunsinger 2019: L29A is one of six mutants with <10% co-IP efficiency for ORF30. Q2HRB4 residue 29 is Leu.

homologNote: No homolog window.

### e36 36–37 — ORF30-contact pair E36 L37

function: Castañeda & Glaunsinger 2019: E36A reduces ORF30 binding; E36A/L37A abolishes it and fails to restore late gene expression. Q2HRB4 36–37 is EL.

homologNote: No homolog window.

### mid 38–150 — Body between mapped ORF30 contacts

function: ORF18 also binds ORF31, ORF34, and ORF66 (Castañeda & Glaunsinger 2019; Nishimura et al. 2017). Those contacts were not reduced to a single residue window in the papers read here.

homologNote: No homolog window. Confidence `predicted`.

### l151 151 — ORF30-contact leucine L151

function: Castañeda & Glaunsinger 2019: L151A drops ORF30 co-IP below 10% of wild type. Q2HRB4 residue 151 is Leu.

homologNote: No homolog window.

### mid2 152–169 — Body before W170

function: No published point mutant of 152–169 was singled out here.

homologNote: No homolog window. Confidence `predicted`.

### w170 170–171 — ORF30-contact pair W170 G171

function: Castañeda & Glaunsinger 2019: W170A and W170A/G171A drop ORF30 binding. Q2HRB4 170–171 is WG.

homologNote: No homolog window.

### ctail 172–257 — C-terminus after W170/G171

function: No published point mutant of 172–257 was singled out here. Live `fit.core` ends at 229.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

ORF18 is required for KSHV late gene expression and virion production and acts with ORF30 (Gong et al. 2014; Castañeda & Glaunsinger 2019). It is part of the six-protein late-gene complex with ORF24, ORF30, ORF31, ORF34, and ORF66 (Davis et al. 2016).

## Gaps

- No experimental structure.
- ORF31/ORF34/ORF66 contact residues were not mapped to single sites in the papers read here.
- Pipeline `fit.core` is `[1, 229]`. Models are not overlaid.
- This file does not rewrite `public/data/trios/ORF18.json`.

## Citations

- Castañeda & Glaunsinger 2019. The interaction between ORF18 and ORF30 is required for late gene expression in Kaposi's sarcoma-associated herpesvirus. J Virol 93:e01488-18. DOI 10.1128/jvi.01488-18. PMID 30305361.
- Davis et al. 2016. Interaction between ORF24 and ORF34 in the Kaposi's sarcoma-associated herpesvirus late gene transcription factor complex is essential for viral late gene expression. J Virol 90:599–604. DOI 10.1128/jvi.02157-15. PMID 26468530.
- Gong et al. 2014. Kaposi's sarcoma-associated herpesvirus ORF18 and ORF30 are essential for late gene expression during lytic replication. J Virol 88:11369–11382. DOI 10.1128/jvi.00793-14. PMID 25056896.
- Nishimura et al. 2017. Kaposi's sarcoma-associated herpesvirus ORF34 is essential for late gene expression and virus production. Sci Rep 7:329. DOI 10.1038/s41598-017-00401-7. PMID 28336944.
