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
  updateDay: (id: string, day: number | undefined) => void;
  applyDayToFollowing: (id: string) => void;
};

const DiagramContext = createContext<DiagramContextType | null>(null);

export function DiagramContextProvider({ children }: { children: ReactNode }) {
  const [title, setTitle] = useState<string>("");
  const [description, setDescription] = useState<string>("");
  const [steps, setSteps] = useState<Step[]>(() => [
    { id: crypto.randomUUID(), label: "Premier bloc", kind: "primary" },
  ]);
  const [enableDays, setEnableDaysState] = useState<boolean>(false);

  function setEnableDays(value: boolean) {
    setEnableDaysState(value);
    if (value) {
      setSteps((prev) =>
        prev.map((step) =>
          step.day === undefined ? { ...step, day: 1 } : step,
        ),
      );
    }
  }

  function addStep(id: string, label: string, kind: "primary" | "secondary") {
    setSteps([
      ...steps,
      {
        id: id,
        label: label,
        kind: kind,
        ...(enableDays ? { day: 1 } : {}),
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
    setEnableDaysState(diagram.enableDays ?? false);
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

  function updateDay(id: string, day: number | undefined) {
    setSteps((prev) =>
      prev.map((step) => (step.id === id ? { ...step, day } : step)),
    );
  }

  function applyDayToFollowing(id: string) {
    setSteps((prev) => {
      const index = prev.findIndex((step) => step.id === id);
      if (index === -1) return prev;
      const day = prev[index].day;
      return prev.map((step, i) => (i > index ? { ...step, day } : step));
    });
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
        updateDay,
        applyDayToFollowing,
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
