import {createContext, type ReactNode, useContext, useState} from "react";

type DiagramContextType = {
    title: string;
    subtitle: string;
    setTitle: (title: string) => void;
    setSubtitle: (subtitle: string) => void;
}

const DiagramContext = createContext<DiagramContextType | null>(null);

export function DiagramContextProvider({ children }: { children: ReactNode }) {

    const [title, setTitle] = useState<string>("Diagram");
    const [subtitle, setSubtitle] = useState<string>("Diagram subtitle");

    return (
        <DiagramContext.Provider value={{ title, subtitle, setTitle, setSubtitle }}>
            {children}
        </DiagramContext.Provider>
    )
}

export function useDiagram() {
    const context = useContext(DiagramContext);

    if (!context) {
        throw new Error("useContext must be used inside DiagramContextProvider");
    }

    return context;
}