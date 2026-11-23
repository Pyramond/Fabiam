import {type ReactNode, useState} from "react";
import {Menu} from "@mantine/core";
import {useDiagram} from "../../../context/DiagramContext.tsx";

export default function ExportPDF(): ReactNode {

    const { title, description, steps } = useDiagram();
    const [pdfLoading, setPdfLoading] = useState(false);

    async function exportPdf() {
        setPdfLoading(true);
        try {
            const { downloadDiagramPdf } = await import("../../DiagramPdf/downloadDiagramPdf.tsx");
            await downloadDiagramPdf({ title, description, steps });
        } catch (error) {
            console.error("Erreur lors de la génération du PDF", error);
        } finally {
            setPdfLoading(false);
        }
    }

    return <Menu.Item disabled={pdfLoading} onClick={exportPdf}>PDF</Menu.Item>
}