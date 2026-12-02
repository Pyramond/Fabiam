import type { Diagram, Step } from "../types/diagram.types.ts";

function isRecord(value: unknown): value is Record<string, unknown> {
  return typeof value === "object" && value !== null && !Array.isArray(value);
}

function optionalString(value: unknown, field: string): string | undefined {
  if (value === undefined || value === null) return undefined;
  if (typeof value !== "string")
    throw new Error(`« ${field} » doit être une chaîne de caractères.`);
  return value;
}

export function parseDiagram(text: string): Diagram {
  let raw: unknown;
  try {
    raw = JSON.parse(text);
  } catch {
    throw new Error("Le fichier n'est pas un JSON valide.");
  }

  if (!isRecord(raw))
    throw new Error("Le fichier doit contenir un objet JSON.");
  if (!Array.isArray(raw.steps))
    throw new Error("Le champ « steps » est manquant ou n'est pas une liste.");

  const seenIds = new Set<string>();
  const steps: Step[] = raw.steps.map((value, index) => {
    const where = `steps[${index}]`;
    if (!isRecord(value)) throw new Error(`${where} doit être un objet.`);
    if (typeof value.label !== "string")
      throw new Error(`${where}.label doit être une chaîne de caractères.`);
    if (value.kind !== "primary" && value.kind !== "secondary") {
      throw new Error(
        `${where}.kind doit valoir « primary » ou « secondary ».`,
      );
    }

    let id =
      typeof value.id === "string" && value.id ? value.id : crypto.randomUUID();
    if (seenIds.has(id)) id = crypto.randomUUID();
    seenIds.add(id);

    const step: Step = { id, label: value.label, kind: value.kind };
    const inNode = optionalString(value.inNode, `${where}.inNode`);
    const outNode = optionalString(value.outNode, `${where}.outNode`);
    if (inNode !== undefined) step.inNode = inNode;
    if (outNode !== undefined) step.outNode = outNode;
    const parameter = optionalString(value.parameter, `${where}.parameter`);
    if (parameter !== undefined) step.parameter = parameter;
    if (value.day !== undefined && value.day !== null) {
      if (
        typeof value.day !== "number" ||
        !Number.isInteger(value.day) ||
        value.day < 0
      )
        throw new Error(`${where}.day doit être un entier positif.`);
      step.day = value.day;
    }
    return step;
  });

  return {
    title: optionalString(raw.title, "title") ?? "",
    description: optionalString(raw.description, "description") ?? "",
    steps,
    enableDays: raw.enableDays === true,
  };
}
