# KSHV ORF53 literature annotation

Priority chain: KSHV GK18 ORF53 / gN, UniProt F5HFQ0, 110 aa (sequence version 1).
Homologs: EBV B95-8 BLRF1, UniProt P03196, 102 aa; HSV-1 strain 17 UL49.5, UniProt O09800, 91 aa.
This file is KSHV-priority. EBV and HSV-1 results stay in homolog notes.
Overlay PDBs were not edited.

## Homolog call

Same glycoprotein N set as BLRF1.md. Catalog edge: UniProt recommended name identity. Zmasek 2019 Glycoprotein N_BG.BG = BLRF1 / ORF53; HSV-1 UL49A is a separate SOG.

MSA: KSHV–EBV 42.1% id / 64.2% sim, n=95; KSHV–HSV-1 21.5% id / 34.2% sim, n=79.

Akewushola & Chandran 2005: ORF53 gN, 110 aa, virion peptide 103–110 FVDEVVHA. DOI 10.1128/jvi.79.2.800-811.2005.

## Domain / core cut

No experimental structure. RCSB search for F5HFQ0 returned no entry. Fit is null.

UniProt F5HFQ0:

- Signal 1–17; chain 18–110; virion surface 18–80; TM 81–101; intravirion 102–110
- Disordered 28–51
- Disulfide 63–63 interchain with gM (HAMAP)
- PTM: N-glycosylated; O-glycosylated by similarity

Published observations:

- Koyano et al. 2003: gN8 is N-glycosylated (tunicamycin, Endo H, PNGase F; O-glycosidase did not shift the mass). gN8 complexes with gM8. gN8 is required for functional processing of gM8. Coexpression inhibits cell fusion. DOI 10.1099/vir.0.18941-0.
- Akewushola 2005: gN peptide in virions.
- Arias et al. 2014: ORF53 late gene, 48–72 h. DOI 10.1371/journal.ppat.1003847.
- Golas, Park & Wong 2025: RRV gN is required for infectivity; KSHV gN can restore RRV; RRV gN in a KSHV BAC impaired KSHV assembly. DOI 10.1128/jvi.01922-24.

No published KSHV ORF53 point mutant was found.

## Ligands

None.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–17 | Signal peptide | uniprot |
| ecto | 18–80 | Virion-surface ectodomain | uniprot |
| disorder | 28–51 | Disordered ectodomain stretch | uniprot |
| cys63 | 63 | Cys63, predicted disulfide with gM | uniprot |
| tm | 81–101 | Transmembrane helix | uniprot |
| ctail | 102–110 | Cytoplasmic tail | uniprot |
| pep103 | 103–110 | Virion peptide FVDEVVHA | literature |

### cys63 and ecto

function: Koyano et al. 2003: N-glycosylated gN8 required for gM8 processing. UniProt Cys63 is HAMAP. No published KSHV Cys63 mutant was found. No published structure was found.

homologNote: EBV gN is sialylated and processed to 15 kDa with gM (Lake 1998). HSV-1 Cys46 is Striebinger 2016.

### pep103 103–110

function: Akewushola 2005 virion peptide. Mass-spectrometry confirmation of incorporation, not a functional motif.

homologNote: none mapped here.

### tm and ctail

function: UniProt topology. No published KSHV mutant or structure was found.

homologNote: HSV-1 NMR covers the UL49.5 N-terminus, not ORF53.

## Whole-protein KSHV function

Koyano 2003 and Akewushola 2005 establish KSHV gN as an N-glycosylated virion partner of gM. Residue-level cuts are sparse.

## Gaps

- No experimental structure.
- No published point mutant.
- Literature is too thin for experimental section cuts beyond the virion peptide and glycosylation call.

## Citations

- Akewushola & Chandran 2005. DOI 10.1128/jvi.79.2.800-811.2005. PMID 15613308.
- Arias et al. 2014. DOI 10.1371/journal.ppat.1003847. PMID 24453964.
- Golas, Park & Wong 2025. DOI 10.1128/jvi.01922-24. PMID 39998253.
- Koyano et al. 2003. DOI 10.1099/vir.0.18941-0. PMID 12771417.
- Lake et al. 1998. DOI 10.1128/jvi.72.7.5559-5564.1998. PMID 9621013.
- Striebinger et al. 2016. DOI 10.3390/v8030083. PMID 26999189.
- Zmasek et al. 2019. DOI 10.1016/j.virol.2019.01.005. PMID 30660046.
