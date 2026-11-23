import { useDiagram } from "../../context/DiagramContext.tsx";
import {Button, TextInput} from "@mantine/core";

export default function DiagramPreview() {

    const { steps, updateStepLabel, removeStep } = useDiagram()

    return <div className={"m-10"}>
        {steps.map((step) => (
            <div key={step.id} className="border border-black bg-neutral-50 w-60 h-30 mb-15 flex flex-col justify-center p-2">
                <TextInput
                    variant="unstyled"
                    value={step.label}
                    onChange={(event) => updateStepLabel(step.id, event.currentTarget.value)}
                    size={"lg"}
                    styles={{ input: { textAlign: "center" } }}
                />
                <Button variant={"light"} color={"red"} onClick={() => removeStep(step.id)}>Supprimer</Button>
            </div>
        ))}
    </div>
}