# KSHV ORF16 — viral Bcl-2

Priority chain: KSHV GK18 ORF16 / vBcl-2, UniProt F5HGJ3, 175 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF16`.
Annotation confidence for this pass: `literature` where a paper or structure names the cut.

This file is KSHV-priority. Cellular Bcl-2 is an analog only and is not overlaid.

Numbering: F5HGJ3 / GK18. Experimental structures map to UniProt Q76RI8, whose sequence is identical to F5HGJ3.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF16 / vBcl-2 | F5HGJ3 | GK18 | 175 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: cellular Bcl-2 / Bcl-xL fold (Huang et al. 2002); EBV BHRF1 is a different viral Bcl-2 and is not overlaid.

Current trio JSON `ORF16.json`: pipeline `fit.core` `[31, 152]` with note “No shared globular core — models are not overlaid.” This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core. Overlay core: none. `hasCore` stays false.

- Huang et al. 2002: NMR structure of KSHV Bcl-2, PDB 1K3K. Helices reported as α1 10–21, loop 22–35, α2 36–46, α3 48–56, α4 63–77, α5 84–100, α6 105–131, α7 134–141. Hydrophobic groove from α2–α5. Construct length 158 aa; RCSB Mutation(s) N76D and V117A; UniProt map Q76RI8.
- Suraweera, Hinds & Kvansakul 2022: crystals of KsBcl-2 with Bid BH3 (7QTW, 1.41 Å) and Puma BH3 (7QTX, 2.11 Å). Canonical BH3 groove; BH1 motif NWGR; R86 contacts the BH3 Asp. Constructs carry V117A; modeled KsBcl-2 residues 1–146. UniProt map Q76RI8.
- Liang et al. 2015: E14A blocks lytic replication with little effect on anti-apoptotic or anti-autophagic activity. W84/G85/R86 AAA mutant loses Beclin-1 binding and autophagy inhibition but still supports lytic replication. F5HGJ3 residue 14 is Glu; 84–86 is WGR.
- UniProt F5HGJ3: transmembrane helix 153–173; region 37–42 mediates NOP53 interaction and nucleolar localization (Kalt et al. 2010). Mutagenesis 14: complete loss of viral lytic replication.

Recommended overlay core: none. The ordered Bcl-2 fold (about 10–141) has no herpesvirus homolog in this catalog.

## Ligands

Experimental complexes only. BH3 peptides are the physiological ligands of the groove. Ethanediol and bromide in 7QTW/7QTX are crystallization additives.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 1K3K | NMR | none | Huang 2002. Q76RI8. Mutations N76D, V117A. 158-aa construct. |
| 7QTW | X-ray 1.41 Å | Bid BH3 peptide | Suraweera 2022. Q76RI8. V117A. EDO present. |
| 7QTX | X-ray 2.11 Å | Puma BH3 peptide | Suraweera 2022. Q76RI8. V117A. BR and EDO present. |

Do not seat a docked BH3 pose.

## Sections (KSHV ORF16 numbering, F5HGJ3)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ncap | 1–9 | Extreme N-terminus before helix α1 | literature |
| e14 | 14 | Lytic-replication residue E14 | literature |
| groove | 36–100 | BH3-binding groove helices α2–α5 | literature |
| nop53 | 37–42 | NOP53 / nucleolar region | uniprot |
| wgr | 84–86 | BH1 WGR motif | literature |
| body | 101–152 | C-terminal helices of the Bcl-2 fold | literature |
| tm | 153–173 | Transmembrane helix | uniprot |
| ctail | 174–175 | Two C-terminal residues | predicted |

### ncap 1–9 — Extreme N-terminus before helix α1

function: Huang et al. 2002 exclude residues 1–5 from the NMR superposition and start α1 at residue 10. Liang et al. 2015 place the lytic-replication residue at E14, inside this approach.

homologNote: No homolog window.

### e14 14 — Lytic-replication residue E14

function: Liang et al. 2015: E14A totally blocks KSHV lytic replication and has little or no effect on anti-apoptotic or anti-autophagic function. UniProt mutagenesis records complete loss of viral lytic replication at residue 14. F5HGJ3 residue 14 is Glu.

homologNote: No homolog window.

### groove 36–100 — BH3-binding groove helices α2–α5

function: Huang et al. 2002: hydrophobic groove formed by α2, α3, α4, and the N-terminal portion of α5. Suraweera et al. 2022: Bid and Puma BH3 peptides occupy this canonical groove; R86 forms the ionic contact with the BH3 Asp.

homologNote: No homolog window.

### nop53 37–42 — NOP53 / nucleolar region

function: UniProt region 37–42 mediates interaction with human NOP53 and nucleolar localization. Kalt et al. 2010: GLTSCR2/PICT-1 induces nucleolar targeting of KS-Bcl-2 and may reduce anti-apoptotic activity. F5HGJ3 37–42 is KLYITG.

homologNote: No homolog window. Confidence `uniprot`.

### wgr 84–86 — BH1 WGR motif

function: Liang et al. 2015: AAA substitution of 84WGR86 abolishes Beclin-1 binding and autophagy inhibition and leaves lytic replication intact. Suraweera et al. 2022: NWGR is the BH1 motif; R86 contacts BH3 Asp. F5HGJ3 84–86 is WGR; N83 starts the NWGR string.

homologNote: No homolog window.

### body 101–152 — C-terminal helices of the Bcl-2 fold

function: Huang et al. 2002: α6 105–131 with a kink at Gly124; α7 134–141. 7QTW/7QTX model through residue 146. UniProt TM starts at 153.

homologNote: No homolog window.

### tm 153–173 — Transmembrane helix

function: UniProt transmembrane 153–173. Sequence MTALLGSIALLATILAAVAMS. 1K3K and 7QTW/7QTX omit this helix.

homologNote: No homolog window. Confidence `uniprot`.

### ctail 174–175 — Two C-terminal residues

function: F5HGJ3 ends RR. No published point mutant of 174–175 was read here.

homologNote: No homolog window. Confidence `predicted`.

## Whole-protein KSHV function

ORF16 / vBcl-2 inhibits apoptosis (Cheng et al. 1997) and autophagy through Beclin-1 (Liang, Eckenrode & Jung 2008; Liang et al. 2015). Cheng et al. 1997 reported that KSHV Bcl-2 inhibits apoptosis but does not heterodimerize with Bax or Bak; later structural work shows BH3-groove engagement of Bid and Puma (Suraweera et al. 2022). vBcl-2 is required for efficient lytic reactivation and replication (Gelgor et al. 2015; Liang et al. 2015; Gallo et al. 2017). Liang et al. 2018 report a role in virion assembly and an ORF55 interaction. Kalt et al. 2010: NOP53 can sequester vBcl-2 in the nucleolus.

## Gaps

- Structures map to Q76RI8, sequence-identical to GK18 F5HGJ3, but 1K3K carries N76D and V117A and 7QTW/7QTX carry V117A.
- Cheng 1997 Bax/Bak negative binding versus later BH3-groove structures is an assay debate.
- Pipeline `fit.core` is `[31, 152]`. Models are not overlaid.
- This file does not rewrite `public/data/trios/ORF16.json`.

## Citations

- Cheng et al. 1997. A Bcl-2 homolog encoded by Kaposi sarcoma-associated virus, human herpesvirus 8, inhibits apoptosis but does not heterodimerize with Bax or Bak. Proc Natl Acad Sci USA 94:690–694. DOI 10.1073/pnas.94.2.690. PMID 9012846.
- Gallo et al. 2017. The viral Bcl-2 homologs of Kaposi's sarcoma-associated herpesvirus and rhesus rhadinovirus share an essential role for viral replication. J Virol 91:e01875-16. DOI 10.1128/jvi.01875-16. PMID 28053098.
- Gelgor et al. 2015. Viral Bcl-2 encoded by the Kaposi's sarcoma-associated herpesvirus is vital for virus reactivation. J Virol 89:5298–5307. DOI 10.1128/jvi.00098-15.
- Huang et al. 2002. Solution structure of a Bcl-2 homolog from Kaposi sarcoma virus. Proc Natl Acad Sci USA 99:3428–3433. DOI 10.1073/pnas.062525799. PMID 11904405. PDB 1K3K.
- Kalt et al. 2010. GLTSCR2/PICT-1, a putative tumor suppressor gene product, induces the nucleolar targeting of the Kaposi's sarcoma-associated herpesvirus KS-Bcl-2 protein. J Virol 84:2935–2945. DOI 10.1128/jvi.00757-09. PMID 20042497.
- Liang, Eckenrode & Jung 2008. Downregulation of autophagy by herpesvirus Bcl-2 homologs. Autophagy 4:268–272. DOI 10.4161/auto.5210.
- Liang et al. 2015. Identification of the essential role of viral Bcl-2 for Kaposi's sarcoma-associated herpesvirus lytic replication. J Virol 89:5308–5317. DOI 10.1128/jvi.00102-15. PMID 25740994.
- Liang et al. 2018. Novel role of vBcl2 in the virion assembly of Kaposi's sarcoma-associated herpesvirus. J Virol 92:e00914-17. DOI 10.1128/jvi.00914-17. PMID 29167347.
- Suraweera, Hinds & Kvansakul 2022. Structural insight into KsBcl-2 mediated apoptosis inhibition by Kaposi sarcoma associated herpes virus. Viruses 14:738. DOI 10.3390/v14040738. PMID 35458468. PDB 7QTW, 7QTX.

PDB DOIs: 10.2210/pdb1K3K/pdb; 10.2210/pdb7QTW/pdb; 10.2210/pdb7QTX/pdb.
