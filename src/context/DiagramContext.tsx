import { createContext, type ReactNode, useContext, useState } from "react";
import type { Diagram, Step } from "../types/diagram.types.ts";

type DiagramContextType = {
  title: string;
  description: string;
  setTitle: (title: string) => void;
  setDescription: (subtitle: string) => void;
  steps: Step[];
  addStep: (id: string, label: string, kind: "primary" | "secondary") => void;
  removeLastStep: () => void;
  updateStepLabel: (id: string, label: string) => void;
  removeStep: (id: string) => void;
  updateInNode: (inNode: string, id: string) => void;
  updateOutNode: (outNode: string, id: string) => void;
  toggleInNode: (id: string) => void;
  toggleOutNode: (id: string) => void;
  loadDiagram: (diagram: Diagram) => void;
  movePosition: (oldPose: number, newPose: number) => void;
  updateParameter: (id: string, parameter: string) => void;
  removeParameter: (id: string) => void;
  enableDays: boolean;
  setEnableDays: (value: boolean) => void;
};

const DiagramContext = createContext<DiagramContextType | null>(null);

export function DiagramContextProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [steps, setSteps] = useState<Step[]>(() => [
    { id: crypto.randomUUID(), label: "Premier bloc", kind: "primary" },
  ]);
  const [enableDays, setEnableDays] = useState<boolean>(false);

  function addStep(id: string, label: string, kind: "primary" | "secondary") {
    setSteps([
      ...steps,
      {
        id: id,
        label: label,
        kind: kind,
      },
    ]);
  }

  function updateStepLabel(id: string, label: string) {
    setSteps((prev) =>
      prev.map((step) => (step.id === id ? { ...step, label } : step)),
    );
  }

  function removeLastStep() {}

  function removeStep(id: string) {
    setSteps(steps.filter((a) => a.id !== id));
  }

  function updateInNode(inNode: string, id: string) {
    setSteps((prev) =>
      prev.map((step) => (step.id === id ? { ...step, inNode } : step)),
    );
  }

  function updateOutNode(outNode: string, id: string) {
    setSteps((prev) =>
      prev.map((step) => (step.id === id ? { ...step, outNode } : step)),
    );
  }

  function toggleInNode(id: string) {
    setSteps((prev) =>
      prev.map((step) =>
        step.id === id
          ? {
              ...step,
              inNode: step.inNode === undefined ? "In node" : undefined,
            }
          : step,
      ),
    );
  }

  function toggleOutNode(id: string) {
    setSteps((prev) =>
      prev.map((step) =>
        step.id === id
          ? {
              ...step,
              outNode: step.outNode === undefined ? "Out node" : undefined,
            }
          : step,
      ),
    );
  }

  function loadDiagram(diagram: Diagram) {
    setTitle(diagram.title);
    setDescription(diagram.description);
    setSteps(diagram.steps);
  }

  function movePosition(oldPos: number, newPos: number): void {
    setSteps((prev) => {
      const to = Math.max(0, Math.min(prev.length - 1, newPos));
      if (oldPos < 0 || oldPos >= prev.length || oldPos === to) return prev;
      const copy = [...prev];
      const [moved] = copy.splice(oldPos, 1);
      copy.splice(to, 0, moved);
      return copy;
    });
  }

  function updateParameter(id: string, parameter: string) {
    const value = parameter.trim() === "" ? undefined : parameter;
    setSteps((prev) =>
      prev.map((step) =>
        step.id === id ? { ...step, parameter: value } : step,
      ),
    );
  }

  function removeParameter(id: string) {
    setSteps((prev) =>
      prev.map((step) =>
        step.id === id ? { ...step, parameter: undefined } : step,
      ),
    );
  }

  return (
    <DiagramContext.Provider
      value={{
        title,
        description,
        steps,
        enableDays,
        setTitle,
        setDescription,
        addStep,
        removeLastStep,
        updateStepLabel,
        removeStep,
        updateInNode,
        updateOutNode,
        toggleInNode,
        toggleOutNode,
        loadDiagram,
        movePosition,
        updateParameter,
        removeParameter,
        setEnableDays,
      }}
    >
      {children}
    </DiagramContext.Provider>
  );
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDiagram() {
  const context = useContext(DiagramContext);

  if (!context) {
    throw new Error("useContext must be used inside DiagramContextProvider");
  }

  return context;
}
