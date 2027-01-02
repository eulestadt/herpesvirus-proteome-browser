# HSV-1 RS1 — major viral transcription factor ICP4

Literature pass for the herpesvirus proteome browser. HSV-1 papers and HSV-1 numbering only. Catalog homologs: none.

## Identity

| Field | Value |
| --- | --- |
| Virus | HSV-1, strain 17 |
| Gene | RS1 |
| UniProt | P08392 (ICP4_HHV11), 1298 aa, reviewed |
| Protein | Major viral transcription factor ICP4 / IE175 |
| Sequence source | UniProt P08392 |

UniProt FUNCTION: activates and represses Pol II transcription; binds 5'-ATCGTC-3'; recruits TFIID; required for IE-to-later transition. Homodimer (Metzler & Wilcox 1985).

## Homolog call

**none.** Catalog lists only `hsv: RS1`.

## Published domain / core cut

- Wu & Wilcox 1990: codons 262–490 are sufficient for sequence-specific DNA binding. DOI 10.1093/nar/18.3.531
- Tunnicliffe et al. 2017: DNA-binding domain crystals. PDB 5MHJ, 2.12 Å, ICP4 288–487 plus 12-mer DNA. PDB 5MHK, 2.28 Å, ICP4 258–487 plus promoter DNA. RCSB maps both to P08392. DOI 10.1093/nar/gkx419
- Wagner et al. 2012: N terminus and C terminus cooperate to activate viral genes. DOI 10.1128/jvi.00651-12
- Wagner et al. 2013: N-terminal activation domain required. DOI 10.1128/jvi.02844-12
- UniProt DNA binding 262–490; disordered stretches 1–82, 94–291, 534–554, 594–620, 718–826, 877–904.

**Recommended overlay core:** none with another virus. The only experimental globular island is the DNA-binding domain, approximately 258–490.

## Ligands

DNA in 5MHJ and 5MHK. No nucleotide ligand.

## Sections (HSV-1 RS1 numbering)

| id | HSV | title | confidence |
| --- | --- | --- | --- |
| nact | 1–251 | N-terminal activation region | literature |
| dbd | 262–490 | DNA-binding domain | literature |
| xtal | 288–487 | 5MHJ crystal window (nested) | literature |
| mid | 491–1190 | Central body after the DBD | predicted |
| ctail | 1191–1298 | C-terminal tail after the central body | predicted |

Wagner et al. 2012: N terminus and C terminus cooperate to activate viral gene expression. This pass did not remap a single published C-terminal residue boundary onto P08392, so 1191–1298 is a quiet tail cut, not a literature domain edge.

### nact 1–251 — N-terminal activation region

function: Wagner et al. 2013: the N-terminal activation domain is required for viral gene expression. UniProt: N-terminal and C-terminal domains are required for transcriptional activation. Residues 1–82 and 94–291 are UniProt disordered.

homologNote: No catalog homolog. EBV BRLF1 and KSHV ORF50 are RTA-family activators, not ICP4 homologs, and are not overlaid.

### dbd 262–490 — DNA-binding domain

function: Wu & Wilcox 1990: 262–490 sufficient for sequence-specific DNA binding. Tunnicliffe et al. 2017: ICP4 forms a DNA recognition complex; 5MHJ lacks an intrinsically disordered insert; 5MHK includes promoter DNA from the ICP4 gene. UniProt DNA binding 262–490.

homologNote: No catalog homolog.

### Whole-protein HSV-1 function

ICP4 is the major HSV-1 transcription factor. It dimerizes (Metzler 1985), binds DNA (Wu 1990; Tunnicliffe 2017), contacts TFIIB and TFIID (Smith et al. 1993; Carrozza & DeLuca 1996), interacts with ICP27 (Panagiotidis 1997), and stabilizes TBP on viral promoters (Sampath 2008; Zabierowski 2008).

## Gaps

- No full-length ICP4 structure; N and C termini are largely disordered.
- C-terminal activation boundary was not remapped to a single published residue cut in this pass.
- Catalog has no homolog.

## Citations

- Carrozza & DeLuca 1996. Mol Cell Biol 16:3085–3093. DOI 10.1128/mcb.16.6.3085
- McGeoch, Dolan, Donald & Brauer 1986. Nucleic Acids Res 14:1727–1745. DOI 10.1093/nar/14.4.1727
- Metzler & Wilcox 1985. J Virol 55:329–337. DOI 10.1128/jvi.55.2.329-337.1985
- Panagiotidis, Lium & Silverstein 1997. J Virol 71:1547–1557. DOI 10.1128/jvi.71.2.1547-1557.1997
- Sampath & DeLuca 2008. J Virol 82:2339–2349. DOI 10.1128/jvi.02459-07
- Smith et al. 1993. J Virol 67:4676–4687. DOI 10.1128/jvi.67.8.4676-4687.1993
- Tunnicliffe et al. 2017. Nucleic Acids Res 45:8064–8078. DOI 10.1093/nar/gkx419. PDB 5MHJ, 5MHK.
- Wagner et al. 2012. J Virol 86:6862–6874. DOI 10.1128/jvi.00651-12
- Wagner, Bayer & DeLuca 2013. J Virol 87:1010–1018. DOI 10.1128/jvi.02844-12
- Wagner & DeLuca 2013. PLoS One 8:e78242. DOI 10.1371/journal.pone.0078242
- Wu & Wilcox 1990. Nucleic Acids Res 18:531–538. DOI 10.1093/nar/18.3.531
- Zabierowski & DeLuca 2008. J Virol 82:3546–3554. DOI 10.1128/jvi.02560-07

PDB DOIs: 10.2210/pdb5MHJ/pdb; 10.2210/pdb5MHK/pdb.
