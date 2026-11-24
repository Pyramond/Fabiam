import type {ReactNode} from "react";
import {Button, Menu} from "@mantine/core";
import {useDiagram} from "../../../context/DiagramContext.tsx";
import ExportPDF from "./ExportPDF.tsx";
import ExportJSON from "./ExportJSON.tsx";
import ExportPNG from "./ExportPNG.tsx";

export default function ExportMenu(): ReactNode {

    const { steps } = useDiagram();

    return <Menu shadow="md" width={200} id={"tour-target-4"}>
        <Menu.Target>
            <Button disabled={steps.length === 0}>Exporter</Button>
        </Menu.Target>

        <Menu.Dropdown>
            <ExportPDF />
            <ExportPNG />
            <ExportJSON />

        </Menu.Dropdown>
    </Menu>
}