import { pdf } from "@react-pdf/renderer";
import DiagramPdf from "./DiagramPdf.tsx";
import type { Diagram } from "../../types/diagram.types.ts";

function slugify(text: string): string {
    return text
        .normalize("NFD")
        .replace(/[̀-ͯ]/g, "")
        .toLowerCase()
        .replace(/[^a-z0-9]+/g, "-")
        .replace(/^-+|-+$/g, "");
}

export async function downloadDiagramPdf(data: Diagram) {
    const blob = await pdf(<DiagramPdf data={data} />).toBlob();
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = `${slugify(data.title) || "diagramme"}.pdf`;
    a.click();
    URL.revokeObjectURL(url);
}
