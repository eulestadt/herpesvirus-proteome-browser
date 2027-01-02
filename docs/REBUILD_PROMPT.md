# Full rebuild prompt — herpesvirus proteome structure browser

Paste this document (plus `docs/COLAB_PIPELINE.md`) into Claude, Antigravity, Cursor, or any coding agent. Clone the gold-standard TK browser first. Do not invent a different layout.

---

## 0. Who you are and what you are building

You are rebuilding and then **generalizing** an existing interactive structure browser.

**Gold-standard implementation (clone this, match it, then extend it):**

- GitHub: https://github.com/eulestadt/ebv-tk-browser
- Live: https://ebv-tk-browser-production.up.railway.app/
- This new repo: https://github.com/eulestadt/herpesvirus-proteome-browser

The TK browser is a **single-trio** overlay: EBV **BXLF1** (UniProt P03177, B95-8, 607 aa) · KSHV **ORF21** (F5HB62, GK18, 580 aa) · HSV-1 **UL23** (P0DTH5, strain 17, 376 aa). Every UI decision, annotation grain, citation habit, and superposition rule in that repo is the bar.

The proteome browser is the same tool for **every EBV protein and every KSHV protein**, with HSV-1 (and KSHV/EBV) homologs when they exist, and honest empty states when they do not.

**License:** CC BY 4.0, copyright Phoenix Wang, `CITATION.cff`. Keep that.

**Hard constraints**

1. Do not change overlay PDB coordinates of the existing TK browser. If you reuse BXLF1/ORF21/UL23, copy `public/structures/` and `tk_structure/build_viewer_data.py` as-is for that trio.
2. Do not load every AlphaFold model at once. Lazy-load the selected trio.
3. Do not write function text that is not tied to a paper, UniProt evidence, or a clearly labeled computational observation.
4. Do not transfer a homolog’s biology onto another virus without saying so. Gill 2015 (KSHV-TK is a tyrosine kinase that contracts cells) is not EBV BXLF1 biology.
5. Do not present docked poses as crystal poses. Crystal ligands are transformed with the same core fit as the protein; docking is a separate labeled experiment.
6. No auth, no database, unless asked. Static JSON + PDBs is the product.
7. Stack: Next.js (App Router), TypeScript, Tailwind, shadcn/ui, 3dmol.js. Python + Biopython + NumPy for the overlay pipeline. Railway to deploy.
8. Do not create a pull request unless asked. Commit and push to `main`.

---

## 1. Product thesis (what the UI is for)

The user is trying to **read a herpesvirus protein the way a structural virologist reads a paper figure**, not the way a genome browser lists ORFs.

For any chosen gene they need, in one screen:

- The AlphaFold (or crystal) ribbon of the **priority virus**
- The homologous ribbons of the other two viruses, superimposed on a **shared globular core** (never a sloppy whole-chain fit when one partner has an extra disordered domain)
- A left rail of **annotated sections** at TK-browser grain: not “N-lobe / C-lobe” but named motifs, experimental cuts, catalytic sites, localization signals, ligand-contact stretches
- A bottom **sequence strip** of the priority chain, with an optional toggle that reveals MSA-aligned homolog letters
- A right panel that, on hover/pin of a residue, shows **function of this window**, **what the homologs are doing here**, BLOSUM62, pLDDT, and clickable citations

Organism **priority** exists because the literature is virus-specific. EBV-priority writes EBV functions and colors EBV pLDDT. KSHV-priority rewrites the function column around KSHV papers (ORF21 is a cytoplasmic tyrosine kinase; BXLF1 is a nucleoside kinase with a centriole address). HSV-1-priority writes HSV papers and uses HSV numbering.

If a protein has a conserved globular core (kinase, polymerase, protease, helicase), **Isolate cores** hides the virus-specific extra domains. If it does not, hide that control.

If a protein has an experimental ligand complex (HSV TK 1KIM thymidine, 1VTK ADP; other kinases their nucleotide/substrate), seat that ligand in the overlay with the same core transform. Show it as a toggle. Do not invent ligands.

---

## 2. Clone and inventory the gold standard before writing code

```bash
git clone https://github.com/eulestadt/ebv-tk-browser.git
```

Read, in this order:

| Path | Why it exists |
| --- | --- |
| `README.md` | Overlay thesis, docking vs crystal ligands, identity table, how to run |
| `lib/types.ts` | Data model |
| `lib/segments.ts` | Section groups, nested isolate, kinase isolate id |
| `lib/colors.ts` | Species colors, AlphaFold pLDDT palette, BLOSUM red–grey–green |
| `lib/citations.ts` | Pattern → full citation → DOI |
| `lib/residue-links.ts` | Clickable residue mentions and citation markup in copy |
| `lib/ligands.ts` | Ligand tooltip copy (1KIM dT, 1VTK ADP-not-ATP) |
| `components/tk-browser.tsx` | Shell, header controls, keyboard, isolate logic |
| `components/section-panel.tsx` | Left rail, full-height check strip, Isolate |
| `components/sequence-panel.tsx` | Bottom sequence |
| `components/hover-panel.tsx` | Right panel, Residue Δ toggle, residue cards |
| `components/mol-viewer.tsx` | 3dmol: select without zoom, homolog dashed lines, ligands |
| `components/rich-copy.tsx` | Residue buttons + citation popover → doi.org |
| `tk_structure/build_viewer_data.py` | MSA maps, iterative core Kabsch, `SEGMENTS` prose, `viewer.json` |
| `tk_structure/data/` | FASTA, MAFFT AFA, AlphaFold PDBs, pLDDT JSON |
| `public/data/viewer.json` | What the UI actually consumes |
| `public/structures/` | Pre-transformed PDBs the viewer loads |
| `tk_homology/` | Five-TK MAFFT + Excel (HSV-2, VZV as well) |
| `tk_structure/docking/PANEL_README.md` | Docking is a **test of the overlay**, not the overlay |

Match visual density, type sizes, and copy tone. Do not restyle into a marketing page.

---

## 3. Exact layout of the TK browser (reproduce this chrome)

Full viewport (`h-dvh`), no page scroll. Three zones plus a header.

### 3.1 Header (one wrapping row)

Left: **gene identity**, currently the static title

`EBV BXLF1 · KSHV ORF21 · HSV-1 UL23`

**Replace that title with a selection control** (see §6). Keep it on the same row.

Then, in order:

1. **Chain visibility checkboxes** — one per virus present in the current trio, colored with that virus’s species color. Unchecking hides that ribbon (and dims its homology rows).
2. **Color mode** segmented control: `pLDDT` | `Section` | `Conservation`.
3. **Homolog pLDDT** switch — off: homologs are translucent species colors; on: homologs also use AlphaFold pLDDT.
4. **Ligand switches** — only if this protein has ligands. TK: `Thymidine`, `ATP` (which is ADP from 1VTK; the tooltip must say so). Tooltip = `RichCopy` of the ligand note with citations.
5. **Isolate cores** — only if `fit.core` exists for this trio.
6. Mobile: a `Sections` button that opens a left Sheet with the same section list.

### 3.2 Body (`lg:grid-cols-[16.5rem_minmax(0,1fr)_20rem]`)

- **Left aside** (desktop only): annotated sections.
- **Center**: 3D canvas (flex-1) + sequence strip (border-t, shrink-0).
- **Right aside**: hover/pin panel. On small screens the right panel stacks under the canvas at `max-h-[34vh]`.

### 3.3 Annotated section cards (left rail)

Each card:

- Outer: `flex overflow-hidden rounded-md ring-1 ring-transparent`. Active section: muted fill + faint ring. Isolated: `bg-foreground/5`.
- **Left check strip:** `w-4` (16px, **do not thicken**), `self-stretch`, checkbox **vertically centered**. The entire strip is the click target (`<label>` wrapping the checkbox). Checked: the **whole strip** is tinted `color-mix(in srgb, ${section.color} 42%, transparent)` and the box fills with the section color. Unchecked: empty box, no tint.
- Body: color dot + title; EBV (or priority) residue range in mono 10px; nested-motif note when a section contains another; **Isolate** `xs` button on the right of the title row.
- Homology line: `KSHV 62.5% id / 75.0% sim · HSV 62.5% id / 75.0% sim` (em dash if no homolog window).
- Clicking the title **focuses** the first residue of the section (selects it) and does **not** zoom the 3D camera.
- **Isolate** sets visible sections to that section plus nested children (e.g. PTAP inside front half 1–243) and pins the first residue.
- **Show all** restores every section.
- **Isolate cores** shows only `group === "kinase"` (or, in the proteome app, `group === "core"` / whatever the protein’s globular core group is).

### 3.4 Sequence strip (bottom)

Default: **one** row, the priority protein, titled e.g. `EBV BXLF1 sequence`.

- Mono ~10px letters, 20-residue index ticks.
- Letter background = section color (dim if that section is unchecked).
- Hover sets `hoverResi`; click pins (`selectedResi`); click again or Esc unpins.
- Horizontal scroll; keep the focused letter in view.

**Homolog sequence toggle** (new, header or strip toolbar):

- Off: identical to the TK browser (one row).
- On: **two additional rows** under it, MSA-aligned to the priority sequence. Gaps are `·` (or a light dash), not a missing letter squeezed away. Hovering a priority letter highlights the paired homolog letters. Clicking a homolog letter jumps to the paired priority residue (because the 3D pick and right panel are keyed on the priority chain). If a homolog is absent, that row is a muted `no homolog` track, not a fake sequence.

### 3.5 3D viewer

- 3dmol.js, dark canvas.
- Priority chain opaque; homologs translucent species colors unless Homolog pLDDT is on.
- pLDDT from PDB B-factors: ≥90 dark blue, 70–90 cyan, 50–70 yellow, <50 orange.
- Section mode: color by annotated section.
- Conservation mode: identity / BLOSUM62 of the priority residue vs both homologs.
- Hover residue: highlight + **dashed line** to each aligned homolog Cα that exists.
- Click residue: **select / pin, do not `zoomTo`**. This was an explicit product decision.
- Isolate: hide residues outside visible sections; leave a faint backbone for orientation.
- Color key overlay on the canvas; hover it for the fit note (core range, RMSD, n Cα, what was omitted from the fit).
- Ligands: separate PDB files already in the overlay frame; toggled independently.
- Reset view control. Left-drag rotate, scroll zoom, right-click focus — document this in the key.
- Loading copy: `Loading AlphaFold models…` until PDBs are in.

### 3.6 Right panel (`hover-panel`)

**Empty state** (nothing hovered/pinned): explain the current trio, species colors, that superposition is a **core** fit, RMSD numbers, and that ligand toggles have citations.

**Pinned / hovered residue:**

1. Section color dot + section title.
2. Mono ranges: priority range · homolog A range or `none` · homolog B range or `none`.
3. **Function** — `RichCopy` of `segment.function` written for the **priority virus**. Residue names in the prose (`G294`, `His58`, `Pro293`) are buttons that jump to that residue. Citation tokens (`Wu, Hsu & Chen 2005`) open a popover with the **full citation**, then a link to `https://doi.org/...`.
4. **Homologs in this window** — `segment.homologNote` (what the other viruses are doing here, including “no pair”). Same clickable residues and citations.
5. **BLOSUM62 key** always visible on **one line**: `BLOSUM62 −4 [red→grey→green ramp] +4`. On that **same line**, a small switch: **Residue Δ**, default **off**.
6. When Residue Δ is on: chips for **every non-identical** substitution in this section vs each homolog (the list is long; that is why the toggle exists). Chip color = BLOSUM62 (clamp −4..+4, red negative, green positive). Tooltip: `BLOSUM62 +N` plus a short chemical reason (`Pro lost`, `aromatic lost`, …). Click chip → jump to that priority residue.
7. Identity / similarity bars per homolog: `{pct} id · {pct} sim · n= · +ins`.
8. **Three residue cards** (priority + two homologs): gene name in species color, `M1` (aa + number), pLDDT dot, and a score line `M→M +5` (or `F→Y +3`). **Do not** print `identical` / `similar` / `dissimilar`. **Do not** add a hover ring/border on these cards. Hidden chain: card says `Hidden`. No MSA pair: `no pair at Q355`.
9. Ligand notes when a ligand is on, via `RichCopy`.

Keyboard: ←/→ walk the **priority** sequence; Esc clears pin and Show all. Ignore keys when typing in an input.

---

## 4. Feature inventory — every behavior you must keep

Copy these; do not “simplify.”

- [ ] Lazy `fetch` of the current trio’s `viewer.json` (TK app: `/data/viewer.json`).
- [ ] Load error panel if JSON missing.
- [ ] Chain checkboxes with species-colored boxes.
- [ ] Color modes pLDDT / Section / Conservation.
- [ ] Homolog pLDDT switch.
- [ ] Ligand switches with citation tooltips; TK ligands are HSV **crystal** poses in the overlay frame, not EBV/KSHV docks.
- [ ] Isolate cores + Show all + per-section Isolate.
- [ ] Nested isolate (child ranges inside a parent range stay visible).
- [ ] Full-height 16px check strip, vertical-center box, full-strip tint when checked.
- [ ] Click title = focus first residue, no camera zoom.
- [ ] Sequence strip + optional homolog rows.
- [ ] Hover / pin / Esc / arrow keys.
- [ ] Dashed Cα guides to homologs.
- [ ] Right-panel function + homolog note + BLOSUM key + Residue Δ + three quiet residue cards.
- [ ] Clickable residue tokens in copy.
- [ ] Clickable citations: popover full cite → DOI. Catalog in `lib/citations.ts` (longer patterns first so “Wu, Hsu & Chen 2005” wins over “Wu 2005”).
- [ ] Mobile section sheet.
- [ ] Desktop and ~390px layouts.
- [ ] `npm run dev` on an uncommon host/port (`next dev -H 127.0.0.1 -p 4317` in the TK app).
- [ ] Railway: `npm run start`, `PORT`, Dockerfile or Nixpacks.
- [ ] README that states the overlay thesis, how to rebuild data, and how ligands were seated.

TK-only extras that stay in the gold-standard repo and should remain **available when the selected gene is BXLF1/ORF21/UL23**:

- Sandwich-triad docking panel in `tk_structure/docking/` (flexible full panel is the quoted table).
- Five-TK homology workbook (`tk_homology/`).
- Explicit 1KIM / 1VTK ligand transform notes (Wild 1995 called it ATP; Wild 1997 corrected to ADP).

---

## 5. Superposition and homology math (do not freestyle)

### 5.1 Why not a global fit

HSV-1 TK is a globular kinase. EBV and KSHV add a long, poorly ordered N-terminus. Fitting all 607 EBV residues onto HSV smears that extra domain across the overlay. The TK viewer **fits only the kinase core**.

**TK numbers (must reproduce if you rebuild BXLF1):**

- Core fit window: EBV **291–561**
- Iterative Cα cutoff: **3.5 Å** on MSA-paired residues
- KSHV: **0.93 Å**, **263** Cα
- HSV-1: **1.44 Å**, **170** Cα
- N-termini are **omitted from the superposition**, so each appears in AlphaFold’s geometry relative to its own kinase domain

### 5.2 General rule for any protein

1. MSA: `mafft --amino --localpair --maxiterate 1000`.
2. Map MSA columns ↔ residue numbers for each chain.
3. Choose a **core window** on the priority sequence:
   - Prefer an experimental domain cut (Gill 2007 kinase 244–561; a published protease domain; polymerase catalytic palm).
   - Else the longest high-pLDDT island shared by the homologs (median pLDDT ≥ 70, length ≥ 60).
   - Else skip superposition and show models in their own frames with a banner: `No shared globular core — models are not overlaid.`
4. Kabsch on paired Cα in that window; drop pairs worse than 3.5 Å; iterate until stable (same as `build_viewer_data.py`).
5. Apply the rotation/translation to the **whole** homolog chain and to any ligand that came from that homolog’s crystal frame.
6. Store `fit.core`, per-homolog `{n, rmsd}`, and a human `note` explaining what was left out.

### 5.3 Scores

- Identity = identical residues / MSA columns ungapped in **both** sequences of the pair.
- Similarity = BLOSUM62 **> 0** on those same columns (not ≥ 0).
- Per-section homology uses only columns that fall inside the section’s priority range.
- Residue Δ chips: every pair with `aa_priority != aa_homolog` in that window (no silent slice of 6 or 14). Default hidden behind the toggle.
- `similar` boolean in JSON may remain for conservation coloring; **do not show the word** on residue cards.

### 5.4 Overlay PDB immutability

Once a trio is fitted and checked, do not regenerate those PDBs unless the MSA or core window intentionally changed. Annotation-only rebuilds should rewrite `viewer.json` homology text **without** rewriting PDB coordinates (the TK pipeline already supports a homology-only path — preserve it).

---

## 6. Gene selection UI (top-left) — design this carefully

The header title is the most valuable 200px in the app. It must answer: **which proteins am I looking at, in which virus’s language?**

### 6.1 Controls

**A. Priority segmented control** — `EBV` | `KSHV` | `HSV-1`

- Sets: primary sequence strip, residue numbering, pLDDT-on-priority, function prose, keyboard walk, isolate ranges.
- Switching priority on the **same homologous trio** does **not** reload PDBs; it reindexes `residues[]` onto that chain and swaps which copy is `function` vs `homologNote`.
- If the user is on an EBV-unique protein (EBNA1) and clicks HSV-1 priority, keep the protein, show `No HSV-1 homolog` in the trio chips, and do not invent an overlay.

**B. Gene combobox** (searchable)

- Placeholder: `Search gene, function, UniProt…`
- Groups (in this order): Latency · Immune modulation · Immediate-early / RTA-like · Nucleotide metabolism · Replication enzymes · Capsid / portal / terminase · Tegument · Envelope glycoproteins · Other / uncharacterized.
- Each row shows: **priority gene name**, short function (`thymidine kinase`), UniProt, length, and two homolog chips (`ORF21`, `UL23`) or a muted `—`.
- Typeahead matches: BXLF1, TK, P03177, “thymidine”, “centriole”, and cited trio function / homolog-note text from `/data/function-search.json`. Queries `oriP` and `AT hook` find EBNA1.
- Opening the picker fetches `catalog.json` (already loaded) plus that one compact search index. Do not fetch every `/data/trios/*.json` when the picker opens. Selecting a gene still lazy-loads that one trio.
- Keyboard: type, arrows, enter.

**C. Trio identity chips** (always visible next to the combobox)

```
[EBV  BXLF1 ✓]  [KSHV ORF21 ✓]  [HSV-1 UL23 ✓]
```

or

```
[EBV  EBNA1 ✓]  [KSHV —]  [HSV-1 —]
```

Clicking a filled chip toggles that chain’s visibility (same as today’s checkboxes — you may merge them to avoid duplication). A missing homolog chip is not clickable.

**D. URL state** so a paper can link in:

`/?gene=BXLF1&priority=ebv`

`/?gene=ORF21&priority=kshv`

`/?gene=EBNA1&priority=ebv`

### 6.2 What not to do

- Do not use a three-level nested `<select>` of 80 ORFs with no search.
- Do not put the gene picker in a modal that hides the structure.
- Do not list 80 ribbons in the 3D view.
- Do not auto-pick a random HSV gene when none is homologous.

---

## 7. Research protocol — how to cut a protein into sections

This is the part that makes the TK browser feel like a paper rather than InterPro. Repeat it for every protein. Budget real literature time. Shallow UniProt dumps are a **fallback with a badge**, not the product.

### 7.1 Sources, in order

1. **Primary papers** on that protein (PubMed, the last 5–10 years plus the canonical 1990s–2000s genetics papers).
2. Crystal / cryo-EM complexes (RCSB): catalytic residues, ligand contacts, domain boundaries from a real chain break or protease cleavage.
3. **UniProt** canonical entry (features: domain, motif, binding site, PTM, mutagenesis) — use as a checklist, then rewrite in this project’s voice.
4. **ViralZone**, ICTV, van Regenmortel / Davison herpesvirus core-gene tables for homolog calls.
5. AlphaFold pLDDT and (if available) PAE — for disorder vs globule, **not** for naming a motif.
6. Reviews only to find the primary papers.

### 7.2 Homolog call

A homolog is a **reciprocal** relationship at the herpesvirus core-gene or documented positional-ortholog level, not “kind of looks like a kinase.”

- Core genes (DNA polymerase, gB, MCP, helicase-primase, …): always attempt EBV ↔ KSHV ↔ HSV-1.
- Gamma-specific (LANA / EBNA1 are **not** orthologs in sequence or fold — do not overlay them). EBNA1 may sit next to a note “KSHV genome-maintenance analog: LANA/ORF73 (not superimposed).”
- Unique genes: ship with one chain and `homologs: []`.

Document every homolog with: gene, UniProt, strain, %id, %sim, core window, literature source for the pairing.

### 7.3 How to choose section cuts (the TK method)

Work along the priority sequence from N- to C-terminus. Cut when **biology** changes, not when a helix ends.

Typical cut types (use only those that apply):

- Experimental domain boundary (Gill: 1–243 dispensable for kinase and centriole; 244–270 strict targeting fragment; RVPI 267–270 necessary not sufficient; 562–607 tight ring).
- Named motif (P-loop GxxxxGK[T/S], DRH, PTAP, NLS, zinc finger, leucine zipper, oriP binding repeats).
- Catalytic / ligand-contact cluster from a structure or mutagenesis paper (Wu Sites 1–6; Wild/Champness pocket residues).
- Localization signal vs catalytic body vs accessory lobe.
- Insertions unique to one virus (gamma N-terminal domains).
- Scaffold stretches **with honest copy**: “No published point mutant in this window; holds motif A relative to motif B.”

Grain: TK has **20 sections** on 607 aa. That is the target density for a well-studied enzyme. A 1000-aa polymerase can have more. An unstudied 80-aa protein might have 3 (disordered N, one globular island, C-tail) plus a confidence badge.

**Never** leave a well-studied enzyme as two lobes.

### 7.4 Function copy (voice)

Write like the TK `SEGMENTS` strings in `tk_structure/build_viewer_data.py`:

- Short. Measured. Named residues. Named paper.
- Say what was **not** shown (“analogy, not a measured interaction”; “No published EBV Glu317 mutant”).
- Homolog note is a separate paragraph: conserved chemistry vs different job (KSHV TK Y65/Y85/Y120 autophosphorylation vs EBV nucleoside kinase).
- Current debate belongs here when it exists (HSV-1 1VTK ligand is ADP after in-crystal turnover, not ATP).

### 7.5 Citation catalog

Every `Author year` in copy must resolve in `lib/citations.ts`:

```ts
{ id, patterns: string[], full: string, doi: string }
```

Longer patterns first. Popover shows `full`, then `<a href="https://doi.org/{doi}">`. No DOI: link PubMed. Do not invent DOIs.

Seed the TK citations (already in the gold-standard repo): Wu 2005 10.1021/bi0484872; Wu 2004; Gustafson 1998; Gill 2007/2005/2015; Wild 1997/1995; Champness 1998; Balasubramaniam 1990; Degreve 1998.

### 7.6 Annotation confidence (show in the section header)

| Level | Meaning |
| --- | --- |
| `literature` | Domain cut and function from a paper or structure |
| `uniprot` | UniProt feature, not yet rewritten from the paper |
| `interpro` | HMM/domain database |
| `predicted` | pLDDT island or MSA conservation only |

The TK BXLF1 set is `literature`. Auto-seeded proteome entries start as `uniprot`/`predicted` and must be visually quieter until a human/agent literature pass upgrades them.

### 7.7 Ligands

Seat a ligand **only if**:

- An experimental complex exists (PDB), **or**
- A published docking protocol in this project produced a pose you are willing to label `docked, not crystal`.

Transform crystal ligands with the **same** rotation as that chain’s core fit (TK: dT from 1KIM, ADP from 1VTK in the HSV frame → overlay).

Examples of legitimate later ligands (verify PDB IDs at build time; do not trust this list blindly):

- HSV TK: thymidine / analogs (1KIM, 1KI2, …), ADP (1VTK)
- HSV UL13 / EBV BGLF4 / KSHV ORF36: ATP if a nucleotide complex exists; otherwise omit
- Proteases, terminases: peptide or DNA if a complex exists

Kinase with no complex: **no** thymidine toggle.

---

## 8. Data model (generalize `lib/types.ts`)

```ts
type VirusId = "ebv" | "kshv" | "hsv";
type Priority = VirusId;

type GeneRecord = {
  id: string;                 // "BXLF1"
  virus: VirusId;
  gene: string;
  proteinName: string;
  uniprot: string;
  length: number;
  strain: string;
  group: string;              // latency | glycoprotein | ...
  homologs: Partial<Record<VirusId, string>>; // gene ids
  alphafold?: string;         // accession or local pdb
  pdbExperimental?: string[];
  ligands: LigandId[];
  hasCore: boolean;
  annotation: "literature" | "uniprot" | "interpro" | "predicted";
};

type TrioViewer = {
  priority: Priority;
  genes: Record<VirusId, ProteinMeta | null>;
  fit: null | { core: [number, number]; /* per homolog rmsd */ note: string };
  sequences: Partial<Record<VirusId, string>>;
  msa: Partial<Record<VirusId, string>>;
  segments: Segment[];        // ranges stored per virus
  residues: Residue[];        // indexed in priority numbering
  ligands?: Record<string, LigandMeta>;
  sources: string;
};
```

On disk:

```
public/data/catalog.json          # all genes, homolog graph, groups
public/data/function-search.json  # compact picker index of cited function and homologNote text
public/data/trios/{id}.json       # e.g. BXLF1.json  (id = priority gene or trio key)
public/structures/{id}/*.pdb
pipeline/                         # python + Colab
annotations/{gene}.md             # literature notes + citation list
```

Lazy load: combobox reads `catalog.json` (~tens of KB) and `function-search.json`. Do not fetch every trio JSON when the picker opens. Selecting a gene fetches `trios/{id}.json` + PDBs. Rebuild the search index from existing trio `function` and `homologNote` strings with `npm run function-search`; do not invent function sentences.

---

## 9. Pipeline / Colab (see also `docs/COLAB_PIPELINE.md`)

Heavy work is **offline**:

1. Build `catalog.json` from UniProt proteomes (EBV B95-8 UP000153037 or the P031* set; KSHV GK18; HSV-1 strain 17).
2. Attach homologs from a curated table (start from Davison core genes + ViralZone; hand-fix gamma uniques).
3. Download AlphaFold PDBs (EBI AF DB) or ColabFold when missing.
4. MAFFT each trio.
5. Core detection + Kabsch + write overlay PDBs + `trios/{id}.json` with UniProt features as `predicted`/`uniprot` sections.
6. Literature pass upgrades `annotations/{gene}.md` and section `function` strings.

Ship a Google Colab that runs steps 3–5 given `catalog.json`. Local `python3 pipeline/build_trio.py --gene BXLF1` must work without Colab.

---

## 10. Gold-standard BXLF1 sections (reproduce this grain)

Priority EBV, core 291–561. Groups: `front`, `address`, `kinase`.

| id | group | EBV | Title (short) |
| --- | --- | --- | --- |
| front | front | 1–243 | Front half — disordered N-terminal domain |
| ptap | front | 123–126 | PTAP tetrapeptide inside the front half |
| approach | address | 244–266 | Approach to the address |
| rvpi | address | 267–270 | RVPI — the four-codon address word |
| hinge | address | 271–290 | Last approach to the ATP loop |
| ploop | kinase | 291–298 | ATP loop / Site 1 (P-loop) |
| connector | kinase | 299–315 | Chain between ATP loop and catalytic base |
| base | kinase | 316–324 | Catalytic-base loop / Site 2 |
| wall | kinase | 325–354 | Wall of the thymidine pocket |
| qmkf | kinase | 355–358 | Glutamine and the first face of the stack |
| to-drh | kinase | 359–390 | Approach to the DRH motif |
| drh | kinase | 391–395 | HDRHL / Site 3 |
| turn | kinase | 396–400 | Loop into the stacking helix |
| stack | kinase | 401–406 | Stacking helix / Site 4 |
| crossover | kinase | 407–444 | Crossing the domain to the lid |
| lid | kinase | 445–455 | Arginine lid / Site 5 |
| body | kinase | 456–517 | Body of the kinase behind the lid |
| site6 | kinase | 518–523 | Remote helix / Site 6 |
| core-end | kinase | 524–561 | End of the kinase core |
| lobe | address | 562–607 | Closing lobe |

Copy function/homologNote **verbatim** from `tk_structure/build_viewer_data.py` for this trio. Do not paraphrase Gill/Wu/Wild.

KSHV-priority rewrite of the **same** overlay: function column cites Gill 2005/2015 (cytoplasmic network, Y65/Y85/Y120, polyproline 141–175, not centrosomal). HSV-1-priority: Wild/Champness/Degreve (NLS, Met128/Tyr172/His58, Gln125, nuclear TK).

---

## 11. Suggested first-wave genes (literature depth, not a dump)

Implement BXLF1 first (copy TK browser data). Then, one well-studied protein at a time. Verify UniProt accessions at build time.

**Do both viruses.** HSV-1 only when homologous.

Nucleotide metabolism / kinases: BXLF1/ORF21/UL23 (done); BGLF4/ORF36/UL13 (viral PK); BORF2+BaRF1 / ORF60+ORF61 / UL39+UL40 (RNR); BLLF3/ORF54/UL50 (dUTPase).

Replication: BALF5/ORF9/UL30 (DNA pol); BMRF1/ORF59/UL42 (processivity); BBLF4/ORF44/UL5; BSLF1/ORF56/UL52; BBLF2/3 / ORF40/41 / UL8; BKRF3/ORF46/UL2 (UDG).

Structural: BcLF1/ORF25/UL19 (MCP); BALF4/ORF8/UL27 (gB); BXLF2/ORF22/UL22 (gH); BLLF1 (gp350, EBV-unique).

Latency / IE (usually **no** 3-way overlay): EBNA1; LMP1; BZLF1; BRLF1; KSHV ORF73 LANA; ORF50 RTA; K1; K15; vFLIP; vCyclin; vIL6.

For unique proteins: single ribbon + literature sections + empty homolog chips.

Mark anything not yet literature-passed `uniprot`/`predicted`.

---

## 12. Definition of done

**Minimum shippable proteome app**

1. Next.js app with the TK chrome (header, 16.5rem / canvas / 20rem, sequence, hover panel).
2. Gene combobox + priority control + URL `?gene=&priority=`.
3. Homolog sequence toggle (off = one row).
4. `catalog.json` listing **all** EBV and KSHV canonical proteins with homolog links where curated.
5. BXLF1 trio at full TK fidelity (same sections, same overlay PDBs, same ligands, same citations).
6. Isolate cores only when `hasCore`.
7. Pipeline script + Colab notebook that can build a new trio from UniProt+AlphaFold+MAFFT.
8. README + this prompt in `docs/`.
9. Public GitHub repo; Railway optional.

**Done for a given non-TK protein**

- Homolog call cited or explicitly `none`.
- Core window justified (paper or pLDDT island).
- Sections at TK-like grain **or** a visible confidence badge explaining why not.
- Function text with DOIs.
- No zoom on click, Residue Δ toggle, quiet residue cards, 16px check strip.

---

## 13. Workflow for a human + agent team

1. Freeze the TK browser as the style guide (this already exists).
2. Curate `catalog.json` homolog graph (a day of ViralZone/UniProt, not a BLAST dump).
3. Run Colab/local pipeline for all trios → predicted sections.
4. Literature-pass proteins in the first-wave list; upgrade confidence.
5. Only then expand to the long tail.
6. Never let the pipeline overwrite a `literature` annotation file.

If time is limited, a catalog + BXLF1 + pipeline + 3–5 first-wave proteins is a real product. Eighty shallow InterPro tracks is not.
