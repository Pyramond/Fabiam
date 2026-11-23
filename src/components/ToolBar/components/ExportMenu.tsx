import type {ReactNode} from "react";
import {Button, Menu} from "@mantine/core";
import {useDiagram} from "../../../context/DiagramContext.tsx";
import ExportPDF from "./ExportPDF.tsx";

export default function ExportMenu(): ReactNode {

    const { steps } = useDiagram();

    return <Menu shadow="md" width={200}>
        <Menu.Target>
            <Button disabled={steps.length === 0}>Exporter</Button>
        </Menu.Target>

        <Menu.Dropdown>
            <ExportPDF />
            <Menu.Item>PNG</Menu.Item>
            <Menu.Item>JSON</Menu.Item>

        </Menu.Dropdown>
    </Menu>
}