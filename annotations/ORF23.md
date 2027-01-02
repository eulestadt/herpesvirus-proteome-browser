# KSHV ORF23 — late-gene associated ORF34 partner

Priority chain: KSHV GK18 ORF23, UniProt F5HIM6, 404 aa.
Homolog call: **none**. Catalog `homologs` lists only `kshv: ORF23`.
Annotation confidence for this pass: `literature` for the interaction claims and for the nested Nabiee et al. 2020 virion peptides; the full-chain row remains `predicted`.

Numbering: F5HIM6 / GK18.

## Homolog call

**none.**

| Virus | Gene | UniProt | Strain | Length | Overlay |
| --- | --- | --- | --- | --- | --- |
| KSHV | ORF23 | F5HIM6 | GK18 | 404 | single chain |
| EBV | — | — | — | — | no homolog |
| HSV-1 | — | — | — | — | no homolog |

Analog notes, not homolog edges: EBV BTRF1 and MHV-68 ORF23. Nishimura et al. 2017 note that MHV-68 ORF23 is dispensable for virus production. Catalog does not list those edges.

Current trio JSON `ORF23.json`: pipeline `fit.core` `[58, 149]` with note “No shared globular core — models are not overlaid.” Live table has parent `chain` 1–404 `predicted` and nine nested Nabiee et al. 2020 literature peptide rows. Overlay PDBs were not edited.

## Published domain / core cut

No published experimental domain boundary was read. Overlay core: none. `hasCore` stays false.

- Davis et al. 2015: KSHV-host interactome; Nishimura et al. 2017 cite this paper for ORF23 binding to PP1A.
- Nishimura et al. 2017: ORF23 binds ORF34; ORF23 localizes to nucleus, cytosol, and ER/Golgi-like organelles; only a small nuclear fraction co-localizes with ORF34. The paper states that KSHV ORF23 function is currently unknown and proposes, without a direct RNAPII dephosphorylation assay, that ORF23–PP1A might recruit phosphatase to the late-gene complex.
- UniProt F5HIM6: function “plays a role in the expression of late genes,” evidence Nishimura 2017. Similarity: lymphocryptovirus BTRF1 family.

A canonical RVxF PP1-docking motif was not found on F5HIM6 in this pass. Do not paste the EBV BTRF1 RVR motif onto KSHV ORF23.

## Ligands

No experimental ORF23 complex was found.

## Sections (KSHV ORF23 numbering, F5HIM6)

| id | KSHV | title | confidence |
| --- | --- | --- | --- |
| chain | 1–404 | Full chain; nested virion peptides | predicted |
| nab30 | 30–67 | Nabiee virion peptide 30–67 | literature |
| nab193 | 193–215 | Nabiee virion peptide 193–215 | literature |
| nab225 | 225–251 | Nabiee virion peptide 225–251 | literature |
| nab269 | 269–291 | Nabiee virion peptide 269–291 | literature |
| nab356 | 356–389 | Nabiee virion peptide 356–389 | literature |
| nab354 | 354–360 | Nabiee virion peptide 354–360 | literature |
| nab103 | 103–124 | Nabiee virion peptide 103–124 | literature |
| nab169 | 169–190 | Nabiee virion peptide 169–190 | literature |
| nab325 | 325–338 | Nabiee virion peptide 325–338 | literature |

### chain 1–404 — Full chain; nested virion peptides

function: Nishimura et al. 2017 detect ORF23–ORF34 binding and leave ORF23 function unresolved. Davis et al. 2015 supply the PP1A interaction cited by Nishimura. Nabiee et al. 2020 print catalog-matching peptides nested below. Those windows are virion-detection prints, not functional domain mutants. Live `fit.core` is 58–149. Models are not overlaid.

homologNote: No homolog window. Confidence `predicted`.

### Nested Nabiee et al. 2020 peptides

Nabiee et al. 2020 used iSLK / BAC16 virions. Each printed sequence matches catalog F5HIM6. These windows are virion-detection prints, not functional domain mutants. DOI 10.3390/v12121382.

- nab30 30–67 `SPAVAAMVGVSNPEVPMPLLFEKFGTPDSSTLPLYAAR`
- nab103 103–124 `HSKPVVRGHEFEDTQILPECRL`
- nab169 169–190 `DPESPLPRHPITPRAGQTRSIL`
- nab193 193–215 `NIAQVCERDIVSLNTDNEAASMF`
- nab225 225–251 `LGESPVCDFNTVTIMERANNSITFLPK`
- nab269 269–291 `SMGLENIVSCFSSLYGAELAPAK`
- nab325 325–338 `REPIRQPPDCSKVL`
- nab354 354–360 `RQSAAWL`
- nab356 356–389 `SAAWLGAGVVELICDGNPLSEVLGFLAKYMPIQK`

## Whole-protein KSHV function

ORF23 is a KSHV protein that binds ORF34 and PP1A (Davis et al. 2015; Nishimura et al. 2017). A required role in KSHV late transcription has not been shown by an ORF23-null virus in the papers read here. Zhu et al. 2005 list ORF23 among virion proteins in the tegument discussion of that study; Nabiee et al. 2020 recover ORF23 inside the virion envelope after trypsin treatment of intact particles.

## Gaps

- Thin functional literature. No KSHV ORF23-null phenotype was read.
- No residue map of the ORF34 or PP1A interfaces.
- No experimental structure.
- Pipeline `fit.core` is `[58, 149]`. Models are not overlaid.
- Pipeline `fit.core` is `[58, 149]`. Models are not overlaid. Live `ORF23.json` already carries the nested Nabiee peptide rows listed above.

## Citations

- Davis et al. 2015. Global mapping of herpesvirus-host protein complexes reveals a transcription strategy for late genes. Mol Cell 57:349–360. DOI 10.1016/j.molcel.2014.11.026. PMID 25544563.
- Nabiee et al. 2020. An update of the virion proteome of Kaposi sarcoma-associated herpesvirus. Viruses 12:1382. DOI 10.3390/v12121382.
- Nishimura et al. 2017. Kaposi's sarcoma-associated herpesvirus ORF34 is essential for late gene expression and virus production. Sci Rep 7:329. DOI 10.1038/s41598-017-00401-7. PMID 28336944.
- Zhu et al. 2005. Virion proteins of Kaposi's sarcoma-associated herpesvirus. J Virol 79:800–811. DOI 10.1128/jvi.79.2.800-811.2005.
