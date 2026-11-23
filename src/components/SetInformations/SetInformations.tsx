import {type ReactNode} from "react";
import {useDiagram} from "../../context/DiagramContext.tsx";
import {TextInput} from "@mantine/core";

export default function SetInformations(): ReactNode {

    const { setTitle, title, description, setDescription } = useDiagram();

    return <div className={"flex flex-col p-5 md:flex-row gap-3 mt-5 justify-center"}>
        <TextInput label={"Nom du diagramme"} value={title} onChange={(event) => setTitle(event.currentTarget.value)} />
        <TextInput label={"Description du diagramme"} value={description} onChange={(event) => setDescription(event.currentTarget.value)} />
    </div>
}