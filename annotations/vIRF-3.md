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

Current trio JSON `vIRF-3.json`: `fit` is null; nested literature rows usp7, egpswin, egps187, and egps214 with non-empty function text.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false. No experimental vIRF-3 structure. RCSB UniProt search for F5HIC6 returned no hit.

Published facts:

- UniProt: disordered 151–170 and 176–236. No DNA-binding pentad feature on this entry.
- Lubyova & Pitha 2000: vIRF-3 homologous to viral and cellular IRFs; expressed in PEL. DOI 10.1128/jvi.74.17.8194-8201.2000
- Baresova et al. 2012: vIRF-3 binds Skp2 F-box. DOI 10.1074/jbc.m111.335216
- Zuo et al. 2013: vIRF-3 modulates MHC class II presentation. DOI 10.1128/jvi.00250-13
- Xiang et al. 2018: vIRF-1 and vIRF-3 interact with USP7. USP7 binding region of vIRF-3 is residues 181 to 223. Two EGPS motifs are contained within residues 187 to 217. Catalog F5HIC6 EGPS strings sit at 187–190 and 214–217. Those four-residue bounds are catalog positions inside the printed 187–217 window. DOI 10.1128/jvi.02003-17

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
| usp7 | 181–223 | USP7-binding region 181–223 | literature |
| egpswin | 187–217 | EGPS paper window 187–217 | literature |
| egps187 | 187–190 | Catalog EGPS 187–190 | literature |
| egps214 | 214–217 | Catalog EGPS 214–217 | literature |
| cbody | 237–566 | C-terminal body | predicted |
| irf240 | 240–280 | IRF7-binding window 240–280 | literature |
| bind346 | 346–455 | c-Myc and Skp2 binding window 346–455 | literature |
| nls366 | 366–383 | Bipartite NLS remapped to catalog 366–383 | literature |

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

function: UniProt disordered 176–236. Nested literature rows usp7 181–223, egpswin 187–217, egps187 187–190, and egps214 214–217 are Xiang et al. 2018 USP7 / EGPS windows. Confidence of this covering row stays uniprot.

homologNote: No homolog window.

### cbody 237–566 — C-terminal body

function: Baresova et al. 2012 Skp2 binding, Zuo et al. 2013 MHC-II modulation, and Xiang et al. 2018 USP7 interaction include whole-protein results. Nested literature windows record Joo et al. 2007 240–280, Baresova et al. 2012 346–455, and the Muñoz-Fontela et al. 2003 NLS remapped to catalog 366–383.

### irf240 240–280 — IRF7-binding window

function: Joo et al. 2007 mapped IRF7 binding to vIRF3 residues 240–280. Residues 240–280 bound IRF7, and deletion of 240–280 abolished IRF7 binding and IRF7 suppression. Catalog F5HIC6 240–280 is DDLTLLDKESACALMYHVGQEMDMLMRAMCDEDLFDLLGIP.

homologNote: Do not paste vIRF-1 DBD bounds onto vIRF-3.

### bind346 346–455 — c-Myc and Skp2 binding window

function: Baresova et al. 2012 mapped c-Myc and Skp2 binding to vIRF-3 residues 346–455. Catalog F5HIC6 346–455 starts LPPASRRRPVVGEFL and ends DDNNTG. Full-length vIRF-3 in that paper is 1–566, matching catalog length.

homologNote: Skp2 F-box residues 94–140 are host Skp2 numbers, not vIRF-3 numbers.

### nls366 366–383 — Bipartite NLS remapped to catalog numbering

function: Muñoz-Fontela et al. 2003 printed the LANA2 NLS as 367RRHERPTTRRIRHRKLRS384 and mutated basic residues in that sequence. On catalog F5HIC6 the printed sequence RRHERPTTRRIRHRKLRS occupies 366–383, one residue earlier than the paper numbers. This window uses the printed sequence on catalog numbering.

homologNote: ORF73/LANA1 is a different protein and is not overlaid.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

vIRF-3 / LANA2 interferes with IRF3/IRF7 transactivation and MHC class II presentation (UniProt function comment citing the papers above) and binds Skp2 and USP7.

## Gaps

- Homolog call is none.
- No experimental structure.
- Baresova et al. 2012 named the c-Myc/Skp2 window 346–455. Xiang et al. 2018 USP7 181–223 and EGPS windows are nested literature rows.
- Muñoz-Fontela et al. 2003 paper numbers 367–384 are one residue later than the printed NLS sequence on catalog F5HIC6.
- Thin residue literature.
- Live trio JSON `vIRF-3.json` has nested literature rows usp7 181–223, egpswin 187–217, egps187 187–190, and egps214 214–217, all with non-empty function text.

## Citations

- Baresova et al. 2012. Kaposi sarcoma-associated herpesvirus vIRF-3 protein binds to F-box of Skp2 protein and acts as a regulator of c-Myc protein function and stability. J Biol Chem 287:16199–16208. DOI 10.1074/jbc.m111.335216. PMID 22453922.
- Joo et al. 2007. Inhibition of interferon regulatory factor 7 (IRF7)-mediated interferon signal transduction by the Kaposi's sarcoma-associated herpesvirus viral IRF homolog vIRF3. J Virol 81:8282–8292. DOI 10.1128/jvi.00235-07. PMID 17522209.
- Muñoz-Fontela et al. 2003. Characterization of the bipartite nuclear localization signal of protein LANA2 from Kaposi's sarcoma-associated herpesvirus. Biochem J 374:545–550. DOI 10.1042/bj20021890. PMID 12767255.
- Lubyova & Pitha 2000. Characterization of a novel human herpesvirus 8-encoded protein, vIRF-3, that shows homology to viral and cellular interferon regulatory factors. J Virol 74:8194–8201. DOI 10.1128/jvi.74.17.8194-8201.2000. PMID 10933732.
- Xiang et al. 2018. Human herpesvirus 8 interferon regulatory factors 1 and 3 mediate replication and latency activities via interactions with USP7 deubiquitinase. J Virol 92:e02003-17. DOI 10.1128/jvi.02003-17. PMID 29343584.
- Zuo et al. 2013. Kaposi's sarcoma-associated herpesvirus-encoded viral IRF3 modulates major histocompatibility complex class II (MHC-II) antigen presentation through MHC-II transactivator-dependent and -independent mechanisms. J Virol 87:5340–5350. DOI 10.1128/jvi.00250-13. PMID 23449805.
