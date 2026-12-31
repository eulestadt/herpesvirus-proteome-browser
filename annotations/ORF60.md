# KSHV ORF60 literature annotation

Priority chain: KSHV GK18 ORF60, UniProt F5HAW0, 305 aa.
Homologs: EBV B95-8 BaRF1, UniProt P0CAP6, 302 aa; HSV-1 strain 17 UL40, UniProt P10224, 340 aa.
This file is KSHV-priority.

## Homolog call

Same RNR small-subunit set as BaRF1.md. ICTV Table 2 names ORF60 as gammaherpesvirus RNR subunit 2. Gibson 1984 is the EBV–HSV homology paper. Wang et al. 2010 treat ORF60 as the KSHV RNR small-subunit gene. DOI 10.1099/jgv.0.001673; DOI 10.1093/nar/12.12.5087; DOI 10.1016/j.virol.2009.11.031.

MSA identity / similarity:

- KSHV–EBV: 57.3% id / 73.8% sim, n=302
- KSHV–HSV-1: 37.0% id / 56.1% sim, n=305

## Domain / core cut

No deposited ORF60 structure. RCSB search for F5HAW0 returned no hits. Gurmu, Dahlroth, Haas et al. 2010 reported ORF60 crystals diffracting to 2.0 Å and did not deposit a released model in the RCSB search done here. DOI 10.1107/S1744309110016052. Crystallization is not a coordinate set.

UniProt F5HAW0: Fe cation; active site 101; binding sites 64, 94, 97, 157, 191, 194; transmembrane helix 150–170. No paper read here supports a transmembrane assignment.

Recommended overlay core if KSHV is priority: ORF60 3–279, the AlphaFold pLDDT ≥ 70 island on the KSHV model in this repo, labeled pLDDT island.

## Ligands

None.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| ntip | 1–2 | N-terminal tip | predicted |
| body | 3–100 | Core before Tyr101 | predicted |
| y101 | 101 | Tyr101, UniProt active site | uniprot |
| mid | 102–279 | Core after Tyr101 | predicted |
| ctail | 280–305 | C-terminal tail | predicted |

function: UniProt lists Tyr101 as the active site. Sequence at 101 is Y. Wang et al. 2010 measured ORF60 transcription, not enzyme chemistry. No KSHV radical spectroscopy paper was read.

homologNote: MSA pairs KSHV Tyr101 with EBV Tyr98 and HSV Tyr131. Filatov et al. 1992 C-terminal GAVVNDL result is HSV. ORF60 ends CVTDDL.

## Gaps

- Gurmu 2010 crystals have no released RCSB model in this search.
- No ORF60 enzyme paper with residue mutants was read.
- UniProt transmembrane 150–170 is unsupported by the papers read here.

## Citations

- Filatov et al. 1992. DOI 10.1016/S0021-9258(19)49608-7. HSV comparator only.
- Gatherer et al. 2021. DOI 10.1099/jgv.0.001673.
- Gibson et al. 1984. DOI 10.1093/nar/12.12.5087.
- Gurmu, Dahlroth, Haas, Nordlund & Erlandsen 2010. Acta Crystallogr Sect F 66:734–737. DOI 10.1107/S1744309110016052. Crystallization only.
- Wang, Chen & Chen 2010. DOI 10.1016/j.virol.2009.11.031.
