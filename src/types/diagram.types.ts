export type Step = { id: string; label: string; kind: "primary" | "secondary" };
export type SideNode = { label: string; side: "in" | "out"; to: string[] };
export type Branch = { label: string; result: string };
export type Diagram = {
    title: string;
    description: string;
    steps: Step[];
    sides: SideNode[];
    branches?: Branch[];
};