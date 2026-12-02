import type { Diagram } from "../../types/diagram.types.ts";
import {
  W,
  CX,
  BOX_W,
  SIDE_W,
  SIDE_IN_X,
  SIDE_OUT_X,
  BLUE,
  BLACK,
  SIDE_TEXT,
  PARAMETER_TEXT,
  DAY_W,
  DAY_TEXT,
  BRACE_W,
  bracePath,
  computeLayout,
  type TextStyle,
} from "../../utils/diagramLayout.ts";
import { slugify } from "../../utils/slugify.ts";

const SCALE = 3;
const PADDING = 30;
const FONT = "Helvetica, Arial, sans-serif";
const TITLE_SIZE = 14;
const DESC_SIZE = 9;
const DESC_LINE_H = 12;
// Espace entre le texte d'une entrée/sortie et sa flèche.
const LABEL_GAP = 3;

function wrapToWidth(
  ctx: CanvasRenderingContext2D,
  text: string,
  maxWidth: number,
): string[] {
  const lines: string[] = [];
  for (const raw of text.split("\n")) {
    let current = "";
    for (const word of raw.split(/\s+/).filter(Boolean)) {
      const candidate = current ? `${current} ${word}` : word;
      if (current && ctx.measureText(candidate).width > maxWidth) {
        lines.push(current);
        current = word;
      } else {
        current = candidate;
      }
    }
    lines.push(current);
  }
  return lines;
}

function drawLabel(
  ctx: CanvasRenderingContext2D,
  lines: string[],
  cx: number,
  cy: number,
  style: TextStyle,
  color: string,
  align: CanvasTextAlign = "center",
) {
  ctx.fillStyle = color;
  ctx.font = `${style.bold ? "bold " : ""}${style.size}px ${FONT}`;
  ctx.textAlign = align;
  ctx.textBaseline = "alphabetic";
  const first = cy - ((lines.length - 1) * style.lineH) / 2 + style.size * 0.35;
  lines.forEach((line, i) => ctx.fillText(line, cx, first + i * style.lineH));
}

function drawArrow(
  ctx: CanvasRenderingContext2D,
  x1: number,
  y1: number,
  x2: number,
  y2: number,
  color = BLACK,
) {
  const angle = Math.atan2(y2 - y1, x2 - x1);
  const len = 5;
  const spread = 0.45;
  ctx.strokeStyle = color;
  ctx.fillStyle = color;
  ctx.lineWidth = 0.8;
  ctx.beginPath();
  ctx.moveTo(x1, y1);
  ctx.lineTo(x2, y2);
  ctx.stroke();
  ctx.beginPath();
  ctx.moveTo(x2, y2);
  ctx.lineTo(
    x2 - len * Math.cos(angle - spread),
    y2 - len * Math.sin(angle - spread),
  );
  ctx.lineTo(
    x2 - len * Math.cos(angle + spread),
    y2 - len * Math.sin(angle + spread),
  );
  ctx.closePath();
  ctx.fill();
}

// Aligne la case sur la grille de pixels réels pour que les 4 bordures aient la même netteté.
function drawBox(
  ctx: CanvasRenderingContext2D,
  x: number,
  y: number,
  w: number,
  h: number,
  fill: string,
  stroke: string,
  lineWidth: number,
) {
  const m = ctx.getTransform();
  const devLw = Math.max(1, Math.round(lineWidth * SCALE));
  const offset = devLw % 2 === 1 ? 0.5 : 0;
  const snap = (v: number, origin: number) =>
    (Math.round(v * SCALE + origin) + offset - origin) / SCALE;
  const x1 = snap(x, m.e);
  const y1 = snap(y, m.f);
  const x2 = snap(x + w, m.e);
  const y2 = snap(y + h, m.f);
  ctx.beginPath();
  ctx.rect(x1, y1, x2 - x1, y2 - y1);
  ctx.fillStyle = fill;
  ctx.fill();
  ctx.strokeStyle = stroke;
  ctx.lineWidth = devLw / SCALE;
  ctx.stroke();
}

function renderDiagram(data: Diagram): HTMLCanvasElement {
  const canvas = document.createElement("canvas");
  const ctx = canvas.getContext("2d");
  if (!ctx) throw new Error("Canvas 2D non disponible");

  const title = data.title || "DIAGRAMME DE FABRICATION";
  ctx.font = `${DESC_SIZE}px ${FONT}`;
  const descLines = data.description
    ? wrapToWidth(ctx, data.description, W)
    : [];
  const headerH = TITLE_SIZE + 6 + descLines.length * DESC_LINE_H + 16;

  const {
    items,
    height: diagramH,
    width: diagramW,
    offsetX,
    days,
  } = computeLayout(data.steps, data.enableDays);
  const width = diagramW + PADDING * 2;
  const height = PADDING * 2 + headerH + diagramH;

  canvas.width = Math.ceil(width * SCALE);
  canvas.height = Math.ceil(height * SCALE);
  ctx.scale(SCALE, SCALE);

  ctx.fillStyle = "#FFFFFF";
  ctx.fillRect(0, 0, width, height);

  ctx.fillStyle = BLACK;
  ctx.textAlign = "left";
  ctx.textBaseline = "top";
  ctx.font = `bold ${TITLE_SIZE}px ${FONT}`;
  ctx.fillText(title, PADDING, PADDING);
  ctx.font = `${DESC_SIZE}px ${FONT}`;
  descLines.forEach((line, i) =>
    ctx.fillText(line, PADDING, PADDING + TITLE_SIZE + 6 + i * DESC_LINE_H),
  );

  ctx.translate(PADDING, PADDING + headerH);

  const braceX = DAY_W - 6;
  days.forEach((group) => {
    ctx.strokeStyle = BLUE;
    ctx.lineWidth = 1;
    ctx.lineJoin = "round";
    ctx.stroke(new Path2D(bracePath(braceX, group.top, group.bottom)));
    drawLabel(
      ctx,
      [group.label],
      braceX - BRACE_W - 3,
      (group.top + group.bottom) / 2,
      DAY_TEXT,
      BLACK,
      "right",
    );
  });

  ctx.translate(offsetX, 0);

  const left = CX - BOX_W / 2;
  const right = CX + BOX_W / 2;

  items.forEach((item, i) => {
    const centerY = item.y + item.h / 2;
    const next = items[i + 1];

    drawBox(ctx, left, item.y, BOX_W, item.h, "#FFFFFF", BLACK, 0.5);
    drawLabel(ctx, item.lines, CX, centerY, item.text, BLACK);

    if (next) drawArrow(ctx, CX, item.y + item.h, CX, next.y);

    if (item.inBox) {
      drawLabel(
        ctx,
        item.inBox.lines,
        SIDE_IN_X + SIDE_W - LABEL_GAP,
        centerY,
        SIDE_TEXT,
        BLACK,
        "right",
      );
      drawArrow(ctx, SIDE_IN_X + SIDE_W, centerY, left, centerY);
    }

    if (item.outBox) {
      drawLabel(
        ctx,
        item.outBox.lines,
        SIDE_OUT_X + LABEL_GAP,
        centerY,
        SIDE_TEXT,
        BLACK,
        "left",
      );
      drawArrow(ctx, right, centerY, SIDE_OUT_X, centerY);
    }

    if (item.parameter) {
      drawLabel(
        ctx,
        item.parameter.lines,
        item.parameter.x,
        centerY,
        PARAMETER_TEXT,
        BLUE,
        "left",
      );
    }
  });

  return canvas;
}

export async function downloadDiagramPng(data: Diagram) {
  const canvas = renderDiagram(data);
  const blob = await new Promise<Blob | null>((resolve) =>
    canvas.toBlob(resolve, "image/png"),
  );
  if (!blob) throw new Error("Impossible de générer le PNG");
  const url = URL.createObjectURL(blob);
  const a = document.createElement("a");
  a.href = url;
  a.download = `${slugify(data.title) || "diagramme"}.png`;
  a.click();
  URL.revokeObjectURL(url);
}
