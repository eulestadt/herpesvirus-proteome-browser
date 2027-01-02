# KSHV ORF69 — nuclear egress protein 1

Literature pass for the herpesvirus proteome browser. KSHV papers and KSHV numbering.

## Identity

| Field | Value |
| --- | --- |
| Virus | KSHV, strain GK18 |
| Gene | ORF69 |
| UniProt | F5H982, 302 aa, reviewed |
| Protein | Nuclear egress protein 1 |
| Sequence source | UniProt F5H982 |

UniProt FUNCTION: nuclear egress with ORF67. Zinc finger CCCH 102–227. Disordered 1–22. No PDB on F5H982.

## Homolog call

Catalog homologs: EBV BFLF2 and HSV-1 UL31. MSA: ORF69 vs BFLF2 41.5% id / 58.5% sim, n=284; ORF69 vs UL31 22.7% id / 42.0% sim, n=269.

## Published domain / core cut

Luitweiler et al. 2013: ORF69 is a potent nuclear-rim targeting factor for the KSHV NEC; ORF69 and ORF67 interact. DOI 10.1128/jvi.03418-12. The paper cloned BAC36 and printed Δ90–94, Δ99–102, Δ187–192, and arginine mutants R17, R21, R24, R25, R17–25, and R21–39. Catalog 90–94 LPLDL; 99–102 PGRC; 187–192 QPGLLY; 17–25 RSGPRDIRR.

Calkwood Calderon-Zavala et al. 2026, DOI 10.1371/journal.ppat.1014793, used BAC16 and replaced ORF69 Ser7 and His8 with stop codons. Catalog 7–8 SH.

MHV-68 ORF69 numbers, EBV BFLF2 cuts, and HSV-1 UL31 cuts were not copied onto ORF69.

No KSHV ORF69 crystal is on UniProt. EBV NEC crystal is 7T7I; HSV-1 NEC crystal is 4ZXS. Those are homolog structures.

**Recommended overlay core:** the globular NEC1 body after the disordered N-terminus. Current EBV-priority fit uses BFLF2 77–318. This pass does not rewrite JSON.

## Ligands

None on a KSHV ORF69 structure.

## Sections (KSHV ORF69 numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| nterm | 1–22 | N-terminal disordered stretch | uniprot |
| zf | 102–227 | CCCH zinc finger | uniprot |
| body | 23–302 | Body after the N-terminal stretch | predicted |
| d9094 | 90–94 | Δ90–94 deletion | literature |
| d99102 | 99–102 | Δ99–102 deletion | literature |
| d187192 | 187–192 | Δ187–192 deletion | literature |
| r17 | 17 | R17 nuclear-localization arginine | literature |
| r21 | 21 | R21 nuclear-localization arginine | literature |
| r24 | 24 | R24 nuclear-localization arginine | literature |
| r25 | 25 | R25 nuclear-localization arginine | literature |
| r1725 | 17–25 | R17–25 arginine window | literature |
| r2139 | 21–39 | R21–39 arginine window | literature |
| stop7 | 7 | Stop at Ser7 | literature |
| stop8 | 8 | Stop at His8 | literature |

Zinc-finger bounds are HAMAP. Confidence `uniprot`.

## Gaps

- No ORF69 structure.
- MHV-68 ORF69, EBV BFLF2, and HSV-1 UL31 cuts were not copied onto ORF69.
- HSV overlay n = 165, RMSD 1.38 Å on the current BFLF2 fit.

## Citations

- Calkwood Calderon-Zavala et al. 2026. PLoS Pathog 22:e1014793. DOI 10.1371/journal.ppat.1014793.
- Farina et al. 2013. Virus Res 175:143–150. DOI 10.1016/j.virusres.2013.04.001. ORF67 partner paper.
- Luitweiler et al. 2013. J Virol 87:3915–3929. DOI 10.1128/jvi.03418-12
- Thorsen et al. 2022. DOI 10.1371/journal.ppat.1010623. EBV comparator only.
- Bigalke & Heldwein 2015. DOI 10.15252/embj.201592359. HSV comparator only.
