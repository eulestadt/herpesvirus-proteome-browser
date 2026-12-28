export type MolAtom = {
  resi: number;
  resn: string;
  atom: string;
  chain: string;
  b: number;
  x: number;
  y: number;
  z: number;
  model?: number | { id?: number };
};

export type MolViewer = {
  addModel: (data: string, format: string) => unknown;
  setStyle: (sel: object, style: object) => void;
  addStyle: (sel: object, style: object) => void;
  setHoverable: (
    sel: object,
    hoverable: boolean,
    onHover: (atom: MolAtom, viewer: MolViewer) => void,
    onUnhover: (atom: MolAtom, viewer: MolViewer) => void,
  ) => void;
  setClickable: (
    sel: object,
    clickable: boolean,
    onClick: (atom: MolAtom, viewer: MolViewer) => void,
  ) => void;
  setHoverDuration: (ms: number) => void;
  addCylinder: (spec: object) => unknown;
  addSphere: (spec: object) => unknown;
  addLabel: (text: string, spec: object) => unknown;
  removeAllShapes: () => void;
  removeAllLabels: () => void;
  zoomTo: (sel?: object, animationDuration?: number) => void;
  zoom: (factor: number, duration?: number) => void;
  translate: (x: number, y: number, duration?: number) => void;
  rotate: (angle: number, axis?: string, duration?: number) => void;
  resize: () => void;
  render: () => void;
  show?: () => void;
  clear: () => void;
  selectedAtoms: (sel: object) => MolAtom[];
  userContextMenuHandler?: (
    atom: MolAtom | null,
    x: number,
    y: number,
    intersects: unknown,
    ev: Event,
  ) => void;
};

declare global {
  interface Window {
    $3Dmol?: {
      createViewer: (
        element: HTMLElement,
        config?: Record<string, unknown>,
      ) => MolViewer;
    };
  }
}

let loadPromise: Promise<NonNullable<Window["$3Dmol"]>> | null = null;

export function load3Dmol(): Promise<NonNullable<Window["$3Dmol"]>> {
  if (typeof window === "undefined") {
    return Promise.reject(new Error("3Dmol is browser-only"));
  }
  if (window.$3Dmol) return Promise.resolve(window.$3Dmol);
  if (loadPromise) return loadPromise;
  loadPromise = new Promise((resolve, reject) => {
    const existing = document.querySelector<HTMLScriptElement>(
      "script[data-3dmol]",
    );
    const onReady = () => {
      if (window.$3Dmol) resolve(window.$3Dmol);
      else reject(new Error("3Dmol loaded without $3Dmol"));
    };
    if (existing) {
      existing.addEventListener("load", onReady);
      existing.addEventListener("error", () =>
        reject(new Error("Failed to load 3Dmol")),
      );
      return;
    }
    const script = document.createElement("script");
    script.src = "/vendor/3Dmol-min.js";
    script.async = true;
    script.dataset.threedmol = "true";
    script.setAttribute("data-3dmol", "true");
    script.onload = onReady;
    script.onerror = () => reject(new Error("Failed to load 3Dmol"));
    document.head.appendChild(script);
  });
  return loadPromise;
}
