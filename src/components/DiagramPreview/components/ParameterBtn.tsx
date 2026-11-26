import { type ReactNode, useState } from "react";
import { ActionIcon, Button, Modal, TextInput } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useDiagram } from "../../../context/DiagramContext.tsx";
import WriteIcon from "../../../assets/icons/write.svg?react";

export default function ParameterBtn({ id }: { id:string }): ReactNode {

    const [opened, { open, close }] = useDisclosure(false);
    const [parameter, setParameter] = useState<string>("");
    const { updateParameter, removeParameter } = useDiagram();

    function handleDelete() {
        removeParameter(id);
        setParameter("");
        close();
    }

    function handleValidate() {
        updateParameter(id, parameter);
        close();
    }

    return <>

        <Modal opened={opened} onClose={close} title="Ajouter un paramètre">

            <TextInput
                label={"Ajouter un paramètre"}
                value={parameter}
                onChange={(event) => setParameter(event.currentTarget.value)}
            />

            <div className={"flex flex-row gap-2 mt-2 justify-end"}>
                <Button color={"red"} onClick={handleDelete}>Supprimer</Button>
                <Button onClick={handleValidate}>Valider</Button>
            </div>

        </Modal>


        <ActionIcon variant={`${parameter === "" ? "transparent" : "outline"}`} onClick={open} id={"tour-target-5"}>
            <WriteIcon width={20} height={20} />
        </ActionIcon>
    </>
}