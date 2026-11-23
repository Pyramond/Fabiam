import { type ReactNode } from "react";
import { Menu } from "@mantine/core";
import { useDiagram } from "../../../context/DiagramContext.tsx";
import { downloadDiagramPng } from "../../DiagramPng/downloadDiagramPng.ts";

export default function ExportPNG(): ReactNode {

    const { title, description, steps } = useDiagram();

    async function exportPng() {
        try {
            await downloadDiagramPng({ title, description, steps });
        } catch (error) {
            console.error("Erreur lors de la génération du PNG", error);
        }
    }

    return <Menu.Item onClick={exportPng}>PNG</Menu.Item>
}
