import { type ReactNode } from "react";
import { Button } from "@mantine/core";
import { useDiagram } from "../../context/DiagramContext.tsx";
import ExportMenu from "./components/ExportMenu.tsx";
import ImportJSON from "./components/importJSON.tsx";
import TourBtn from "./components/TourBtn.tsx";
import PackageIcon from "../../assets/icons/package.svg?react";
import ToggleDays from "./components/ToggleDays.tsx";

export default function ToolBar(): ReactNode {
  const { addStep } = useDiagram();

  return (
    <div
      className={
        "flex flex-col gap-2 sticky top-0 z-10 p-3 justify-center items-center w-full"
      }
    >
      <div className={"flex flex-row flex-wrap gap-1 justify-center"}>
        <div
          id={"tour-target-1"}
          className={"flex flex-row flex-wrap gap-1 justify-center"}
        >
          <Button
            onClick={() =>
              addStep(crypto.randomUUID(), "Primary step", "primary")
            }
            leftSection={<PackageIcon width={"20"} fill={"currentColor"} />}
          >
            Ajouter un bloc primaire
          </Button>
          <Button
            onClick={() =>
              addStep(crypto.randomUUID(), "Secondary step", "secondary")
            }
            leftSection={<PackageIcon width={"20"} fill={"currentColor"} />}
          >
            Ajouter un bloc secondaire
          </Button>
        </div>
        <TourBtn />
      </div>
      <div className={"flex flex-row flex-wrap gap-1 justify-center"}>
        <ImportJSON />
        <ExportMenu />
      </div>
      <ToggleDays />
    </div>
  );
}
