# KSHV ORF67 — nuclear egress protein 2

Literature pass for the herpesvirus proteome browser. KSHV papers and KSHV numbering. Do not confuse ORF67 with ORF67A, the terminase subunit.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV, strain GK18 |
| Gene | ORF67 |
| UniProt | F5HA27, 271 aa, reviewed |
| Protein | Nuclear egress protein 2 |
| Sequence source | UniProt F5HA27 |

UniProt: NEC2 partner of ORF69. HAMAP topology: perinuclear 1–249; TM 250–267; nuclear 268–271. No PDB on F5HA27.

## Homolog call

Catalog homologs: EBV BFRF1 and HSV-1 UL34. MSA: ORF67 vs BFRF1 40.7% id / 59.7% sim, n=263; ORF67 vs UL34 25.0% id / 40.6% sim, n=212.

## Published domain / core cut

- Luitweiler et al. 2013: ORF67/ORF69 NEC interactions. DOI 10.1128/jvi.03418-12. The paper printed Δ61–65, Δ88–93, Δ128–132, Δ166–170, T240, and T264. T240 and T264 terminate after residues 239 and 263. Catalog 61–65 EFVYK; 88–93 GLSTTL; 128–132 GQDDF; 166–170 QFLVV; residue 240 is L and 264 is G.
- Farina et al. 2013: ORF67 localizes on the nuclear membrane and alters emerin distribution. DOI 10.1016/j.virusres.2013.04.001
- Calkwood Calderon-Zavala et al. 2026, DOI 10.1371/journal.ppat.1014793, replaced ORF67 Gln22 and Ser23 with stop codons. Catalog 22–23 QS.
- MHV-68, EBV BFRF1, and HSV-1 UL34 cuts were not copied onto ORF67.

No KSHV ORF67 crystal. Homolog crystals: EBV 7T7I (BFRF1 1–195) and HSV-1 4ZXS (UL34 15–185).

**Recommended overlay core:** the soluble NEC2 domain before the TM helix. Current EBV-priority fit uses BFRF1 1–194. This pass does not rewrite JSON.

## Ligands

None.

## Sections (KSHV ORF67 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| lumen | 1–249 | Perinuclear / soluble domain | uniprot |
| tm | 250–267 | Transmembrane helix | uniprot |
| ctail | 268–271 | Nuclear tail | uniprot |
| d6165 | 61–65 | Δ61–65 deletion | literature |
| d8893 | 88–93 | Δ88–93 deletion | literature |
| d128132 | 128–132 | Δ128–132 deletion | literature |
| d166170 | 166–170 | Δ166–170 deletion | literature |
| t240 | 240 | T240 truncation before the TM helix | literature |
| t264 | 264 | T264 truncation after the TM helix | literature |
| stop22 | 22 | Stop at Gln22 | literature |
| stop23 | 23 | Stop at Ser23 | literature |

## Gaps

- No ORF67 structure.
- TM bounds are HAMAP.
- Distinct from ORF67A.

## Citations

- Calkwood Calderon-Zavala et al. 2026. PLoS Pathog 22:e1014793. DOI 10.1371/journal.ppat.1014793.
- Farina et al. 2013. Virus Res 175:143–150. DOI 10.1016/j.virusres.2013.04.001
- Luitweiler et al. 2013. J Virol 87:3915–3929. DOI 10.1128/jvi.03418-12
- Thorsen et al. 2022. DOI 10.1371/journal.ppat.1010623. EBV comparator only.
- Bigalke & Heldwein 2015. DOI 10.15252/embj.201592359. HSV comparator only.
