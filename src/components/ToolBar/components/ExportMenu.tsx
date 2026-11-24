import type {ReactNode} from "react";
import {Button, Menu} from "@mantine/core";
import {useDiagram} from "../../../context/DiagramContext.tsx";
import ExportPDF from "./ExportPDF.tsx";
import ExportJSON from "./ExportJSON.tsx";
import ExportPNG from "./ExportPNG.tsx";
import ExportIcon from "../../../assets/icons/export.svg?react"

export default function ExportMenu(): ReactNode {

    const { steps } = useDiagram();

    return <Menu shadow="md" width={200} id={"tour-target-7"}>
        <Menu.Target>
            <Button
                disabled={steps.length === 0}
                leftSection={<ExportIcon width={20} height={20} fill={"currentColor"} />}
            >
                Exporter
            </Button>
        </Menu.Target>

        <Menu.Dropdown>
            <ExportPDF />
            <ExportPNG />
            <ExportJSON />

        </Menu.Dropdown>
    </Menu>
}