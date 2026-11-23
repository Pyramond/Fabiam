import {createContext, type ReactNode, useContext, useState} from "react";

type DiagramContextType = {
    title: string;
    description: string;
    setTitle: (title: string) => void;
    setDescription: (subtitle: string) => void;
}

const DiagramContext = createContext<DiagramContextType | null>(null);

export function DiagramContextProvider({ children }: { children: ReactNode }) {

    const [title, setTitle] = useState<string>("");
    const [description, setDescription] = useState<string>("");

    return (
        <DiagramContext.Provider value={{ title, description, setTitle, setDescription }}>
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