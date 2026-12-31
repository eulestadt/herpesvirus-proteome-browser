export type Citation = {
  id: string;
  /** Longer patterns first so “Wu, Hsu & Chen 2005” wins over “Wu 2005”. */
  patterns: string[];
  full: string;
  doi: string;
};

export const CITATIONS: Citation[] = [
  {
    id: "wu-hsu-chen-2005",
    patterns: ["Wu, Hsu & Chen 2005", "Wu, Hsu and Chen 2005", "Wu 2005"],
    full: "Wu CC, Hsu TY, Chen JY. Characterization of three essential residues in the conserved ATP-binding region of Epstein-Barr virus thymidine kinase. Biochemistry. 2005;44:4785–4793.",
    doi: "10.1021/bi0484872",
  },
  {
    id: "wu-2004",
    patterns: ["Wu 2004", "Hsu/Wu"],
    full: "Wu CC, Chen MC, Chang YR, Hsu TY, Chen JY. Identification and characterization of the conserved nucleoside-binding sites in the Epstein-Barr virus thymidine kinase. Biochem J. 2004;379:795–803.",
    doi: "10.1042/bj20031832",
  },
  {
    id: "gustafson-1998",
    patterns: ["Gustafson 1998"],
    full: "Gustafson EA, Chillemi AC, Sage DR, Fingeroth JD. The Epstein-Barr virus thymidine kinase does not phosphorylate ganciclovir or acyclovir and demonstrates a narrow substrate specificity compared to the herpes simplex virus type 1 thymidine kinase. Antimicrob Agents Chemother. 1998;42:2923–2931.",
    doi: "10.1128/AAC.42.11.2923",
  },
  {
    id: "gill-2007",
    patterns: ["Gill 2007"],
    full: "Gill MB, Kutok JL, Fingeroth JD. Epstein-Barr virus thymidine kinase is a centrosomal resident precisely localized to the periphery of centrioles. J Virol. 2007;81:6523–6535.",
    doi: "10.1128/JVI.00147-07",
  },
  {
    id: "gill-2005",
    patterns: ["Gill 2005"],
    full: "Gill MB, Murphy JE, Fingeroth JD. Functional divergence of Kaposi’s sarcoma-associated herpesvirus and related gamma-2 herpesvirus thymidine kinases: novel cytoplasmic phosphoproteins that alter cellular morphology and disrupt adhesion. J Virol. 2005;79:14647–14659.",
    doi: "10.1128/JVI.79.23.14647-14659.2005",
  },
  {
    id: "gill-2015",
    patterns: ["Gill 2015"],
    full: "Gill MB, Turner R, Stevenson PG, Way M. KSHV-TK is a tyrosine kinase that disrupts focal adhesions and induces Rho-mediated cell contraction. EMBO J. 2015;34:448–465.",
    doi: "10.15252/embj.201490358",
  },
  {
    id: "wild-1997",
    patterns: [
      "Wild et al. 1997",
      "Wild 1997",
      "Wild/Schulz",
      "the 1997 paper",
      "1VTK",
    ],
    full: "Wild K, Bohner T, Folkers G, Schulz GE. The structures of thymidine kinase from herpes simplex virus type 1 in complex with substrates and a substrate analogue. Protein Sci. 1997;6:2097–2106.",
    doi: "10.1002/pro.5560061005",
  },
  {
    id: "wild-1995",
    patterns: ["Wild et al. 1995", "Wild et al 1995", "Wild 1995"],
    full: "Wild K, Bohner T, Aubry A, Folkers G, Schulz GE. The three-dimensional structure of thymidine kinase from herpes simplex virus type 1. FEBS Lett. 1995;368:289–292.",
    doi: "10.1016/0014-5793(95)00680-8",
  },
  {
    id: "champness-1998",
    patterns: ["Champness/Sanderson", "Champness et al.", "1KIM"],
    full: "Champness JN, Bennett MS, Wien F, Visse R, Summers WC, Herdewijn P, de Clercq E, Ostrowski T, Jarvest RL, Sanderson MR. Exploring the active site of herpes simplex virus type-1 thymidine kinase by X-ray crystallography of complexes with aciclovir and other ligands. Proteins. 1998;32:350–361.",
    doi: "10.1002/(SICI)1097-0134(19980815)32:3<350::AID-PROT10>3.0.CO;2-8",
  },
  {
    id: "balasubramaniam-1990",
    patterns: ["Balasubramaniam 1990"],
    full: "Balasubramaniam NK, Veerisetty V, Gentry GA. Herpesviral deoxythymidine kinases contain a site analogous to the phosphoryl-binding arginine-rich region of porcine adenylate kinase; comparison of secondary structure predictions and conservation. J Gen Virol. 1990;71:2979–2987.",
    doi: "10.1099/0022-1317-71-12-2979",
  },
  {
    id: "degreve-1998",
    patterns: ["Degreve 1998", "Degrève 1998"],
    full: "Degrève B, Johansson M, De Clercq E, Karlsson A, Balzarini J. Differential intracellular compartmentalization of herpetic thymidine kinases (TKs) in TK gene-transfected tumor cells: molecular characterization of the nuclear localization signal of herpes simplex virus type 1 TK. J Virol. 1998;72:9535–9543.",
    doi: "10.1128/JVI.72.12.9535-9543.1998",
  },
  {
    id: "gershburg-2010",
    patterns: ["Gershburg, Murphy, Marschall & Gershburg 2010", "Gershburg et al. 2010", "Gershburg 2010"],
    full: "Gershburg S, Murphy L, Marschall M, Gershburg E. Key motifs in EBV (Epstein-Barr virus)-encoded protein kinase for phosphorylation activity and nuclear localization. Biochem J. 2010;431:227–235.",
    doi: "10.1042/BJ20100558",
  },
  {
    id: "chang-2012",
    patterns: ["Chang, Lee, Huang, Yang, Wang & Chen 2012", "Chang et al. 2012", "Chang 2012"],
    full: "Chang CW, Lee CP, Huang YH, Yang PW, Wang JT, Chen MR. Epstein-Barr virus protein kinase BGLF4 targets the nucleus through interaction with nucleoporins. J Virol. 2012;86:8072–8085.",
    doi: "10.1128/JVI.01058-12",
  },
  {
    id: "wang-2005-bglf4",
    patterns: ["Wang, Yang, Lee, Han, Tsai & Chen 2005", "Wang et al. 2005", "Wang 2005"],
    full: "Wang JT, Yang PW, Lee CP, Han CH, Tsai CH, Chen MR. Detection of Epstein-Barr virus BGLF4 protein kinase in virus replication compartments and virus particles. J Gen Virol. 2005;86:3215–3225.",
    doi: "10.1099/vir.0.81313-0",
  },
  {
    id: "li-2012",
    patterns: ["Li, Wang, Liao, Guzzo, Matunis, Zhu & Hayward 2012", "Li et al. 2012", "Li 2012"],
    full: "Li R, Wang L, Liao G, Guzzo CM, Matunis MJ, Zhu H, Hayward SD. SUMO binding by the Epstein-Barr virus protein kinase BGLF4 is crucial for BGLF4 function. J Virol. 2012;86:5412–5421.",
    doi: "10.1128/JVI.00314-12",
  },
  {
    id: "gershburg-2004",
    patterns: ["Gershburg, Marschall, Hong & Pagano 2004", "Gershburg et al. 2004", "Gershburg 2004"],
    full: "Gershburg E, Marschall M, Hong K, Pagano JS. Expression and localization of the Epstein-Barr virus-encoded protein kinase. J Virol. 2004;78:12140–12146.",
    doi: "10.1128/jvi.78.22.12140-12146.2004",
  },
  {
    id: "kuny-2010",
    patterns: ["Kuny, Chinchilla, Culbertson & Kalejta 2010", "Kuny et al. 2010", "Kuny 2010"],
    full: "Kuny CV, Chinchilla K, Culbertson MR, Kalejta RF. Cyclin-dependent kinase-like function is shared by the beta- and gamma-subset of the conserved herpesvirus protein kinases. PLoS Pathog. 2010;6:e1001092.",
    doi: "10.1371/journal.ppat.1001092",
  },
  {
    id: "funk-2019",
    patterns: ["Funk et al. 2019", "Funk 2019"],
    full: "Funk C, Raschbichler V, Lieber D, Wetschky J, Arnold EK, Leimser J, Biggel M, Friedel CC, Ruzsics Z, Bailer SM. Comprehensive analysis of nuclear export of herpes simplex virus type 1 tegument proteins and their Epstein-Barr virus orthologs. Traffic. 2019;20:152–167.",
    doi: "10.1111/tra.12627",
  },
  {
    id: "bochkarev-1995",
    patterns: ["Bochkarev et al. 1995", "Bochkarev 1995"],
    full: "Bochkarev A, Barwell JA, Pfuetzner RA, Furey W Jr, Edwards AM, Frappier L. Crystal structure of the DNA-binding domain of the Epstein-Barr virus origin-binding protein EBNA1. Cell. 1995;83:39–46.",
    doi: "10.1016/0092-8674(95)90232-5",
  },
  {
    id: "bochkarev-1996",
    patterns: ["Bochkarev et al. 1996", "Bochkarev 1996", "Bochkarev et al. 1995/1996"],
    full: "Bochkarev A, Barwell JA, Pfuetzner RA, Bochkareva E, Frappier L, Edwards AM. Crystal structure of the DNA-binding domain of the Epstein-Barr virus origin-binding protein, EBNA1, bound to DNA. Cell. 1996;84:791–800.",
    doi: "10.1016/S0092-8674(00)81056-9",
  },
  {
    id: "ceccarelli-2000",
    patterns: ["Ceccarelli & Frappier 2000", "Ceccarelli and Frappier 2000", "Ceccarelli 2000"],
    full: "Ceccarelli DF, Frappier L. Functional analyses of the EBNA1 origin DNA binding protein of Epstein-Barr virus. J Virol. 2000;74:4939–4948.",
    doi: "10.1128/jvi.74.11.4939-4948.2000",
  },
  {
    id: "sears-2004",
    patterns: ["Sears et al. 2004", "Sears 2004"],
    full: "Sears J, Ujihara M, Wong S, Ott C, Middeldorp J, Aiyar A. The amino terminus of Epstein-Barr Virus (EBV) nuclear antigen 1 contains AT hooks that facilitate the replication and partitioning of latent EBV genomes by tethering them to cellular chromosomes. J Virol. 2004;78:11487–11505.",
    doi: "10.1128/jvi.78.21.11487-11505.2004",
  },
  {
    id: "mei-2022",
    patterns: ["Mei et al. 2022", "Mei 2022"],
    full: "Mei Y, Messick TE, Dheekollu J, Kim HJ, Molugu S, Muñoz LJC, Moiskeenkova-Bell V, Murakami K, Lieberman PM. Cryo-EM structure and functional studies of EBNA1 binding to the family of repeats and dyad symmetry elements of Epstein-Barr virus oriP. J Virol. 2022;96.",
    doi: "10.1128/jvi.00949-22",
  },
  {
    id: "narita-2015",
    patterns: ["Narita et al. 2015", "Narita 2015"],
    full: "Narita Y. et al. A herpesvirus specific motif of Epstein-Barr virus DNA polymerase is required for the efficient lytic genome synthesis. Sci Rep. 2015;5:11767.",
    doi: "10.1038/srep11767",
  },
  {
    id: "rosemarie-2023",
    patterns: ["Rosemarie, Kirschstein & Sugden 2023", "Rosemarie et al. 2023", "Rosemarie 2023"],
    full: "Rosemarie Q, Kirschstein E, Sugden B. How Epstein-Barr virus induces the reorganization of cellular chromatin. mBio. 2023;14:e02686-22.",
    doi: "10.1128/mbio.02686-22",
  },
  {
    id: "tsurumi-1993-pol",
    patterns: ["Tsurumi et al. 1993"],
    full: "Tsurumi T. et al. Functional expression and characterization of the Epstein-Barr virus DNA polymerase catalytic subunit. J Virol. 1993;67:4651–4658.",
    doi: "10.1128/jvi.67.8.4651-4658.1993",
  },
  {
    id: "murayama-2009",
    patterns: ["Murayama et al. 2009", "Murayama 2009"],
    full: "Murayama K. et al. Crystal structure of Epstein-Barr virus DNA polymerase processivity factor BMRF1. J Biol Chem. 2009;284:35896–35905.",
    doi: "10.1074/jbc.M109.051581",
  },
  {
    id: "kiehl-1995",
    patterns: ["Kiehl & Dorsky 1995", "Kiehl and Dorsky 1995", "Kiehl 1995"],
    full: "Kiehl A, Dorsky DI. Bipartite DNA-binding region of the Epstein-Barr virus BMRF1 product essential for DNA polymerase accessory function. J Virol. 1995;69:1669–1677.",
    doi: "10.1128/jvi.69.3.1669-1677.1995",
  },
  {
    id: "hellert-2015",
    patterns: ["Hellert et al. 2015", "Hellert 2015"],
    full: "Hellert J. et al. The 3D structure of Kaposi sarcoma herpesvirus LANA C-terminal domain bound to DNA. Proc Natl Acad Sci U S A. 2015;112:6694–6699.",
    doi: "10.1073/pnas.1421804112",
  },
  {
    id: "domsic-2013",
    patterns: ["Domsic et al. 2013", "Domsic 2013"],
    full: "Domsic JF. et al. Molecular basis for oligomeric-DNA binding and episome maintenance by KSHV LANA. PLoS Pathog. 2013;9:e1003672.",
    doi: "10.1371/journal.ppat.1003672",
  },
  {
    id: "tarbouriech-2005",
    patterns: ["Tarbouriech et al. 2005", "Tarbouriech 2005"],
    full: "Tarbouriech N, Buisson M, Seigneurin JM, Cusack S, Burmeister WP. The monomeric dUTPase from Epstein-Barr virus mimics trimeric dUTPases. Structure. 2005;13:1299–1310.",
    doi: "10.1016/j.str.2005.06.009",
  },
  {
    id: "freeman-2009",
    patterns: ["Freeman et al. 2009", "Freeman 2009"],
    full: "Freeman L, Buisson M, Tarbouriech N, Van der Heyden A, Labbé P, Burmeister WP. The flexible motif V of Epstein-Barr virus dUTPase is essential for catalysis. J Biol Chem. 2009;284:25280–25289.",
    doi: "10.1074/jbc.M109.019315",
  },
  {
    id: "madrid-ganem-2012",
    patterns: ["Madrid & Ganem 2012", "Madrid and Ganem 2012"],
    full: "Madrid AS, Ganem D. Kaposi’s sarcoma-associated herpesvirus ORF54/dUTPase downregulates a ligand for the NK activating receptor NKp44. J Virol. 2012;86:8693–8704.",
    doi: "10.1128/JVI.00252-12",
  },
  {
    id: "geoui-2007",
    patterns: ["Géoui et al. 2007", "Geoui et al. 2007", "Géoui 2007"],
    full: "Géoui T, Buisson M, Tarbouriech N, Burmeister WP. New insights on the role of the gamma-herpesvirus uracil-DNA glycosylase leucine loop revealed by the structure of the Epstein-Barr virus enzyme in complex with an inhibitor protein. J Mol Biol. 2007;366:117–131.",
    doi: "10.1016/j.jmb.2006.11.007",
  },
  {
    id: "su-2014",
    patterns: ["Su et al. 2014", "Su 2014"],
    full: "Su MT, Liu IH, Wu CW, Chang SM, Tsai CH, Yang PW, Chuang YC, Lee CP, Chen MR. Uracil DNA glycosylase BKRF3 contributes to Epstein-Barr virus DNA replication through physical interactions with proteins in viral DNA replication complex. J Virol. 2014;88:8883–8899.",
    doi: "10.1128/JVI.00950-14",
  },
  {
    id: "lu-2007",
    patterns: ["Lu et al. 2007", "Lu 2007"],
    full: "Lu CC, Huang HT, Wang JT, Slupphaug G, Li TK, Wu MC, Chen YC, Lee CP, Chen MR. Characterization of the uracil-DNA glycosylase activity of Epstein-Barr virus BKRF3 and its role in lytic viral DNA replication. J Virol. 2007;81:1195–1208.",
    doi: "10.1128/JVI.01518-06",
  },
  {
    id: "earl-2018",
    patterns: ["Earl et al. 2018", "Earl 2018"],
    full: "Earl C, Bagneris C, Zeman K, Cole A, Barrett T, Savva R. A structurally conserved motif in gamma-herpesvirus uracil-DNA glycosylases elicits duplex nucleotide-flipping. Nucleic Acids Res. 2018;46:4286–4300.",
    doi: "10.1093/nar/gky217",
  },
  {
    id: "liu-2020",
    patterns: ["Liu et al. 2020", "Liu 2020"],
    full: "Liu YT, Cui Z, Wang Z, Li X, Gong D, Dai X, Bi G, Sun R, Zhou ZH. Structures of capsid and capsid-associated tegument complex inside the Epstein-Barr virus. Nat Microbiol. 2020;5:1285–1298.",
    doi: "10.1038/s41564-020-0758-1",
  },
  {
    id: "li-2020",
    patterns: ["Li et al. 2020", "Li 2020"],
    full: "Li Z, Zhang X, Dong L, Pang J, Xu M, Zhong Q, Zeng MS, Yu X. CryoEM structure of the tegumented capsid of Epstein-Barr virus. Cell Res. 2020;30:873–884.",
    doi: "10.1038/s41422-020-0363-0",
  },
  {
    id: "bowman-2003",
    patterns: ["Bowman et al. 2003", "Bowman 2003"],
    full: "Bowman BR, Baker ML, Rixon FJ, Chiu W, Quiocho FA. Structure of the herpesvirus major capsid protein. EMBO J. 2003;22:757–765.",
    doi: "10.1093/emboj/cdg086",
  },
  {
    id: "dai-zhou-2018",
    patterns: ["Dai & Zhou 2018", "Dai and Zhou 2018"],
    full: "Dai X, Zhou ZH. Structure of the herpes simplex virus 1 capsid with associated tegument protein complexes. Science. 2018;360:eaao7298.",
    doi: "10.1126/science.aao7298",
  },
  {
    id: "dai-2018",
    patterns: ["Dai et al. 2018", "Dai 2018"],
    full: "Dai X, Gong D, Lim H, Jih J, Wu TT, Sun R, Zhou ZH. Structure and mutagenesis reveal essential capsid protein interactions for KSHV replication. Nature. 2018;553:521–525.",
    doi: "10.1038/nature25438",
  },
  {
    id: "backovic-jvi-2007",
    patterns: ["Backovic et al. 2007", "Backovic 2007"],
    full: "Backovic M, Jardetzky TS, Longnecker R. Hydrophobic residues that form putative fusion loops of Epstein-Barr virus glycoprotein B are critical for fusion activity. J Virol. 2007;81:9596–9600.",
    doi: "10.1128/JVI.00758-07",
  },
  {
    id: "backovic-virology-2007",
    patterns: ["Backovic et al. 2007 Virology"],
    full: "Backovic M, Leser GP, Lamb RA, Longnecker R, Jardetzky TS. Characterization of EBV gB indicates properties of both class I and class II viral fusion proteins. Virology. 2007;368:102–113.",
    doi: "10.1016/j.virol.2007.06.031",
  },
  {
    id: "backovic-2009",
    patterns: ["Backovic et al. 2009", "Backovic 2009"],
    full: "Backovic M, Longnecker R, Jardetzky TS. Structure of a trimeric variant of the Epstein-Barr virus glycoprotein B. Proc Natl Acad Sci U S A. 2009;106:2880–2885.",
    doi: "10.1073/pnas.0810530106",
  },
  {
    id: "sorem-2009",
    patterns: ["Sorem & Longnecker 2009", "Sorem and Longnecker 2009"],
    full: "Sorem J, Longnecker R. Cleavage of Epstein-Barr virus glycoprotein B is required for full function in cell-cell fusion with both epithelial and B cells. J Gen Virol. 2009;90:591–595.",
    doi: "10.1099/vir.0.007237-0",
  },
  {
    id: "reimer-2009",
    patterns: ["Reimer et al. 2009", "Reimer 2009"],
    full: "Reimer JJ, Backovic M, Deshpande CG, Jardetzky T, Longnecker R. Analysis of Epstein-Barr virus glycoprotein B functional domains via linker insertion mutagenesis. J Virol. 2009;83:734–747.",
    doi: "10.1128/JVI.01817-08",
  },
  {
    id: "haan-2001",
    patterns: ["Haan et al. 2001", "Haan 2001"],
    full: "Haan KM, Lee SK, Longnecker R. Different functional domains in the cytoplasmic tail of glycoprotein B are involved in Epstein-Barr virus-induced membrane fusion. Virology. 2001;290:106–114.",
    doi: "10.1006/viro.2001.1141",
  },
  {
    id: "zhang-2022",
    patterns: ["Zhang et al. 2022", "Zhang 2022"],
    full: "Zhang X, Hong J, Zhong L, Wu Q, Zhang S, Zhu Q, Chen H, Wei D, Li R, Zhang W, Zhang X, Wang G, Zhou X, Chen J, Kang Y, Zha Z, Duan X, Huang Y, Sun C, Kong X, Zhou Y, Chen Y, Ye X, Feng Q, Li S, Xiang T, Gao S, Zeng MS, Zheng Q, Chen Y, Zeng YX, Xia N, Xu M. Protective anti-gB neutralizing antibodies targeting two vulnerable sites for EBV-cell membrane fusion. Proc Natl Acad Sci U S A. 2022;119:e2202371119.",
    doi: "10.1073/pnas.2202371119",
  },
  {
    id: "hannah-2007",
    patterns: ["Hannah et al. 2007", "Hannah 2007"],
    full: "Hannah BP, Heldwein EE, Bender FC, Cohen GH, Eisenberg RJ. Mutational evidence of internal fusion loops in herpes simplex virus glycoprotein B. J Virol. 2007;81:4858–4865.",
    doi: "10.1128/JVI.02755-06",
  },
  {
    id: "heldwein-2006",
    patterns: ["Heldwein et al. 2006", "Heldwein 2006"],
    full: "Heldwein EE, Lou H, Bender FC, Cohen GH, Eisenberg RJ, Harrison SC. Crystal structure of glycoprotein B from herpes simplex virus 1. Science. 2006;313:217–220.",
    doi: "10.1126/science.1126548",
  },
  {
    id: "fang-2025",
    patterns: ["Fang et al. 2025", "Fang 2025"],
    full: "Fang XY, Sun C, Xie C, Cheng BZ, Lu ZZ, Zhao GX, Sui SF, Zeng MS, Liu Z. Structure and antigenicity of Kaposi’s sarcoma-associated herpesvirus glycoprotein B. Adv Sci. 2025;12:2502231.",
    doi: "10.1002/advs.202502231",
  },
  {
    id: "ito-2025",
    patterns: ["Ito et al. 2025", "Ito 2025"],
    full: "Ito F, Zhen J, Xie G, Huang H, Silva JC, Wu TT, Zhou ZH. Structure of the Kaposi’s sarcoma-associated herpesvirus gB in post-fusion conformation. J Virol. 2025;99:e01533-24.",
    doi: "10.1128/jvi.01533-24",
  },
  {
    id: "cooper-2018",
    patterns: ["Cooper et al. 2018", "Cooper 2018"],
    full: "Cooper RS, Georgieva ER, Borbat PP, Freed JH, Heldwein EE. Structural basis for membrane anchoring and fusion regulation of the herpes simplex virus fusogen gB. Nat Struct Mol Biol. 2018;25:416–424.",
    doi: "10.1038/s41594-018-0060-6",
  },
  {
    id: "morgens-2022",
    patterns: ["Morgens et al. 2022", "Morgens 2022"],
    full: "Morgens DW, Nandakumar D, Didychuk AL, Yang KJ, Glaunsinger BA. A two-tiered functional screen identifies herpesviral transcriptional modifiers and their essential domains. PLoS Pathog. 2022;18:e1010236.",
    doi: "10.1371/journal.ppat.1010236",
  },
  {
    id: "kato-2025",
    patterns: ["Kato et al. 2025", "Kato 2025"],
    full: "Kato A, Harima H, Tsunekawa Y, Igarashi M, Kitamura K, Wakae K, Nishiyama T, Morimoto S, Suzuki T, Kozuka-Hata H, Oyama M, Motooka D, Watanabe M, Takeshima K, Maruzuru Y, Koyanagi N, Okano H, Inada T, Okada T, Muramatsu M, Kawaguchi Y. Herpes simplex virus 1 evades APOBEC1-mediated immunity via its uracil-DNA glycosylase in mice. Nat Microbiol. 2025;10:1758–1774.",
    doi: "10.1038/s41564-025-02026-3",
  },
  {
    id: "shaban-2022",
    patterns: ["Shaban et al. 2022", "Shaban 2022"],
    full: "Shaban NM, Yan R, Shi K, Moraes SN, Cheng AZ, Carpenter MA, McLellan JS, Yu Z, Harris RS. Cryo-EM structure of the EBV ribonucleotide reductase BORF2 and mechanism of APOBEC3B inhibition. Sci Adv. 2022;8:eabm2827.",
    doi: "10.1126/sciadv.abm2827",
  },
  {
    id: "cheng-2019-natmicro",
    patterns: ["Cheng et al. 2019", "Cheng 2019"],
    full: "Cheng AZ, Yockteng-Melgar J, Jarvis MC, Malik-Soni N, Borozan I, Carpenter MA, McCann JL, Ebrahimi D, Shaban NM, Marcon E, Greenblatt J, Brown WL, Frappier L, Harris RS. Epstein–Barr virus BORF2 inhibits cellular APOBEC3B to preserve viral genome integrity. Nat Microbiol. 2019;4:78–88.",
    doi: "10.1038/s41564-018-0284-6",
  },
  {
    id: "tomter-2011",
    patterns: ["Tomter et al. 2011", "Tomter 2011"],
    full: "Tomter AB, Zoppellaro G, Schmitzberger F, Andersen NH, Barra AL, Engman H, Nordlund P, Andersson KK. HF-EPR, Raman, UV/VIS light spectroscopic, and DFT studies of the ribonucleotide reductase R2 tyrosyl radical from Epstein-Barr virus. PLoS One. 2011;6:e25022.",
    doi: "10.1371/journal.pone.0025022",
  },
  {
    id: "filatov-1992",
    patterns: ["Filatov et al. 1992", "Filatov 1992"],
    full: "Filatov D, Ingemarson R, Gräslund A, Thelander L. The role of herpes simplex virus ribonucleotide reductase small subunit carboxyl terminus in subunit interaction and formation of iron-tyrosyl center structure. J Biol Chem. 1992;267:15816–15822.",
    doi: "10.1016/S0021-9258(19)49608-7",
  },
  {
    id: "thierry-2015",
    patterns: ["Thierry et al. 2015", "Thierry 2015"],
    full: "Thierry E, Brennich M, Round A, Buisson M, Burmeister WP, Hutin S. Production and characterisation of Epstein–Barr virus helicase–primase complex and its accessory protein BBLF2/3. Virus Genes. 2015;51:171–181.",
    doi: "10.1007/s11262-015-1233-6",
  },
  {
    id: "zhu-weller-1992",
    patterns: ["Zhu & Weller 1992", "Zhu and Weller 1992", "Zhu 1992"],
    full: "Zhu LA, Weller SK. The six conserved helicase motifs of the UL5 gene product, a component of the herpes simplex virus type 1 helicase-primase, are essential for its function. J Virol. 1992;66:469–479.",
    doi: "10.1128/jvi.66.1.469-479.1992",
  },
  {
    id: "bermek-williams-2021",
    patterns: ["Bermek & Williams 2021", "Bermek and Williams 2021", "Bermek 2021"],
    full: "Bermek O, Williams RS. The three-component helicase/primase complex of herpes simplex virus-1. Open Biol. 2021;11:210011.",
    doi: "10.1098/rsob.210011",
  },
  {
    id: "klinedinst-challberg-1994",
    patterns: ["Klinedinst & Challberg 1994", "Klinedinst and Challberg 1994", "Klinedinst 1994"],
    full: "Klinedinst DK, Challberg MD. Helicase-primase complex of herpes simplex virus type 1: a mutation in the UL52 subunit abolishes primase activity. J Virol. 1994;68:3693–3701.",
    doi: "10.1128/jvi.68.6.3693-3701.1994",
  },
  {
    id: "dracheva-1995",
    patterns: ["Dracheva et al. 1995", "Dracheva 1995"],
    full: "Dracheva S, Koonin EV, Crute JJ. Identification of the primase active site of the herpes simplex virus type 1 helicase-primase. J Biol Chem. 1995;270:14148–14153.",
    doi: "10.1074/jbc.270.23.14148",
  },
  {
    id: "baranovskiy-2025",
    patterns: ["Baranovskiy et al. 2025", "Baranovskiy 2025"],
    full: "Baranovskiy AG, He Q, Suwa Y, Morstadt LM, Babayeva ND, Lim CJ, Tahirov TH. Structural basis of herpesvirus helicase-primase inhibition by pritelivir and amenamevir. Sci Adv. 2025;11:eadz1989.",
    doi: "10.1126/sciadv.adz1989",
  },
  {
    id: "heineman-kieff-1988",
    patterns: [
      "Heineman, Gong, Sample & Kieff 1988",
      "Heineman, Gong, Sample and Kieff 1988",
      "Heineman et al. 1988",
      "Heineman 1988",
    ],
    full: "Heineman T, Gong M, Sample J, Kieff E. Identification of the Epstein-Barr virus gp85 gene. J Virol. 1988;62:1101–1107.",
    doi: "10.1128/JVI.62.4.1101-1107.1988",
  },
  {
    id: "gross-harley-wilson-2003",
    patterns: [
      "Gross, Harley & Wilson 2003",
      "Gross, Harley and Wilson 2003",
      "Gross et al. 2003",
      "Gross 2003",
    ],
    full: "Gross ST, Harley CA, Wilson DW. The cytoplasmic tail of herpes simplex virus glycoprotein H binds to the tegument protein VP16 in vitro and in vivo. Virology. 2003;317:1–12.",
    doi: "10.1016/j.virol.2003.08.023",
  },
  {
    id: "fixman-hayward-1992",
    patterns: [
      "Fixman, Hayward & Hayward 1992",
      "Fixman, Hayward and Hayward 1992",
      "Fixman et al. 1992",
      "Fixman 1992",
    ],
    full: "Fixman ED, Hayward GS, Hayward SD. trans-acting requirements for replication of Epstein-Barr virus ori-Lyt. J Virol. 1992;66:5030–5039.",
    doi: "10.1128/JVI.66.8.5030-5039.1992",
  },
  {
    id: "liao-hayward-2005",
    patterns: [
      "Liao, Huang, Fixman & Hayward 2005",
      "Liao, Huang, Fixman and Hayward 2005",
      "Liao et al. 2005",
      "Liao 2005",
    ],
    full: "Liao G, Huang J, Fixman ED, Hayward SD. The Epstein-Barr Virus Replication Protein BBLF2/3 Provides an Origin-Tethering Function through Interaction with the Zinc Finger DNA Binding Protein ZBRK1 and the KAP-1 Corepressor. J Virol. 2005;79:245–256.",
    doi: "10.1128/JVI.79.1.245-256.2005",
  },
  {
    id: "matsuura-jardetzky-2010",
    patterns: [
      "Matsuura, Kirschner, Longnecker & Jardetzky 2010",
      "Matsuura et al. 2010",
      "Matsuura 2010",
    ],
    full: "Matsuura H, Kirschner AN, Longnecker R, Jardetzky TS. Crystal structure of the Epstein-Barr virus (EBV) glycoprotein H/glycoprotein L (gH/gL) complex. Proc Natl Acad Sci U S A. 2010;107:22641–22646.",
    doi: "10.1073/pnas.1011806108",
  },
  {
    id: "mcgeoch-davison-1986",
    patterns: ["McGeoch & Davison 1986", "McGeoch and Davison 1986", "McGeoch 1986"],
    full: "McGeoch DJ, Davison AJ. DNA sequence of the herpes simplex virus type 1 gene encoding glycoprotein gH, and identification of homologues in the genomes of varicella-zoster virus and Epstein-Barr virus. Nucleic Acids Res. 1986;14:4281–4292.",
    doi: "10.1093/nar/14.10.4281",
  },
  {
    id: "aucoin-pari-2002",
    patterns: ["AuCoin & Pari 2002", "AuCoin and Pari 2002", "AuCoin 2002"],
    full: "AuCoin DP, Pari GS. The human herpesvirus-8 (Kaposi’s sarcoma-associated herpesvirus) ORF 40/41 region encodes two distinct transcripts. J Gen Virol. 2002;83:189–193.",
    doi: "10.1099/0022-1317-83-1-189",
  },
  {
    id: "zmasek-2019",
    patterns: ["Zmasek et al. 2019", "Zmasek 2019"],
    full: "Zmasek CM, Knipe DM, Pellett PE, Scheuermann RH. Classification of human Herpesviridae proteins using Domain-architecture Aware Inference of Orthologs (DAIO). Virology. 2019;529:29–42.",
    doi: "10.1016/j.virol.2019.01.005",
  },
  {
    id: "oda-takada-2000",
    patterns: ["Oda, Imai, Chiba & Takada 2000", "Oda et al. 2000", "Oda 2000"],
    full: "Oda T, Imai S, Chiba S, Takada K. Epstein-Barr virus lacking glycoprotein gp85 cannot infect B cells and epithelial cells. Virology. 2000;276:52–58.",
    doi: "10.1006/viro.2000.0531",
  },
  {
    id: "wang-1998-gh",
    patterns: ["Wang et al. 1998", "Wang 1998"],
    full: "Wang X, Kenyon WJ, Li Q, Müllberg J, Hutt-Fletcher LM. Epstein-Barr virus uses different complexes of glycoproteins gH and gL to infect B lymphocytes and epithelial cells. J Virol. 1998;72:5552–5558.",
    doi: "10.1128/JVI.72.7.5552-5558.1998",
  },
  {
    id: "chen-2018-epha2",
    patterns: ["Chen et al. 2018", "Chen 2018"],
    full: "Chen J, Sathiyamoorthy K, Zhang X, Schaller S, Perez White BE, Jardetzky TS, Longnecker R. Ephrin receptor A2 is a functional entry receptor for Epstein-Barr virus. Nat Microbiol. 2018;3:172–180.",
    doi: "10.1038/s41564-017-0081-7",
  },
  {
    id: "zhang-2018-epha2",
    patterns: ["Zhang et al. 2018", "Zhang 2018"],
    full: "Zhang H, Li Y, Wang HB, Zhang A, Chen ML, Fang ZX, Dong XD, Li SB, Du Y, Xiong D, He JY, Li MZ, Liu YM, Zhou AJ, Zhong Q, Zeng YX, Kieff E, Zhang Z, Gewurz BE, Zhao B, Zeng MS. Ephrin receptor A2 is an epithelial cell receptor for Epstein-Barr virus entry. Nat Microbiol. 2018;3:1–8.",
    doi: "10.1038/s41564-017-0080-8",
  },
  {
    id: "johannsen-2004",
    patterns: ["Johannsen et al. 2004", "Johannsen 2004"],
    full: "Johannsen E, Luftig M, Chase MR, Weicksel S, Cahir-McFarland E, Illanes D, Sarracino D, Kieff E. Proteins of purified Epstein-Barr virus. Proc Natl Acad Sci U S A. 2004;101:16286–16291.",
    doi: "10.1073/pnas.0407320101",
  },
  {
    id: "chowdary-2010",
    patterns: ["Chowdary et al. 2010", "Chowdary 2010"],
    full: "Chowdary TK, Cairns TM, Atanasiu D, Cohen GH, Eisenberg RJ, Heldwein EE. Crystal structure of the conserved herpesvirus fusion regulator complex gH-gL. Nat Struct Mol Biol. 2010;17:882–888.",
    doi: "10.1038/nsmb.1837",
  },
  {
    id: "su-2020-gh",
    patterns: ["Su et al. 2020", "Su 2020"],
    full: "Su C, Wu L, Chai Y, Qi J, Tan S, Gao GF, Song H, Yan J. Molecular basis of EphA2 recognition by gHgL from gammaherpesviruses. Nat Commun. 2020;11:5964.",
    doi: "10.1038/s41467-020-19617-9",
  },
  {
    id: "hahn-2012",
    patterns: ["Hahn et al. 2012", "Hahn 2012"],
    full: "Hahn AS, Kaufmann JK, Wies E, Naschberger E, Panteleev-Ivlev J, Schmidt K, Holzer A, Schmidt M, Chen J, König S, Ensser A, Myoung J, Brockmeyer NH, Stürzl M, Fleckenstein B, Neipel F. The ephrin receptor tyrosine kinase A2 is a cellular receptor for Kaposi’s sarcoma-associated herpesvirus. Nat Med. 2012;18:961–966.",
    doi: "10.1038/nm.2805",
  },
  {
    id: "pertel-2002",
    patterns: ["Pertel 2002"],
    full: "Pertel PE. Human herpesvirus 8 glycoprotein B (gB), gH, and gL can mediate cell fusion. J Virol. 2002;76:4390–4400.",
    doi: "10.1128/jvi.76.9.4390-4400.2002",
  },
  {
    id: "wan-2026",
    patterns: ["Wan et al. 2026", "Wan 2026"],
    full: "Wan YH, Pernikoff S, Aldridge NT, Lang K, Dudley HM, Scharffenberger SC, Kher G, Phipps W, Pancera M, Boonyaratanakornkit J, McGuire AT. Monoclonal neutralizing antibodies elicited by infection with Kaposi sarcoma-associated herpesvirus reveal critical sites of vulnerability on gH/gL. PLoS Pathog. 2026;22:e1013772.",
    doi: "10.1371/journal.ppat.1013772",
  },
  {
    id: "light-2021",
    patterns: ["Light et al. 2021", "Light 2021"],
    full: "Light TP, Brun D, Guardado-Calvo P, Pederzoli R, Haouz A, Neipel F, Rey FA, Hristova K, Backovic M. Human herpesvirus 8 molecular mimicry of ephrin ligands facilitates cell entry and triggers EphA2 signaling. PLoS Biol. 2021;19:e3001392.",
    doi: "10.1371/journal.pbio.3001392",
  },
  {
    id: "galdiero-2012",
    patterns: ["Galdiero et al. 2012", "Galdiero 2012"],
    full: "Galdiero S, Russo L, Falanga A, Cantisani M, Vitiello M, Fattorusso R, Malgieri G, Galdiero M, Isernia C. Structure and Orientation of the gH625–644 Membrane Interacting Region of Herpes Simplex Virus Type 1 in a Membrane Mimetic System. Biochemistry. 2012;51:3121–3128.",
    doi: "10.1021/bi201589m",
  },
  {
    id: "peng-1998",
    patterns: ["Peng et al. 1998", "Peng 1998"],
    full: "Peng T, Ponce de Leon M, Novotny MJ, Jiang H, Lambris JD, Dubin G, Spear PG, Cohen GH, Eisenberg RJ. Structural and antigenic analysis of a truncated form of the herpes simplex virus glycoprotein gH-gL complex. J Virol. 1998;72:6092–6103.",
    doi: "10.1128/JVI.72.7.6092-6103.1998",
  },
  {
    id: "cairns-2003",
    patterns: ["Cairns et al. 2003", "Cairns 2003"],
    full: "Cairns TM, Milne RSB, Ponce-de-Leon M, Tobin DK, Cohen GH, Eisenberg RJ. Structure-function analysis of herpes simplex virus type 1 gD and gH-gL: clues from gDgH chimeras. J Virol. 2003;77:6731–6742.",
    doi: "10.1128/jvi.77.12.6731-6742.2003",
  },
  {
    id: "farnsworth-2007",
    patterns: ["Farnsworth et al. 2007", "Farnsworth 2007"],
    full: "Farnsworth A, Wisner TW, Webb M, Roller R, Cohen G, Eisenberg R, Johnson DC. Herpes simplex virus glycoproteins gB and gH function in fusion between the virion envelope and the outer nuclear membrane. Proc Natl Acad Sci U S A. 2007;104:10187–10192.",
    doi: "10.1073/pnas.0703790104",
  },
  {
    id: "atanasiu-2007",
    patterns: ["Atanasiu et al. 2007", "Atanasiu 2007"],
    full: "Atanasiu D, Whitbeck JC, Cairns TM, Reilly B, Cohen GH, Eisenberg RJ. Bimolecular complementation reveals that glycoproteins gB and gH/gL of herpes simplex virus interact with each other during cell fusion. Proc Natl Acad Sci U S A. 2007;104:18718–18723.",
    doi: "10.1073/pnas.0707452104",
  },
  {
    id: "mcgeoch-1988",
    patterns: ["McGeoch et al. 1988"],
    full: "McGeoch DJ, Dalrymple MA, Davison AJ, Dolan A, Frame MC, McNab D, Perry LJ, Scott JE, Taylor P. The complete DNA sequence of the long unique region in the genome of herpes simplex virus type 1. J Gen Virol. 1988;69:1531–1574.",
    doi: "10.1099/0022-1317-69-7-1531",
  },
  {
    id: "yokoyama-1999",
    patterns: ["Yokoyama et al. 1999", "Yokoyama 1999"],
    full: "Yokoyama N, Fujii K, Hirata M, Tamai K, Kiyono T, Kuzushima K, Nishiyama Y, Fujita M, Tsurumi T. Assembly of the Epstein-Barr virus BBLF4, BSLF1 and BBLF2/3 proteins and their interactive properties. J Gen Virol. 1999;80:2879–2887.",
    doi: "10.1099/0022-1317-80-11-2879",
  },
  {
    id: "wu-2001-paf",
    patterns: ["Wu et al. 2001", "Wu 2001"],
    full: "Wu FY, Ahn JH, Alcendor DJ, Jang WJ, Xiao J, Hayward SD, Hayward GS. Origin-Independent Assembly of Kaposi's Sarcoma-Associated Herpesvirus DNA Replication Compartments in Transient Cotransfection Assays and Association with the ORF-K8 Protein and Cellular PML. J Virol. 2001;75:1487–1506.",
    doi: "10.1128/JVI.75.3.1487-1506.2001",
  },
  {
    id: "yao-2025",
    patterns: ["Yao et al. 2025", "Yao 2025"],
    full: "Yao Q, Mercier A, Nayak A, May L, Ho PY, Lewis-Ballester A, Nair V, Sapre A, Aeschbacher T, Mukherjee J, Richards C, Mateo R, Cho A, Lansdon E, Yu X. Structural and mechanistic insights into herpesvirus helicase-primase and its therapeutic inhibitors. Nat Microbiol. 2025;10:3191–3201.",
    doi: "10.1038/s41564-025-02168-4",
  },
  {
    id: "chen-2023-kshv",
    patterns: ["Chen et al. 2023", "Chen 2023"],
    full: "Chen LW, Wang SS, Chen LY, Huang HY, He Sm, Hung CH, Lin CL, Chang PJ. Interaction and assembly of the DNA replication core proteins of Kaposi’s sarcoma-associated herpesvirus. Microbiol Spectr. 2023;11:e0225423.",
    doi: "10.1128/spectrum.02254-23",
  },
  {
    id: "aucoin-2004",
    patterns: ["AuCoin et al. 2004", "AuCoin 2004"],
    full: "AuCoin DP, Colletti KS, Cei SA, Papousková I, Tarrant M, Pari GS. Amplification of the Kaposi's sarcoma-associated herpesvirus/human herpesvirus 8 lytic origin of DNA replication is dependent upon a cis-acting AT-rich region and an ORF50 response element and the trans-acting factors ORF50 (K-Rta) and K8 (K-bZIP). Virology. 2004;318:542–555.",
    doi: "10.1016/j.virol.2003.10.016",
  },
  {
    id: "crute-1989",
    patterns: ["Crute et al. 1989", "Crute 1989"],
    full: "Crute JJ, Tsurumi T, Zhu LA, Weller SK, Olivo PD, Challberg MD, Mocarski ES, Lehman IR. Herpes simplex virus 1 helicase-primase: a complex of three herpes-encoded gene products. Proc Natl Acad Sci U S A. 1989;86:2186–2189.",
    doi: "10.1073/pnas.86.7.2186",
  },
  {
    id: "sato-2026",
    patterns: ["Sato et al. 2026", "Sato 2026"],
    full: "Sato K, Ishida H, Miyagishi T, Kobayashi S, Kise Y, Hamada K, Okada C, Oguni A, Nureki O, Kono H, Fukuzawa K, Sengoku T. Structural insights into inhibition mechanism of the helicase-primase complex from human herpesvirus 1. Cell Chem Biol. 2026;33:720–731.e4.",
    doi: "10.1016/j.chembiol.2026.03.006",
  },
  {
    id: "mclean-1994",
    patterns: ["McLean et al. 1994", "McLean 1994"],
    full: "McLean GW, Abbotts AP, Parry ME, Marsden HS, Stow ND. The herpes simplex virus type 1 origin-binding protein interacts specifically with the viral UL8 protein. J Gen Virol. 1994;75:2699–2706.",
    doi: "10.1099/0022-1317-75-10-2699",
  },
  {
    id: "marsden-1997",
    patterns: ["Marsden et al. 1997", "Marsden 1997"],
    full: "Marsden HS, McLean GW, Barnard EC, Francis GJ, MacEachran K, Murphy M, McVey G, Cross A, Abbotts AP, Stow ND. The catalytic subunit of the DNA polymerase of herpes simplex virus type 1 interacts specifically with the C terminus of the UL8 component of the viral helicase-primase complex. J Virol. 1997;71:6390–6397.",
    doi: "10.1128/JVI.71.9.6390-6397.1997",
  },
  {
    id: "yu-2026",
    patterns: ["Yu et al. 2026", "Yu 2026"],
    full: "Yu Z, Sathyanarayana P, Liu C, Tan JM, Yang P, Das B, Hu S, Fan X, Ji C, Weller SK, Shekhar M, Coen DM, Kranzusch PJ, Loparo JJ, Abraham J. Mechanisms of HSV-1 helicase-primase inhibition and replication fork complex assembly. Cell. 2026;189:478–494.e18.",
    doi: "10.1016/j.cell.2025.11.041",
  },
];

export function doiHref(doi: string): string {
  return `https://doi.org/${encodeURI(doi)}`;
}

export type CitationMention = {
  start: number;
  end: number;
  cite: Citation;
};

function escapeRe(value: string): string {
  return value.replace(/[.*+?^${}()|[\]\\]/g, "\\$&").replace(/ +/g, "\\s+");
}

export function findCitationMentions(text: string): CitationMention[] {
  const used = new Array<boolean>(text.length).fill(false);
  const mentions: CitationMention[] = [];
  const specs = CITATIONS.flatMap((cite) =>
    cite.patterns.map((pattern) => ({ pattern, cite })),
  ).sort((a, b) => b.pattern.length - a.pattern.length);

  for (const { pattern, cite } of specs) {
    const re = new RegExp(escapeRe(pattern), "gi");
    let m: RegExpExecArray | null;
    while ((m = re.exec(text))) {
      const start = m.index;
      const end = start + m[0].length;
      let taken = false;
      for (let i = start; i < end; i++) {
        if (used[i]) {
          taken = true;
          break;
        }
      }
      if (taken) continue;
      for (let i = start; i < end; i++) used[i] = true;
      mentions.push({ start, end, cite });
    }
  }
  return mentions.sort((a, b) => a.start - b.start);
}
