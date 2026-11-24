import { useDiagram } from "../../context/DiagramContext.tsx";
import {ActionIcon, Button, NumberInput, TextInput} from "@mantine/core";
import { ArcherContainer, ArcherElement } from 'react-archer';
import LeftIcon from "../../assets/icons/left.svg?react";
import RightIcon from "../../assets/icons/right.svg?react";
import BinIcon from "../../assets/icons/bin.svg?react";
import TextIcon from "../../assets/icons/text.svg?react";


export default function DiagramPreview() {

    const { steps, updateStepLabel, removeStep, updateInNode, updateOutNode, toggleInNode, toggleOutNode, movePosition } = useDiagram()

    return <ArcherContainer className={"m-10"}>
        {steps.map((step,index) => (
            <div key={step.id} className={"grid grid-cols-[11rem_15rem_11rem] items-center gap-5 mb-15"}>
                <div>

                {step.inNode !== undefined && <div className={"w-44 rounded-lg border border-dashed border-emerald-500 bg-emerald-50 px-2 py-1 shadow-sm"}>
                    <span className={"block text-center text-[10px] font-semibold uppercase tracking-wider text-emerald-700"}>Entrée</span>
                    <TextInput
                        variant="unstyled"
                        value={step.inNode}
                        onChange={(event) => updateInNode(event.currentTarget.value, step.id)}
                        size={"sm"}
                        placeholder={"Entrée…"}
                        styles={{ input: { textAlign: "center", fontWeight: 500 } }}
                    />
                </div>}

                </div>
                <ArcherElement
                    id={step.id}
                    relations={index < steps.length - 1 ? [ { targetId: steps[index + 1].id } ] : []}
                >
                <div className={`w-60 flex flex-col justify-center gap-2 rounded-xl border border-t-4 bg-white p-3 shadow-sm ${step.kind === "primary"
                    ? "border-blue-200 border-t-blue-600"
                    : "border-neutral-200 border-t-neutral-400"}`}>

                    <Button onClick={() => console.log(steps)}>dzd</Button>

                    <div className={"flex flex-row justify-between"}>
                        <NumberInput
                            className={"w-15"}
                            min={1}
                            max={steps.length}
                            allowDecimal={false}
                            clampBehavior={"strict"}
                            size={"sm"}
                            value={index + 1}
                            onChange={(value) => {
                                if (typeof value !== "number") return;
                                movePosition(index, value - 1);
                            }}
                        />

                        <ActionIcon variant={"transparent"}>
                            <TextIcon width={20} height={20} />
                        </ActionIcon>
                    </div>

                    <TextInput
                        variant="unstyled"
                        value={step.label}
                        onChange={(event) => updateStepLabel(step.id, event.currentTarget.value)}
                        size={"lg"}
                        styles={{ input: { textAlign: "center" } }}
                        id={"tour-target-2"}
                    />
                    <div className={"flex flex-row gap-1 w-full"} id={"tour-target-3"}>
                        <Button variant={"light"} className={"flex-1"} onClick={() => toggleInNode(step.id)} leftSection={<LeftIcon width={20} height={20} />}>Entrée</Button>
                        <Button variant={"light"} className={"flex-1"} onClick={() => toggleOutNode(step.id)} rightSection={<RightIcon width={20} height={20} />}>Sortie</Button>
                    </div>
                    <Button variant={"light"} color={"red"} onClick={() => removeStep(step.id)} leftSection={<BinIcon width={20} height={20} />}>Supprimer</Button>
                </div>
                </ArcherElement>
                <div>

                {step.outNode !== undefined && <div className={"w-44 rounded-lg border border-dashed border-amber-500 bg-amber-50 px-2 py-1 shadow-sm"}>
                    <span className={"block text-center text-[10px] font-semibold uppercase tracking-wider text-amber-700"}>Sortie</span>
                    <TextInput
                        variant="unstyled"
                        value={step.outNode}
                        onChange={(event) => updateOutNode(event.currentTarget.value, step.id)}
                        size={"sm"}
                        placeholder={"Sortie…"}
                        styles={{ input: { textAlign: "center", fontWeight: 500 } }}
                    />
                </div>}

                </div>
            </div>
        ))}
    </ArcherContainer>
}