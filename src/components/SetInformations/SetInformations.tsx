import { type ReactNode } from "react";
import { useDiagram } from "../../context/DiagramContext.tsx";
import { TextInput } from "@mantine/core";

export default function SetInformations(): ReactNode {
  const { setTitle, title, description, setDescription } = useDiagram();

  function onChange(value: string): void {
    setTitle(value);
    if (value === "") document.title = "Fabiam";
    document.title = `Fabiam ${value}`;
  }

  return (
    <div
      className={
        "flex flex-col w-full max-w-sm md:max-w-none md:w-auto p-5 md:flex-row gap-3 mt-5"
      }
    >
      <TextInput
        label={"Nom du diagramme"}
        value={title}
        onChange={(event) => onChange(event.currentTarget.value)}
      />
      <TextInput
        label={"Description du diagramme"}
        value={description}
        onChange={(event) => setDescription(event.currentTarget.value)}
      />
    </div>
  );
}
