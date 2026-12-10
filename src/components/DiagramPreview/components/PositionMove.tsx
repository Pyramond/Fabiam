import type { ReactNode } from "react";
import { ActionIcon, NumberInput } from "@mantine/core";
import UpIcon from "../../../assets/icons/up.svg?react";
import DownIcon from "../../../assets/icons/down.svg?react";
import { useDiagram } from "../../../context/DiagramContext.tsx";

export default function PositionMove({ index }: { index: number }): ReactNode {
  const { steps, movePosition } = useDiagram();

  function moveUp() {
    if (index === 0) return;
    movePosition(index, index - 1);
  }

  function moveDown() {
    if (index === steps.length - 1) return;
    movePosition(index, index + 1);
  }

  const digits = String(steps.length).length;

  return (
    <div className={"flex flex-row items-center justify-center gap-1"}>
      <NumberInput
        style={{ width: `calc(${digits}ch + 1.625rem)` }}
        styles={{ input: { textAlign: "center", paddingInline: 0 } }}
        min={1}
        max={steps.length}
        allowDecimal={false}
        clampBehavior={"strict"}
        size={"sm"}
        value={index + 1}
        step={-1}
        onChange={(value) => {
          if (typeof value !== "number") return;
          movePosition(index, value - 1);
        }}
        id={"tour-target-4"}
        hideControls
      />
      <ActionIcon variant={"transparent"} onClick={moveUp}>
        <UpIcon width={15} height={15} />
      </ActionIcon>
      <ActionIcon variant={"transparent"} onClick={moveDown}>
        <DownIcon width={15} height={15} />
      </ActionIcon>
    </div>
  );
}
