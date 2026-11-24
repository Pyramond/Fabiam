import {type ReactNode, useState} from "react";
import {ActionIcon, Button, Modal, TextInput} from "@mantine/core";
import TextIcon from "../../../assets/icons/text.svg?react";
import { useDisclosure } from "@mantine/hooks";
import {useDiagram} from "../../../context/DiagramContext.tsx";

export default function CommentaryBtn({ id }: { id:string }): ReactNode {

    const [opened, { open, close }] = useDisclosure(false);
    const [commentary, setCommentary] = useState<string>("");
    const { updateCommentary, removeCommentary } = useDiagram();

    function handleDelete() {
        removeCommentary(id);
        setCommentary("");
        close();
    }

    function handleValidate() {
        updateCommentary(id, commentary);
        close();
    }

    return <>

        <Modal opened={opened} onClose={close} title="Ajouter un commentaire">

            <TextInput
                label={"Ajouter un commentaire"}
                value={commentary}
                onChange={(event) => setCommentary(event.currentTarget.value)}
            />

            <div className={"flex flex-row gap-2 mt-2 justify-end"}>
                <Button color={"red"} onClick={handleDelete}>Supprimer</Button>
                <Button onClick={handleValidate}>Valider</Button>
            </div>

        </Modal>


        <ActionIcon variant={`${commentary === "" ? "transparent" : "outline"}`} onClick={open} id={"tour-target-5"}>
            <TextIcon width={20} height={20} />
        </ActionIcon>
    </>
}