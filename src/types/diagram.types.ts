export type Step = {
  id: string;
  label: string;
  kind: "primary" | "secondary";
  inNode?: string;
  outNode?: string;
  parameter?: string;
  day?: number;
};
export type Branch = { label: string; result: string };
export type Diagram = {
  title: string;
  description: string;
  steps: Step[];
  branches?: Branch[];
  enableDays?: boolean;
};
