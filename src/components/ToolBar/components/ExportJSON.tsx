import { type ReactNode } from "react";
import { Menu } from "@mantine/core";
import { useDiagram } from "../../../context/DiagramContext.tsx";
import type { Diagram } from "../../../types/diagram.types.ts";
import { slugify } from "../../../utils/slugify.ts";
import JsonIcon from "../../../assets/icons/json.svg?react";

export default function ExportJSON(): ReactNode {

    const { title, description, steps } = useDiagram();

    function exportJSON() {
        const data: Diagram = { title, description, steps };
        const blob = new Blob([JSON.stringify(data, null, 2)], { type: "application/json" });
        const url = URL.createObjectURL(blob);
        const a = document.createElement("a");
        a.href = url;
        a.download = `${slugify(title) || "diagramme"}.json`;
        a.click();
        URL.revokeObjectURL(url);
    }

    return <Menu.Item
        onClick={exportJSON}
        leftSection={<JsonIcon width={20} height={20} />}
    >
        JSON
    </Menu.Item>
}
