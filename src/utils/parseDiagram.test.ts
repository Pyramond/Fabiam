import { test, describe, expect } from "vitest";
import { parseDiagram } from "./parseDiagram";
import type { Diagram } from "../types/diagram.types.ts";

const DATA: Diagram = {
  title: "",
  description: "",
  enableDays: false,
  steps: [
    {
      id: "e2765ba6-45fd-4f67-8c31-9bce59b408ae",
      label: "Step  1",
      kind: "primary",
      inNode: "IN",
      outNode: "OUT",
    },
    {
      id: "74647d72-eb37-49fa-a81a-50ee1e57f6ce",
      label: "2 Step",
      kind: "secondary",
      inNode: "IN",
      parameter: "Parameter",
    },
    {
      id: "7a9a88db-49f4-40cc-a5bf-b66a56d07eff",
      label: "Dubstep",
      kind: "secondary",
      outNode: "OUT",
    },
  ],
};

describe("Testing errors", () => {
  test("Throw error if JSON is invalid", () => {
    expect(() => parseDiagram('{ "title": "", "description": "" ')).toThrow(
      "Le fichier n'est pas un JSON valide.",
    );
  });

  test("Throw error if Steps is missing", () => {
    expect(() => {
      // eslint-disable-next-line @typescript-eslint/no-unused-vars
      const { steps, ...diagram } = DATA;
      parseDiagram(JSON.stringify(diagram));
    }).toThrow("Le champ « steps » est manquant ou n'est pas une liste.");
  });

  test("Throw error if Steps is not an array", () => {
    expect(() => {
      const diagram = structuredClone(DATA);
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      diagram.steps = "";
      parseDiagram(JSON.stringify(diagram));
    }).toThrow("Le champ « steps » est manquant ou n'est pas une liste.");
  });

  test("Throw error if a step is a string", () => {
    expect(() => {
      const diagram = structuredClone(DATA);
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      diagram.steps.push("");
      parseDiagram(JSON.stringify(diagram));
    }).toThrow("steps[3] doit être un objet.");
  });

  test("Throw error if steps[0] label is not a string", () => {
    expect(() => {
      const diagram = structuredClone(DATA);
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      diagram.steps[0].label = 2;
      parseDiagram(JSON.stringify(diagram));
    }).toThrow("steps[0].label doit être une chaîne de caractères.");
  });

  test("Throw error if a step is a string", () => {
    expect(() => {
      const diagram = structuredClone(DATA);
      // eslint-disable-next-line @typescript-eslint/ban-ts-comment
      // @ts-expect-error
      diagram.steps[0].kind = "test";
      parseDiagram(JSON.stringify(diagram));
    }).toThrow("steps[0].kind doit valoir « primary » ou « secondary ».");
  });
});

describe("Testing successfully", () => {
  test("Return Diagram object from JSON diagram", () => {
    expect(parseDiagram(JSON.stringify(DATA))).toEqual(DATA);
  });
});
