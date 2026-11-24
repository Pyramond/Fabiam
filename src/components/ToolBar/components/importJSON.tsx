import { Button, FileButton, Group, Modal, Text } from "@mantine/core";
import { type ReactNode, useRef, useState } from "react";
import { useDiagram } from "../../../context/DiagramContext.tsx";
import type { Diagram } from "../../../types/diagram.types.ts";
import { parseDiagram } from "../../../utils/parseDiagram.ts";
import ImportIcon from "../../../assets/icons/import.svg?react"

export default function ImportJSON(): ReactNode {

    const { steps, loadDiagram } = useDiagram();
    const resetRef = useRef<() => void>(null);
    const [error, setError] = useState<string | null>(null);
    const [pending, setPending] = useState<Diagram | null>(null);

    function apply(diagram: Diagram) {
        loadDiagram(diagram);
        document.title = diagram.title ? `Fabiam ${diagram.title}` : "Fabiam";
        setPending(null);
    }

    async function onFile(file: File | null) {
        resetRef.current?.();
        if (!file) return;

        try {
            const diagram = parseDiagram(await file.text());
            if (steps.length > 0) setPending(diagram);
            else apply(diagram);
        } catch (e) {
            setError(e instanceof Error ? e.message : "Impossible de lire le fichier.");
        }
    }

    return <>
        <FileButton resetRef={resetRef} onChange={onFile} accept="application/json,.json">
            {(props) => <Button {...props} variant={"light"} leftSection={<ImportIcon width={20} height={20} fill={"currentColor"} />}>Importer JSON</Button>}
        </FileButton>

        <Modal opened={error !== null} onClose={() => setError(null)} title="Import impossible" centered>
            <Text size="sm">{error}</Text>
            <Group justify="flex-end" mt="md">
                <Button onClick={() => setError(null)}>OK</Button>
            </Group>
        </Modal>

        <Modal opened={pending !== null} onClose={() => setPending(null)} title="Remplacer le diagramme ?" centered>
            <Text size="sm">Le diagramme actuel sera remplacé par celui du fichier importé.</Text>
            <Group justify="flex-end" mt="md">
                <Button variant="defimage/pngault" onClick={() => setPending(null)}>Annuler</Button>
                <Button color="red" onClick={() => pending && apply(pending)}>Remplacer</Button>
            </Group>
        </Modal>
    </>
}
