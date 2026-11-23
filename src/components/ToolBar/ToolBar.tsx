import type {ReactNode} from "react";
import { Button } from "@mantine/core";
import {useDiagram} from "../../context/DiagramContext.tsx";

export default function ToolBar(): ReactNode {

    const { addStep } = useDiagram();

    return <div className={"flex flex-row gap-1"}>
        <Button onClick={() => addStep(crypto.randomUUID(), "Primary step", "primary")}>Ajouter un bloc primaire</Button>
        <Button onClick={() => addStep(crypto.randomUUID(), "Secondary step", "secondary")}>Ajouter un bloc secondaire</Button>
        <Button>Importer .JSON</Button>
        <Button>Exporter .JSON</Button>
        <Button>Exporter .PDF</Button>
        <Button>Exporter .PNG</Button>
    </div>
}