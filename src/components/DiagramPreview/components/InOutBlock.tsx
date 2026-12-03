import type { Step } from "../../../types/diagram.types.ts";
import type { ReactNode } from "react";
import { TextInput } from "@mantine/core";
import { useDiagram } from "../../../context/DiagramContext.tsx";

export default function InOutBlock({
  step,
  side,
}: {
  step: Step;
  side: "in" | "out";
}): ReactNode {
  const { updateInNode, updateOutNode } = useDiagram();

  if (step.inNode !== undefined && side === "in") {
    return (
      <div
        className={
          "w-full md:w-44 rounded-lg border border-dashed border-emerald-500 bg-emerald-50 px-2 py-1 shadow-sm"
        }
      >
        <span
          className={
            "block text-center text-[10px] font-semibold uppercase tracking-wider text-emerald-700"
          }
        >
          Entrée
        </span>
        <TextInput
          variant="unstyled"
          value={step.inNode}
          onChange={(event) => updateInNode(event.currentTarget.value, step.id)}
          size={"sm"}
          placeholder={"Entrée…"}
          styles={{ input: { textAlign: "center", fontWeight: 500 } }}
        />
      </div>
    );
  }

  if (step.outNode !== undefined && side === "out") {
    return (
      <div
        className={
          "w-full md:w-44 rounded-lg border border-dashed border-amber-500 bg-amber-50 px-2 py-1 shadow-sm"
        }
      >
        <span
          className={
            "block text-center text-[10px] font-semibold uppercase tracking-wider text-amber-700"
          }
        >
          Sortie
        </span>
        <TextInput
          variant="unstyled"
          value={step.outNode}
          onChange={(event) =>
            updateOutNode(event.currentTarget.value, step.id)
          }
          size={"sm"}
          placeholder={"Sortie…"}
          styles={{ input: { textAlign: "center", fontWeight: 500 } }}
        />
      </div>
    );
  }

  return null;
}
