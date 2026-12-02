import type { Step } from "../types/diagram.types.ts";

export const W = 520;
export const CX = W / 2;
export const BOX_W = 230;
export const STEP_H = 20;
export const PROD_H = 26;
export const GAP = 14;
export const SIDE_W = 110;
export const SIDE_IN_X = 0;
export const SIDE_OUT_X = W - SIDE_W;
export const PARAMETER_GAP = 10;
export const PARAMETER_W = 120;
/** Colonne des jours, ajoutée à gauche du diagramme quand les jours sont activés. */
export const DAY_W = 55;
/** Largeur de l'accolade (de la pointe aux extrémités). */
export const BRACE_W = 7;

export const CYAN = "#CFF5F7";
export const BLUE = "#2B50F0";
export const BLACK = "#000000";

export type TextStyle = {
  size: number;
  bold: boolean;
  lineH: number;
  maxChars: number;
};

export const STEP_TEXT: TextStyle = {
  size: 6.5,
  bold: false,
  lineH: 8,
  maxChars: 50,
};
export const PROD_TEXT: TextStyle = {
  size: 8,
  bold: true,
  lineH: 10,
  maxChars: 40,
};
export const SIDE_TEXT: TextStyle = {
  size: 6.5,
  bold: false,
  lineH: 10,
  maxChars: 22,
};
export const DAY_TEXT: TextStyle = {
  size: 8,
  bold: true,
  lineH: 10,
  maxChars: 10,
};
export const PARAMETER_TEXT: TextStyle = {
  size: 6.5,
  bold: false,
  lineH: 8,
  maxChars: 32,
};

export function wrap(text: string, maxChars: number): string[] {
  const lines: string[] = [];
  for (const raw of (text.trim() || " ").split("\n")) {
    let current = "";
    for (const word of raw.split(/\s+/).filter(Boolean)) {
      if (!current) current = word;
      else if ((current + " " + word).length <= maxChars) current += " " + word;
      else {
        lines.push(current);
        current = word;
      }
    }
    lines.push(current);
  }
  return lines;
}

export type SideLayout = { lines: string[]; y: number; h: number };
/** Paramètre : texte aligné à gauche à partir de x, centré verticalement sur l'étape. */
export type ParameterLayout = { lines: string[]; x: number; h: number };
/** Groupe d'étapes consécutives d'un même jour, de top à bottom (repère du diagramme décalé). */
export type DayGroup = { label: string; top: number; bottom: number };
export type StepLayout = {
  step: Step;
  lines: string[];
  text: TextStyle;
  y: number;
  h: number;
  inBox?: SideLayout;
  outBox?: SideLayout;
  parameter?: ParameterLayout;
};

function sideBox(
  label: string | undefined,
  centerY: number,
): SideLayout | undefined {
  if (label === undefined) return undefined;
  const lines = wrap(label, SIDE_TEXT.maxChars);
  const h = lines.length * SIDE_TEXT.lineH + 14;
  return { lines, h, y: centerY - h / 2 };
}

// À droite de l'étape, ou à droite de la sortie s'il y en a une.
function parameterBlock(step: Step): ParameterLayout | undefined {
  if (step.parameter === undefined || step.parameter.trim() === "")
    return undefined;
  const lines = wrap(step.parameter, PARAMETER_TEXT.maxChars);
  const x =
    (step.outNode !== undefined ? SIDE_OUT_X + SIDE_W : CX + BOX_W / 2) +
    PARAMETER_GAP;
  return { lines, x, h: lines.length * PARAMETER_TEXT.lineH };
}

/**
 * Tracé d'une accolade « { » dont les extrémités sont en x (à droite)
 * et la pointe en x - BRACE_W, au milieu de [top, bottom].
 */
export function bracePath(x: number, top: number, bottom: number): string {
  const mid = (top + bottom) / 2;
  const xm = x - BRACE_W / 2;
  const xl = x - BRACE_W;
  const r = Math.min(4, (bottom - top) / 4);
  return [
    `M ${x} ${top}`,
    `Q ${xm} ${top} ${xm} ${top + r}`,
    `L ${xm} ${mid - r}`,
    `Q ${xm} ${mid} ${xl} ${mid}`,
    `Q ${xm} ${mid} ${xm} ${mid + r}`,
    `L ${xm} ${bottom - r}`,
    `Q ${xm} ${bottom} ${x} ${bottom}`,
  ].join(" ");
}

function dayGroups(steps: Step[], slots: { top: number; bottom: number }[]) {
  const groups: DayGroup[] = [];
  let current: (DayGroup & { day: number }) | null = null;
  steps.forEach((step, i) => {
    const { top, bottom } = slots[i];
    if (step.day === undefined) {
      current = null;
    } else if (current && current.day === step.day) {
      current.bottom = bottom;
    } else {
      current = { day: step.day, label: `Jour ${step.day}`, top, bottom };
      groups.push(current);
    }
  });
  return groups.map(({ label, top, bottom }) => ({ label, top, bottom }));
}

/**
 * Tout le diagramme est dessiné dans un repère décalé de offsetX vers la droite
 * (place de la colonne des jours) ; width inclut ce décalage.
 */
export function computeLayout(
  steps: Step[],
  showDays = false,
): {
  items: StepLayout[];
  height: number;
  width: number;
  offsetX: number;
  days: DayGroup[];
} {
  const items: StepLayout[] = [];
  const slots: { top: number; bottom: number }[] = [];
  let cursor = 0;
  let width = W;

  for (const step of steps) {
    const isPrimary = step.kind === "primary";
    const text = isPrimary ? PROD_TEXT : STEP_TEXT;
    const lines = wrap(step.label, text.maxChars);
    const h = Math.max(
      isPrimary ? PROD_H : STEP_H,
      lines.length * text.lineH + 10,
    );

    const inH =
      step.inNode !== undefined
        ? wrap(step.inNode, SIDE_TEXT.maxChars).length * SIDE_TEXT.lineH + 14
        : 0;
    const outH =
      step.outNode !== undefined
        ? wrap(step.outNode, SIDE_TEXT.maxChars).length * SIDE_TEXT.lineH + 14
        : 0;
    const parameter = parameterBlock(step);
    if (parameter) width = Math.max(width, parameter.x + PARAMETER_W);
    const slot = Math.max(h, inH, outH, parameter?.h ?? 0);

    const y = cursor + (slot - h) / 2;
    const centerY = y + h / 2;

    items.push({
      step,
      lines,
      text,
      y,
      h,
      inBox: sideBox(step.inNode, centerY),
      outBox: sideBox(step.outNode, centerY),
      parameter,
    });

    slots.push({ top: cursor, bottom: cursor + slot });
    cursor += slot + GAP;
  }

  const offsetX = showDays ? DAY_W : 0;
  return {
    items,
    height: Math.max(cursor - GAP, 1),
    width: width + offsetX,
    offsetX,
    days: showDays ? dayGroups(steps, slots) : [],
  };
}
