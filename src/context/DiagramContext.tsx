import { createContext, type ReactNode, useContext, useState } from "react";
import type { Step } from "../types/diagram.types.ts"

type DiagramContextType = {
    title: string;
    description: string;
    setTitle: (title: string) => void;
    setDescription: (subtitle: string) => void;
    steps: Step[];
    addStep: (id: string, label:string, kind: "primary" | "secondary") => void;
    removeLastStep: () => void;
}

const DiagramContext = createContext<DiagramContextType | null>(null);

export function DiagramContextProvider({ children }: { children: ReactNode }) {

    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");
    const [steps, setSteps] = useState<Step[]>([]);

    function addStep(id: string, label:string, kind: "primary" | "secondary") {
        setSteps([...steps, {
            id: id,
            label: label,
            kind: kind,
        }])
    }

    function removeLastStep() {}

    return (
        <DiagramContext.Provider value={{ title, description, steps, setTitle, setDescription, addStep, removeLastStep }}>
            {children}
        </DiagramContext.Provider>
    )
}

// eslint-disable-next-line react-refresh/only-export-components
export function useDiagram() {
    const context = useContext(DiagramContext);

    if (!context) {
        throw new Error("useContext must be used inside DiagramContextProvider");
    }

    return context;
}