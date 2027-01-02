# KSHV ORF36 literature annotation

Priority chain: KSHV GK18 ORF36 / vPK, UniProt F5HGH5, 444 aa.
Homologs: EBV B95-8 BGLF4, UniProt P13288, 429 aa; HSV-1 strain 17 UL13, UniProt P04290, 518 aa.
This file is KSHV-priority. EBV BGLF4 and HSV-1 UL13 results stay in homolog notes.

## Homolog call

Same CHPK / UL13-family positional ortholog set as BGLF4.md.

| Virus | Gene | UniProt | Strain | Length |
| --- | --- | --- | --- | --- |
| KSHV | ORF36 (vPK) | F5HGH5 | GK18 | 444 |
| EBV | BGLF4 | P13288 | B95-8 | 429 |
| HSV-1 | UL13 | P04290 | 17 | 518 |

Sources: ViralZone tegument table (UL13 · BGLF4 · ORF36); Kuny et al. 2010 DOI 10.1371/journal.ppat.1001092; Gershburg & Pagano 2008 DOI 10.1016/j.bbapap.2007.08.009; Park et al. 2000 identify ORF36 as a kinase homolog. DOI 10.1099/0022-1317-81-4-1067.

MSA identity / similarity (pipeline MAFFT, ungapped columns, BLOSUM62 > 0):

- KSHV–EBV: 34.3% id / 53.0% sim, n=402
- KSHV–HSV-1: 27.0% id / 41.5% sim, n=400

Kuny et al. 2010: ORF36 phosphorylates Rb and lamin A/C in their ectopic assays, but unlike BGLF4 it did not display authentic Cdk activity in the yeast cdc28 complementation assay. That is a KSHV result, not an EBV result.

## Domain / core cut

No experimental structure of ORF36 (RCSB accession search HTTP 204; PDBe 404; UniProt F5HGH5 has no PDB xref).

Published experimental cuts on ORF36:

- Park et al. 2000: K108Q loses autophosphorylation; protein is nuclear in transfected cells. Abstract + UniProt mutagenesis; full methods were not re-read (publisher page is subscription). DOI 10.1099/0022-1317-81-4-1067
- Bhatt, Wong, Weinberg & Host 2016: K108A abolishes S6 phosphorylation; in silico model of ORF36 78–369 on human S6KB1. DOI 10.1073/pnas.1600587113
- Avey et al. 2016: GST truncations; N-terminal 83 aa of ORF36 are critical for ORF45 binding; constructs named kinase domain 83–244 and C-terminal 244–444 for that pulldown, not as a crystal domain map. DOI 10.1128/jvi.00516-16
- Wang, Wang, Guo, Long, Wang & Sun 2016: split-luciferase Hsp90 assay. Deletion of ORF36 215–257 restored 22.90% of the interaction signal. M216A, L221A, D225A, F226A, W237A, and T238A reduced the signal; R220A and S228A did not. The assay scored Hsp90 interaction, not kinase activity. DOI 10.1007/s12250-016-3839-9. PMID 27838882.

Database / computational:

- UniProt F5HGH5: disordered 1–25; ATP-binding 90–98 and K108; proton acceptor D201. No PROSITE domain span on this Swiss-Prot entry.
- AlphaFold of F5HGH5 in this repo: pLDDT < 50 at 1–48 and 439–444.
- Bhatt et al. 2016 modeled ORF36 78–369; three longest inserted loops were omitted. Computational, not a crystal.

Recommended overlay core if KSHV is priority: ORF36 91–352 (G-loop through the C-lobe before the C-terminal tail), labeled as MSA/UniProt catalytic body, not a published KSHV domain cut. Avey 83–244 is an ORF45-binding truncation series, not a kinase-core definition.

## Ligands

None. No ORF36 PDB. Bhatt et al. 2016 used S6KB1 PDBs 3A60, 3A61, 3A62 as modeling templates only. Do not seat those ligands on ORF36.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–25 | Disordered N-terminus | uniprot |
| nbasic | 26–48 | Basic N-terminus after the disordered tip | predicted |
| orf45 | 1–83 | ORF45-binding N-terminus (nested parent) | literature |
| approach | 49–90 | Approach to the G-rich loop | predicted |
| gloop | 91–107 | G-rich ATP loop | literature |
| kinv | 108 | Invariant lysine K108 | literature |
| nlobe | 109–180 | N-lobe body | predicted |
| via | 181–192 | CHPK VIa cluster by MSA | predicted |
| tocat | 193–198 | Approach to the catalytic loop | predicted |
| catloop | 199–207 | Catalytic loop D201 | uniprot |
| mg | 208–224 | Approach to DFG | predicted |
| dfg | 225–227 | DFG, D225 and F226 named in the Hsp90 assay | literature |
| hsp90 | 215–257 | Hsp90-interaction window | literature |
| clobe | 228–352 | C-lobe body | predicted |
| cdom | 244–444 | C-terminal window dispensable for ORF45 binding | literature |
| ctail | 353–444 | C-terminal tail | predicted |

Avey 1–83 is a parent window overlapping nterm, nbasic, and approach. Isolate of orf45 should keep those children visible.

### nterm 1–25 — Disordered N-terminus

function: UniProt F5HGH5 marks 1–25 disordered (MobiDB-lite). No published KSHV point mutant in this tip. Park et al. 2000 localized full-length ORF36 to the nucleus; they did not map an NLS.

homologNote: MSA pairs KSHV 1–25 with EBV 1–18 (n=7) and HSV 1–111 (n=25). EBV SIM-N and HSV disordered 1–119 are homolog papers, not ORF36 measurements.

### nbasic 26–48 — Basic N-terminus after the disordered tip

function: AlphaFold pLDDT remains < 50 through ORF36 48. Avey et al. 2016: the highly basic N-terminus of ORF36 is required for ORF45 binding; deletion of N-terminal 83 aa reduced that interaction. No residue-level NLS map.

homologNote: MSA pairs KSHV 26–48 with EBV 19–41. EBV 27–70 is a BGLF4 kinase-regulatory window (Wang et al. 2005), not a KSHV ORF45 result.

### orf45 1–83 — ORF45-binding N-terminus

function: Avey, Tepper, Pifer, Bahga, Williams, Gillen, Li, Ogden & Zhu 2016: N-terminal 83 aa of ORF36 are critical for binding ORF45; ORF36 83–244 and 244–444 were dispensable for that pulldown. Interaction depends on ORF36 kinase activity and on ORF45 phosphorylation. ORF45 raises ORF36 stability and kinase activity. This is KSHV ORF45 biology. EBV BGLF4 has no published ORF45 equivalent in the papers read here.

homologNote: MSA pairs KSHV 1–83 with EBV 1–77 and HSV 1–157. Do not write ORF45 binding onto BGLF4 or UL13.

### approach 49–90 — Approach to the G-rich loop

function: Holds the ORF45-binding N-terminus relative to G91. No published KSHV point mutant in 49–90. Bhatt et al. 2016 modeled from ORF36 78.

homologNote: MSA pairs KSHV 49–82 with EBV 42–76 and HSV 134–157; KSHV 84–90 pairs with EBV 78–84 and has no HSV pair.

### gloop 91–107 — G-rich ATP loop

function: ORF36 G-loop is GRGAFG at 91–96. UniProt ATP-binding window 90–98. Bhatt et al. 2016 highlight K88–G96 as a conserved S6KB1/vPK motif in their model. No ORF36 G-loop glycine mutant was read. No nucleotide crystal.

homologNote: MSA pairs KSHV 91–107 with EBV 85–101 (EBV G-loop GRGSYG) and HSV 158–175 (HSV G-loop GGSGGYGD).

### kinv 108 — Invariant lysine K108

function: Park et al. 2000: K108Q dramatically decreases ORF36 kinase activity; autophosphorylation is on serine. UniProt records that mutagenesis. Bhatt et al. 2016: K108A abolishes S6 phosphorylation. UniProt ATP-binding residue 108.

homologNote: MSA pairs KSHV K108 with EBV K102 and HSV K176. EBV K102A/K102I and HSV-1 K176M are homolog papers (Gershburg et al. 2010; Kawaguchi et al. 2003).

### nlobe 109–180 — N-lobe body

function: No published ORF36 point mutant in 109–180 in the papers read here. Holds K108 relative to the VIa window. Bhatt et al. 2016 model covers this stretch as part of 78–369.

homologNote: MSA pairs KSHV 109–180 with EBV 103–174 and HSV 177–256. EBV E113 is the Gershburg 2010 subdomain III glutamate; the KSHV pair is E119, which has no published ORF36 mutant in this pass.

### via 181–192 — CHPK VIa cluster by MSA

function: Sequence FTGLMAAVSFLN. This window is the MSA pair of EBV 175–186, the Gershburg et al. 2010 CHPK cluster. No published ORF36 F181/L184/F190/N192 mutant was found. Confidence `predicted` until a KSHV mutagenesis paper is read.

homologNote: EBV F175A/L178A/F184A/N186A lose BGLF4 activity (Gershburg et al. 2010). That is EBV mutagenesis. HSV pair is 257–268.

### tocat 193–198 — Approach to the catalytic loop

function: No published KSHV mutant. Holds VIa relative to H199.

homologNote: MSA pairs KSHV 193–198 with EBV 187–192 and HSV 269–274.

### catloop 199–207 — Catalytic loop D201

function: UniProt F5HGH5 proton acceptor D201 (PROSITE). Bhatt et al. 2016 motif D201–I207 (DvsPDNI) in the S6KB1-based model. No published ORF36 D201 mutant was read. Park et al. 2000 established serine-kinase activity of the full-length protein, not this aspartate.

homologNote: MSA pairs KSHV D201 with EBV D195 and HSV D277.

### mg 208–224 — Approach to DFG

function: No published KSHV mutant of 208–224. Holds the catalytic loop relative to DFG225. Wang, Wang, Guo, Long, Wang & Sun 2016 mutated D225 in the neighboring DFG window for Hsp90 binding, not for kinase activity.

homologNote: MSA pairs KSHV 208–224 with EBV 202–218 and HSV 284–300. EBV Mg mutant is D219E (Chang et al. 2012); KSHV pair is D225.

### dfg 225–227 — DFG

function: Sequence at 225–227 is DFG. Wang, Wang, Guo, Long, Wang & Sun 2016: D225A and F226A reduced the Hsp90 split-luciferase signal by 35.10% and 57.19%. G227 was not mutated. The assay scored Hsp90 interaction, not kinase activity. Bhatt et al. 2016 motif L223–G227 is a computational model.

homologNote: MSA pairs KSHV D225 with EBV D219 and HSV D301. EBV local sequence is DFT204, not DFG; the EBV Mg-chelating mutant is D219E. Do not treat the KSHV D225A Hsp90 result as an EBV or HSV kinase assay.

### hsp90 215–257 — Hsp90-interaction window

function: Wang, Wang, Guo, Long, Wang & Sun 2016: deletion of ORF36 215–257 restored 22.90% of the Hsp90 split-luciferase signal. M216A, L221A, D225A, F226A, W237A, and T238A reduced that signal by 22.55%, 47.97%, 35.10%, 57.19%, 69.44%, and 49.80%. R220A and S228A did not change the signal. Sequence 215–257 is PMNPGRLVLTDFGSVALHSGSKWTNLVVTSNLGFKQHCYDFRV. The assay scored Hsp90 interaction, not kinase activity.

homologNote: MSA pairs KSHV 215–257 with EBV 209–251 and HSV 291–321. Those homolog spans are alignment maps, not published EBV or HSV Hsp90 mutants.

### clobe 228–352 — C-lobe body

function: Wang, Wang, Guo, Long, Wang & Sun 2016 mutated W237 and T238 inside this window for Hsp90 binding. No published ORF36 kinase-activity mutant of 228–352 was read. Avey et al. 2016 C-terminal construct 244–444 was dispensable for ORF45 binding; that is an interaction result, not a catalytic dispensability result. Izumiya et al. 2007: full-length vPK phosphorylates K-bZIP T111; they did not map the contact to a C-lobe residue.

homologNote: MSA pairs KSHV 228–352 with EBV 222–343 and HSV 304–432. EBV SIM-C / NES (Li et al. 2012) starts at EBV 342; do not transfer that cassette onto ORF36 353 without a KSHV paper.

### cdom 244–444 — C-terminal window dispensable for ORF45 binding

function: Avey et al. 2016: ORF36 244–444 was dispensable for the ORF45 pulldown. ORF36 1–244 bound ORF45 almost as well as full-length protein. This is an ORF45-binding result, not an NLS, SIM, or NES map.

homologNote: Do not write this KSHV ORF45 result onto BGLF4 or UL13.

### ctail 353–444 — C-terminal tail

function: AlphaFold pLDDT < 50 at 439–444. No published ORF36 NLS, SIM, or NES mutagenesis in this tail was found. Park et al. 2000 nuclear localization is full-length protein. Avey et al. 2016 named the larger window 244–444 as dispensable for ORF45 binding; that cut is the cdom segment.

homologNote: MSA pairs KSHV 353–444 with EBV 344–429 and HSV 433–518. EBV RSLKKRFK 386–393 and HSV NES 492–502 are homolog localization papers, not ORF36 maps. MSA pairs EBV 386–393 with KSHV 395–402 (YLYKANQK), which is not a basic NLS string.

## Whole-protein KSHV function

ORF36 / vPK is a nuclear serine kinase (Park et al. 2000). It activates JNK signaling (Hamza et al. 2004), binds and phosphorylates K-bZIP T111 (Izumiya et al. 2007), phosphorylates ORF59 and changes ORF59–RTA/oriLyt association (McDowell et al. 2013), induces chromosome condensation and H3 phosphorylation (Kim, Cha, Jang, Kim & Seo 2013; abstract-level for this pass), inhibits Wnt by binding β-catenin without requiring kinase activity for that block (Cha, Kang & Seo 2018), phosphorylates SAMHD1 (Zhang, Lv & Li 2019), mimics S6KB1 toward S6 (Bhatt et al. 2016), binds ORF45 (Avey et al. 2016), and binds Hsp90 through ORF36 215–257 (Wang, Wang, Guo, Long, Wang & Sun 2016). Kuny et al. 2010: Rb/lamin phosphorylation without yeast Cdk complementation.

## Gaps

- No experimental structure or ligand.
- Park 2000 full text not re-read (abstract + UniProt).
- Kim, Cha, Jang, Kim & Seo 2013 Acta Virol full text not re-read (UniProt cites chromosome condensation / H3).
- No published ORF36 NLS, SIM, or NES residue map.
- VIa on ORF36 remains an MSA pair of the EBV cluster. No ORF36 VIa mutant was read.
- D225A and F226A were scored for Hsp90 binding, not for kinase activity. No ORF36 D201 mutant was read.
- Bhatt 2016 S6KB1 model is computational; loops omitted.
- Avey 83–244 / 244–444 are pulldown constructs, not crystal domains.
- Pipeline trio JSON has HSV overlay n = 162, RMSD 1.51 Å, on BGLF4 pLDDT island 37–425.

## Citations

- Avey, Tepper, Pifer, Bahga, Williams, Gillen, Li, Ogden & Zhu 2016. Discovery of a coregulatory interaction between Kaposi's sarcoma-associated herpesvirus ORF45 and the viral protein kinase ORF36. J Virol 90:5953–5964. DOI 10.1128/jvi.00516-16. PMID 27099309.
- Bhatt, Wong, Weinberg & Host 2016. A viral kinase mimics S6 kinase to enhance cell proliferation. Proc Natl Acad Sci U S A 113:7876–7881. DOI 10.1073/pnas.1600587113.
- Cha, Kang & Seo 2018. KSHV vPK inhibits Wnt signaling via preventing interactions between β-catenin and TCF4. Biochem Biophys Res Commun 497:381–387. DOI 10.1016/j.bbrc.2018.02.089. PMID 29432739.
- Gershburg & Pagano 2008. Conserved herpesvirus protein kinases. Biochim Biophys Acta 1784:203–212. DOI 10.1016/j.bbapap.2007.08.009.
- Gershburg, Murphy, Marschall & Gershburg 2010. Key motifs in EBV-encoded protein kinase for phosphorylation activity and nuclear localization. Biochem J 431:227–235. DOI 10.1042/BJ20100558.
- Hamza, Reyes, Izumiya, Wisdom, Kung & Luciw 2004. ORF36 protein kinase of Kaposi's sarcoma herpesvirus activates the c-Jun N-terminal kinase signaling pathway. J Biol Chem 279:38325–38330. DOI 10.1074/jbc.M400964200. PMID 15247271.
- Izumiya, Izumiya, Van Geelen, Wang, Lam, Luciw & Kung 2007. Kaposi's sarcoma-associated herpesvirus-encoded protein kinase and its interaction with K-bZIP. J Virol 81:1072–1082. DOI 10.1128/JVI.01473-06. PMID 17108053.
- Kawaguchi et al. 2003. Conserved protein kinases encoded by herpesviruses and cellular protein kinase cdc2 target the same phosphorylation site in eukaryotic elongation factor 1δ. J Virol 77:2359–2368. DOI 10.1128/JVI.77.4.2359-2368.2003.
- Kim, Cha, Jang, Kim & Seo 2013. Kaposi's sarcoma-associated herpesvirus ORF36 protein induces chromosome condensation and phosphorylation of histone H3. Acta Virol 57:75–79. DOI 10.4149/av_2013_01_75. PMID 23530827.
- Kuny, Chinchilla, Culbertson & Kalejta 2010. Cyclin-dependent kinase-like function is shared by the beta- and gamma-subset of the conserved herpesvirus protein kinases. PLoS Pathog 6:e1001092. DOI 10.1371/journal.ppat.1001092.
- McDowell, Purushothaman, Rossetto, Pari & Verma 2013. Phosphorylation of Kaposi's sarcoma-associated herpesvirus processivity factor ORF59 by a viral kinase modulates its ability to associate with RTA and oriLyt. J Virol 87:8038–8052. DOI 10.1128/JVI.03460-12. PMID 23678174.
- Park, Lee, Seo, Chung & Choe 2000. Kaposi's sarcoma-associated herpesvirus (human herpesvirus-8) open reading frame 36 protein is a serine protein kinase. J Gen Virol 81:1067–1071. DOI 10.1099/0022-1317-81-4-1067. PMID 10725434.
- Wang, Wang, Guo, Long, Wang & Sun 2016. Amino acids essential for the interaction between cellular heat shock protein 90 and a Kaposi's sarcoma-associated herpesvirus-encoded protein kinase ORF36. Virol Sin 31:509–512. DOI 10.1007/s12250-016-3839-9. PMID 27838882.
- Zhang, Lv & Li 2019. Conserved herpesvirus protein kinases target SAMHD1 to facilitate virus replication. Cell Rep 28:449–459. DOI 10.1016/j.celrep.2019.04.020.
- Chang, Lee, Huang, Yang, Wang & Chen 2012. Epstein-Barr virus protein kinase BGLF4 targets the nucleus through interaction with nucleoporins. J Virol 86:8072–8085. DOI 10.1128/JVI.01058-12. PMID 22623767.
- Li, Wang, Liao, Guzzo, Matunis, Zhu & Hayward 2012. SUMO binding by the Epstein-Barr virus protein kinase BGLF4 is crucial for BGLF4 function. J Virol 86:5412–5421. DOI 10.1128/JVI.00314-12. PMID 22398289.
- Wang, Yang, Lee, Han, Tsai & Chen 2005. Detection of Epstein-Barr virus BGLF4 protein kinase in virus replication compartments and virus particles. J Gen Virol 86:3215–3225. DOI 10.1099/vir.0.81313-0. PMID 16298966.

Shared pairing citations: ViralZone tegument table https://viralzone.expasy.org/5636.
