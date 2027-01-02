# KSHV ORF47 / gL literature annotation

Priority chain: KSHV GK18 ORF47 / envelope glycoprotein L, UniProt F5HDB7, 167 aa.
Homologs: EBV BKRF2 P03212; HSV-1 UL1 P10185.
This file is KSHV-priority. EBV gL results stay in homolog notes.

## Homolog call

Same gL set as BKRF2.md. ViralZone glycoprotein table: UL1 · BKRF2 · ORF47.

MSA: KSHV–EBV 28.3% id / 48.8% sim, n=127; KSHV–HSV 20.9% id / 31.8% sim, n=129.

## Domain / core cut

UniProt F5HDB7: signal 1–20; chain 21–167; gH interaction 18–131; disordered 142–167.

- Light et al. 2021: KSHV gH/gL–EphA2 crystal 7B7N, 2.69 Å. The final map displayed clear electron density for gL residues **21–128**. About 40 gL residues at the C terminus were not resolved. The gL N terminus contained Arg and Ser carried over from the expression vector. Ligands CL, NA, NAG. DOI 10.1371/journal.pbio.3001392
- Measured 7B7N chain L author Cα: 19–128, 110 residues, no gaps. Author 19–20 are vector Arg-Ser. Author 21–128 match catalog F5HDB7 except deposited **C58S**.
- Wan et al. 2026: KSHV gH/gL–Fab cryo-EM 9Z3Q. DOI 10.1371/journal.ppat.1013772
- Measured 9Z3Q chain F author Cα: 19–130, 112 residues, no gaps. Author 21–130 match catalog F5HDB7. Residues 129–130 are a measured extra, not a longer Light paper cut.

Current EBV-priority fit is unchanged. EBV BKRF2 3PHF 24–131 is not pasted onto ORF47. HSV-2 3M1C is not copied onto UL1.

## Ligands

NAG on 7B7N is an experimental glycan. CL and NA are ions. EphA2 and Fabs are protein partners. Do not seat 7B7N on EBV gL as an EBV crystal.

## Sections (KSHV numbering)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| signal | 1–20 | Signal peptide | uniprot |
| light | 21–128 | Light et al. 2021 gL map | literature |
| wan | 129–130 | 9Z3Q measured extra | literature |
| outside | 131–167 | Outside the Light and 9Z3Q maps | uniprot |
| light2130 | 21–30 | Light 2021 N-terminal segment 21–30 | literature |
| c26c74 | 26–74 | Light 2021 disulfide C26–C74 | literature |
| c27c54 | 27–54 | Light 2021 disulfide C27–C54 | literature |
| q30n | 30 | Light 2021 Q30N | literature |
| d68n | 68 | Light 2021 D68N | literature |
| gl_d135 | 135–164 | Großkopf 2018 gLΔ135–164 | literature |

function light: Light et al. 2021 gL 21–128. 7B7N deposit differs at C58S. Nested literature rows light2130, c26c74, c27c54, q30n, and d68n sit under this covering map.

function wan: 9Z3Q measured Cα include 129–130. Not a longer Light paper cut.

function outside: 131–167 sit outside both maps. UniProt disordered 142–167. Nested literature row gl_d135 records Großkopf et al. 2018 gLΔ135–164. This outside row stays uniprot.

homologNote: EBV gH/gL crystal is 3PHF (Matsuura 2010). EBV EphA2 complex is 7CZE (Su 2020). Those are EBV structures. Do not paste EBV 3PHF 24–131 onto ORF47.

This table is written to `segmentsByPriority.kshv` on `BKRF2.json`.

## Gaps

- Current overlay fit is unchanged.
- HSV-1 UL1 has no strain 17 structure.
- Residues 129–167 stay outside the Light map. 9Z3Q models through 130.
- 7B7N deposit differs from catalog F5HDB7 at C58S.

## Citations

- Light et al. 2021. PLoS Biol. DOI 10.1371/journal.pbio.3001392. PDB 7B7N.
- Großkopf et al. 2018. PLoS Pathog. DOI 10.1371/journal.ppat.1006912.
- Wan et al. 2026. PLoS Pathog. DOI 10.1371/journal.ppat.1013772. PDB 9Z3Q.
- EBV papers: BKRF2.md.
