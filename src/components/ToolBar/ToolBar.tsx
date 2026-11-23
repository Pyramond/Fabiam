import { type ReactNode, useState } from "react";
import { Button } from "@mantine/core";
import {useDiagram} from "../../context/DiagramContext.tsx";

export default function ToolBar(): ReactNode {

    const { addStep, title, description, steps } = useDiagram();
    const [pdfLoading, setPdfLoading] = useState(false);

    async function exportPdf() {
        setPdfLoading(true);
        try {
            const { downloadDiagramPdf } = await import("../DiagramPdf/downloadDiagramPdf.tsx");
            await downloadDiagramPdf({ title, description, steps });
        } catch (error) {
            console.error("Erreur lors de la génération du PDF", error);
        } finally {
            setPdfLoading(false);
        }
    }

    return <div className={"flex flex-row gap-1"}>
        <Button onClick={() => addStep(crypto.randomUUID(), "Primary step", "primary")}>Ajouter un bloc primaire</Button>
        <Button onClick={() => addStep(crypto.randomUUID(), "Secondary step", "secondary")}>Ajouter un bloc secondaire</Button>
        <Button>Importer .JSON</Button>
        <Button>Exporter .JSON</Button>
        <Button onClick={exportPdf} loading={pdfLoading} disabled={steps.length === 0}>Exporter .PDF</Button>
        <Button>Exporter .PNG</Button>
    </div>
}
