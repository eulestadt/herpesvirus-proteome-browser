# KSHV vIRF-3 / LANA2 literature annotation

Priority chain: KSHV GK18 vIRF-3, UniProt F5HIC6, 566 aa.
Homolog call: **none**. Other KSHV vIRFs are not catalog homologs of vIRF-3.
Annotation confidence for this pass: `literature` for whole-protein results; residue cuts are thin.

vIRF-3 is also called LANA2. It is not ORF73 / LANA1.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | vIRF-3 | F5HIC6 | GK18 | 566 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Catalog `homologs` for vIRF-3 lists only `kshv: vIRF-3`. `homologSource` is null.

Current trio JSON `vIRF-3.json`: `fit` is null. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false. No experimental vIRF-3 structure. RCSB UniProt search for F5HIC6 returned no hit.

Published facts:

- UniProt: disordered 151–170 and 176–236. No DNA-binding pentad feature on this entry.
- Lubyova & Pitha 2000: vIRF-3 homologous to viral and cellular IRFs; expressed in PEL. DOI 10.1128/jvi.74.17.8194-8201.2000
- Baresova et al. 2012: vIRF-3 binds Skp2 F-box. DOI 10.1074/jbc.m111.335216
- Zuo et al. 2013: vIRF-3 modulates MHC class II presentation. DOI 10.1128/jvi.00250-13
- Xiang et al. 2018: vIRF-1 and vIRF-3 interact with USP7. DOI 10.1128/jvi.02003-17

Recommended overlay core for a later rebuild: none.

## Ligands

No experimental vIRF-3 complex.

## Sections (KSHV vIRF-3 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–150 | N-terminus before the first disordered stretch | predicted |
| dis1 | 151–170 | Disordered stretch | uniprot |
| mid | 171–175 | Short linker between disordered stretches | predicted |
| dis2 | 176–236 | Second disordered stretch | uniprot |
| cbody | 237–566 | C-terminal body | predicted |

### nterm 1–150 — N-terminus before the first disordered stretch

function: UniProt disordered starts at 151. Lubyova & Pitha 2000 IRF homology is a whole-protein observation. No published point mutant of 1–150 was read here.

homologNote: No homolog window. Do not paste vIRF-1 DBD 89–195 onto vIRF-3.

### dis1 151–170 — Disordered stretch

function: UniProt disordered 151–170. Confidence `uniprot`.

homologNote: No homolog window.

### mid 171–175 — Short linker between disordered stretches

function: Holds the two UniProt disordered windows. Confidence `predicted`.

homologNote: No homolog window.

### dis2 176–236 — Second disordered stretch

function: UniProt disordered 176–236. Confidence `uniprot`.

homologNote: No homolog window.

### cbody 237–566 — C-terminal body

function: Baresova et al. 2012 Skp2 binding, Zuo et al. 2013 MHC-II modulation, and Xiang et al. 2018 USP7 interaction are whole-protein results. No published point mutant of a named residue in 237–566 was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

vIRF-3 / LANA2 interferes with IRF3/IRF7 transactivation and MHC class II presentation (UniProt function comment citing the papers above) and binds Skp2 and USP7.

## Gaps

- Homolog call is none.
- No experimental structure.
- No residue-level Skp2 or USP7 map was read here.
- Thin residue literature.
- Current trio JSON sections are UniProt seeds with empty function text.

## Citations

- Baresova et al. 2012. Kaposi sarcoma-associated herpesvirus vIRF-3 protein binds to F-box of Skp2 protein and acts as a regulator of c-Myc protein function and stability. J Biol Chem 287:16199–16208. DOI 10.1074/jbc.m111.335216. PMID 22453922.
- Lubyova & Pitha 2000. Characterization of a novel human herpesvirus 8-encoded protein, vIRF-3, that shows homology to viral and cellular interferon regulatory factors. J Virol 74:8194–8201. DOI 10.1128/jvi.74.17.8194-8201.2000. PMID 10933732.
- Xiang et al. 2018. Human herpesvirus 8 interferon regulatory factors 1 and 3 mediate replication and latency activities via interactions with USP7 deubiquitinase. J Virol 92:e02003-17. DOI 10.1128/jvi.02003-17. PMID 29343584.
- Zuo et al. 2013. Kaposi's sarcoma-associated herpesvirus-encoded viral IRF3 modulates major histocompatibility complex class II (MHC-II) antigen presentation through MHC-II transactivator-dependent and -independent mechanisms. J Virol 87:5340–5350. DOI 10.1128/jvi.00250-13. PMID 23449805.
