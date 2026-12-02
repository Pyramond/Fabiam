import type { ReactNode } from "react";
import { Switch } from "@mantine/core";
import { useDiagram } from "../../../context/DiagramContext.tsx";

export default function ToggleDays(): ReactNode {
  const { enableDays, setEnableDays } = useDiagram();

  return (
    <Switch
      checked={enableDays}
      onChange={(event) => setEnableDays(event.currentTarget.checked)}
      label={"Activer les jours"}
    />
  );
}
