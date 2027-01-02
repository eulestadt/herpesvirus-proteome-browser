# EBV BZLF1 literature annotation

Priority chain: EBV B95-8 BZLF1 / Zta / ZEBRA, UniProt P03206, 245 aa (sequence version 2).
Homolog call: **none** in this browser. KSHV K-bZIP / K8 is a reported sequence homolog with weak identity and is not a catalog edge. Do not overlay K8 on BZLF1.
Annotation confidence for this pass: `literature` where a paper or structure names the cut; otherwise labeled.

This file is EBV-priority. KSHV K-bZIP biology is cited only as an analog note and is labeled as not superimposed.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| EBV | BZLF1 | P03206 | B95-8 | 245 | single chain |
| KSHV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog note, not a homolog edge: KSHV K-bZIP / K8. Sun et al. 1998: ORF K8 has weak homology to EBV BZLF1 (22% identity with gaps). Staudt & Dittmer call K-bZIP the sequence homolog of Zta. Catalog `homologs` for BZLF1 lists only `ebv: BZLF1`. `homologSource` is null. **Not superimposed.**

Current trio JSON `BZLF1.json`: `fit.core` is `[175, 236]` with note “No shared globular core — models are not overlaid.” That window is the Petosa et al. 2006 bZIP crystal body. The previous 163–233 window was a pLDDT island. This pass does not rewrite that JSON or any PDB.

## Published domain / core cut

No shared globular core with another herpesvirus chain. Overlay core: none. `hasCore` stays false.

Published experimental cuts on B95-8 BZLF1 (P03206 numbering):

- Packham et al. 1990: C-terminal half from the SmaI site binds DNA and does not activate transcription; N-terminal sequences are required for full activity. DNA-binding sequences lie in a 58-aa BsmI–HincII region that includes the basic motif. DOI 10.1128/jvi.64.5.2110-2116.1990
- Taylor et al. 1991: residues 172–227, basic domain plus putative dimerization domain, required for specific binding to AP-1 and divergent sites; basic residues 178–180 and 187–189 essential. DOI 10.1128/jvi.65.8.4033-4041.1991
- Kouzarides et al. 1991: dimerization uses a coiled coil without a heptad leucine repeat. PMID 1847997. No DOI confirmed on Crossref or PubMed.
- Mikaelian et al. 1993: bipartite nuclear targeting; BR1 RRTRKP 157–162; BRB RKCRAKFK 187–194; region 156–201 sufficient to target β-galactosidase to the nucleus. DOI 10.1128/jvi.67.2.734-742.1993
- UniProt P03206: transactivation 1–167; bipartite NLS 157–194; bZIP 170–228; basic motif 178–195; leucine zipper 196–228; accessory activation domain 229–245.
- Petosa et al. 2006: crystal of ZEBRA DNA-binding domain on an AP-1-like promoter element (PDB 2C9L, 2C9N). UniProt maps chains to 175–236. DOI 10.1016/j.molcel.2006.01.006
- McDonald, Petosa & Farrell 2009: C-terminal tail structure and core zipper are required for dimerization and DNA binding. DOI 10.1128/jvi.02500-08
- Francis et al. 1997/1999: Ser186 is required for lytic activation; substitutions separate DNA-binding and activation functions. DOI 10.1128/jvi.71.4.3054-3061.1997 ; DOI 10.1128/jvi.73.6.4543-4551.1999

Recommended overlay core for a later rebuild: none. The ordered island is the bZIP DNA-binding domain, approximately 175–236. That island has no catalog herpesvirus homolog to fit.

## Ligands

Experimental complexes only. Do not seat a docked pose. Phosphate in 5SZX is a crystallization ion, not a physiological ligand.

| PDB | Method | What is bound | Notes |
| --- | --- | --- | --- |
| 2C9L | X-ray 2.25 Å | AP-1-like DNA | Petosa 2006. Mutation(s): Yes. UniProt 175–236. |
| 2C9N | X-ray 3.30 Å | AP-1-like DNA | Petosa 2006. Wild-type sequence on the RCSB record. UniProt 175–236. |
| 5SZX | X-ray 2.25 Å | methylated DNA | Hong 2017. C189S. UniProt 175–236. |
| 7NX5 | X-ray 2.50 Å | methylated meZRE2 DNA | Bernaudat 2022. C189S. UniProt 175–236. |
| 1ZSD, 2AK4, 2AXF, 2AXG, 2NX5, 3KWW, 3KXF, 3VFN, 3VFO, 3VFP, 3VFR | X-ray | BZLF1 peptides on HLA | Peptide–MHC complexes. UniProt maps 52–64 or 77–86. Not a DNA ligand. |
| 3SPV | X-ray 1.30 Å | BZLF1 peptide 190–197 on HLA | RCSB primary citation: Gras & Rossjohn, “To be published” / no DOI on the entry record used here. |

DNA is the physiological ligand of the bZIP domain.

## Sections (EBV BZLF1 numbering)

Ranges are inclusive on P03206. Homolog windows: none.

| id | EBV | title | confidence |
| --- | --- | --- | --- |
| tad | 1–156 | N-terminal transactivation domain before BR1 | literature |
| br1 | 157–162 | BR1 / nls1 RRTRKP | literature |
| acid | 163–177 | Acidic spacer between BR1 and the basic motif | literature |
| nls | 157–194 | Bipartite NLS overlapping DNA binding | literature |
| db172 | 172–227 | Taylor DNA-binding fragment 172–227 | literature |
| basic | 178–195 | Basic DNA-binding motif | literature |
| kry178 | 178–180 | Basic triplet KRY 178–180 | literature |
| s186 | 186 | Ser186 methylation / latency switch (nested in basic) | literature |
| rkc187 | 187–189 | Basic triplet RKC 187–189 | literature |
| bzip | 170–228 | bZIP domain | uniprot |
| xtal | 175–236 | Petosa crystal body 175–236 | literature |
| zipper | 196–228 | Coiled-coil dimerization region | literature |
| ctail | 229–245 | C-terminal accessory activation / tail | literature |

### tad 1–156 — N-terminal transactivation domain before BR1

function: Packham et al. 1990: N-terminal sequences are required for transactivation and not for DNA binding. UniProt transactivation region 1–167 overlaps the NLS start at 157. Mikaelian et al. 1993 place BR1 at 157–162, so 1–156 is the activation body before that basic cluster. No published point mutant of a named residue in 1–156 was required for the cuts used here.

homologNote: No homolog window. K-bZIP activation domains are K8 numbering and are not superimposed.

### br1 157–162 — BR1 / nls1 RRTRKP

function: Sequence RRTRKP. Mikaelian et al. 1993: BR1 157–162; deletion of BR1 from the 156–201 β-galactosidase fusion abrogates nuclear localization. UniProt bipartite NLS starts at 157.

homologNote: No homolog window.

### acid 163–177 — Acidic spacer between BR1 and the basic motif

function: Mikaelian et al. 1993: acidic block 163–178. Deletion of that block still allowed residues 178–201 to direct β-galactosidase to the nucleus, with residual cytoplasmic signal. Live singleton fit.core starts at 175; that start is the crystal body, not the earlier pLDDT start.

homologNote: No homolog window.

### nls 157–194 — Bipartite NLS overlapping DNA binding

function: UniProt motif 157–194. Mikaelian et al. 1993: BRA and BRB together are necessary and sufficient for nuclear targeting and are superimposed on the DNA-binding domain. Confidence `literature` for the function; UniProt supplies the exact 157–194 edges.

homologNote: No homolog window.

### basic 178–195 — Basic DNA-binding motif

function: UniProt basic motif 178–195. Taylor et al. 1991: residues 178–180 and 187–189 are essential for DNA binding. Mikaelian et al. 1993: BRB RKCRAKFK 187–194. El-Guindy et al. 2006 map constitutive phosphorylation sites including residues in this region. DOI 10.1074/jbc.m506076200

homologNote: No homolog window.

### s186 186 — Ser186 methylation / latency switch (nested)

function: UniProt site 186: recognition of methylation, required for disruption of latency. Francis et al. 1997/1999: Ser186 substitutions separate replication and transactivation phenotypes. Bhende et al. 2004: Z preferentially binds and activates the methylated viral genome. DOI 10.1038/ng1424. Bernaudat et al. 2022: methylation-dependent site selectivity; Ser186 participates in methylcytosine recognition. Hong et al. 2017 crystal of methylated DNA (PDB 5SZX).

homologNote: No homolog window.

### bzip 170–228 — bZIP domain

function: UniProt domain 170–228. Taylor et al. 1991 DNA-binding fragment 172–227 is live as `db172`. Petosa et al. 2006 crystal body 175–236 is live as `xtal`. Confidence stays `uniprot` because those named windows do not cover 170–228. Do not stretch Taylor 172–227 to UniProt 170–228.

homologNote: No homolog window. Do not fit this bZIP onto K-bZIP.

### db172 172–227, kry178 178–180, rkc187 187–189, and xtal 175–236

function: Taylor, Flemington, Kolman & Speck 1991: residues 172–227 are required for specific DNA binding. Deletion mapping used a Raji BZLF1 cDNA. Mutagenesis of basic residues 178–180 (KRY to EEL) or 187–189 (RKC to EES) abrogates binding; those point mutants used B95-8 BZLF1 cDNA. Catalog 178–180 is KRY; 187–189 is RKC. Methods, abstract, and Fig. 2 print 187–189. One results sentence says 188–190 while naming the same RKC change; catalog 188–190 is KCR, so the landed triplet is 187–189. Petosa et al. 2006 crystallized 175–245 and deleted 237–245 for the 2.25 Å form, leaving crystal body 175–236.

homologNote: No homolog window.

### zipper 196–228 — Coiled-coil dimerization region

function: UniProt leucine-zipper region 196–228. Kouzarides et al. 1991: coiled-coil dimerization without a heptad leucine repeat. Hicks et al. 2001: natural variants of the multimerization region. DOI 10.1128/jvi.75.11.5381-5384.2001. UniProt mutagenesis: 214 and 218 substitutions together abolish homodimerization. Wu et al. 2004: leucine-zipper region binds CEBPA. DOI 10.1128/jvi.78.9.4847-4865.2004

homologNote: No homolog window.

### ctail 229–245 — C-terminal accessory activation / tail

function: UniProt accessory activation domain 229–245. McDonald et al. 2009: C-terminal tail structure cooperates with the core zipper for dimerization and DNA binding. Petosa crystals include residues through 236.

homologNote: No homolog window.

## Whole-protein EBV function

BZLF1 is the EBV immediate-early bZIP switch protein. It binds AP-1-like and methylated Z response elements and activates lytic promoters, including the BRLF1 promoter (Farrell et al. 1989; Bhende et al. 2004; Bhende et al. 2005). BZLF1 and BRLF1 act together to trigger lytic replication (Feederle et al. 2000). BZLF1 also binds oriLyt (El-Guindy et al. 2010) and can arrest cells in G1 through CEBPA (Wu et al. 2004). Schepers et al. 1993 link BZLF1 to both transcription and DNA replication.

## Gaps

- Homolog call is none in the catalog. Sun 1998 and Staudt & Dittmer report K8 / BZLF1 homology; that edge is not used as an overlay.
- Kouzarides 1991 has PMID 1847997 and no verified DOI.
- 2C9L is Mutation(s): Yes. 5SZX and 7NX5 carry C189S.
- 3SPV RCSB citation has no DOI or PMID on the entry record used here.
- Pipeline core 175–236 is the Petosa et al. 2006 bZIP crystal body.
- Live trio JSON now carries the Taylor and Petosa literature rows. UniProt bZIP 170–228 stays labeled as the database window.
- HLA peptide structures are antigen-presentation complexes, not BZLF1 functional ligands.

## Citations

- Baer et al. 1984. Nature 310:207–211. DOI 10.1038/310207a0. PMID 6087149.
- Bernaudat et al. 2022. Nucleic Acids Res. DOI 10.1093/nar/gkab1183. PMID 34893887. PDB 7NX5.
- Bhende et al. 2004. Nat Genet. DOI 10.1038/ng1424. PMID 15361873.
- Bhende et al. 2005. J Virol 79:7338–7348. DOI 10.1128/jvi.79.12.7338-7348.2005. PMID 15919888.
- Biggin et al. 1987. J Virol 61:3120–3132. DOI 10.1128/jvi.61.10.3120-3132.1987. PMID 3041034.
- Dickerson et al. 2009. PLoS Pathog 5:e1000356. DOI 10.1371/journal.ppat.1000356. PMID 19325883.
- El-Guindy & Miller 2004. J Virol 78:7634–7644. DOI 10.1128/jvi.78.14.7634-7644.2004. PMID 15220438.
- El-Guindy, Paek & Countryman 2006. J Biol Chem. DOI 10.1074/jbc.m506076200. PMID 16321978.
- El-Guindy, Heston & Miller 2010. PLoS Pathog 6:e1001054. DOI 10.1371/journal.ppat.1001054. PMID 20808903.
- Farrell et al. 1989. EMBO J. DOI 10.1002/j.1460-2075.1989.tb03356.x. PMID 2540954.
- Feederle et al. 2000. EMBO J 19:3080–3089. DOI 10.1093/emboj/19.12.3080. PMID 10856251.
- Francis et al. 1997. J Virol 71:3054–3061. DOI 10.1128/jvi.71.4.3054-3061.1997. PMID 9060666.
- Francis et al. 1999. J Virol 73:4543–4551. DOI 10.1128/jvi.73.6.4543-4551.1999. PMID 10233912.
- Hicks et al. 2001. J Virol 75:5381–5384. DOI 10.1128/jvi.75.11.5381-5384.2001. PMID 11333921.
- Hong et al. 2017. Nucleic Acids Res. DOI 10.1093/nar/gkx057. PMID 28158710. PDB 5SZX.
- Kouzarides, Packham, Cook & Farrell 1991. Oncogene 6:195–204. PMID 1847997. No verified DOI.
- McDonald, Petosa & Farrell 2009. J Virol. DOI 10.1128/jvi.02500-08. PMID 19144704.
- Mikaelian et al. 1993. J Virol 67:734–742. DOI 10.1128/jvi.67.2.734-742.1993. PMID 8380464.
- Packham et al. 1990. J Virol 64:2110–2116. DOI 10.1128/jvi.64.5.2110-2116.1990. PMID 2157874.
- Petosa et al. 2006. Mol Cell 21:565–. DOI 10.1016/j.molcel.2006.01.006. PMID 16483937. PDB 2C9L, 2C9N.
- Schepers, Pich & Hammerschmidt 1993. EMBO J. DOI 10.1002/j.1460-2075.1993.tb06070.x. PMID 8404860.
- Staudt & Dittmer. Curr Top Microbiol Immunol 312:71–100. DOI 10.1007/978-3-540-34344-8_3. PMID 17089794. Analog note only.
- Sun et al. 1998. Proc Natl Acad Sci USA 95:10866–10871. DOI 10.1073/pnas.95.18.10866. Analog note only.
- Taylor, Flemington, Kolman & Speck 1991. J Virol 65:4033–4041. DOI 10.1128/jvi.65.8.4033-4041.1991.
- Wu et al. 2004. J Virol 78:4847–4865. DOI 10.1128/jvi.78.9.4847-4865.2004. PMID 15078966.
- Zhang, Hong & Dorsky 1996. J Virol 70:5131–5142. DOI 10.1128/jvi.70.8.5131-5142.1996. PMID 8764021.

PDB DOIs: 10.2210/pdb2C9L/pdb; 10.2210/pdb2C9N/pdb; 10.2210/pdb5SZX/pdb; 10.2210/pdb7NX5/pdb.
