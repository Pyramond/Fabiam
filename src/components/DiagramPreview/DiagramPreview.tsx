import { useDiagram } from "../../context/DiagramContext.tsx";
import { Button, TextInput } from "@mantine/core";
import { ArcherContainer, ArcherElement } from 'react-archer';

export default function DiagramPreview() {

    const { steps, updateStepLabel, removeStep } = useDiagram()

    return <ArcherContainer className={"m-10"}>
        {steps.map((step,index) => (
            <ArcherElement
                key={step.id}
                id={step.id}
                relations={index < steps.length - 1 ? [ { targetId: steps[index + 1].id } ] : []}
            >
                <div className={`${step.kind === "primary" ? "bg-blue-50" : "bg-neutral-50"} border border-black w-60 h-30 mb-15 flex flex-col justify-center p-2`}>
                    <TextInput
                        variant="unstyled"
                        value={step.label}
                        onChange={(event) => updateStepLabel(step.id, event.currentTarget.value)}
                        size={"lg"}
                        styles={{ input: { textAlign: "center" } }}
                    />
                    <Button variant={"light"} color={"red"} onClick={() => removeStep(step.id)}>Supprimer</Button>
                </div>
            </ArcherElement>
        ))}
    </ArcherContainer>
}