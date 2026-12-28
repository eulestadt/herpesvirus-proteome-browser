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
