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
