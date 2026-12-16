import { type ReactNode, useState } from "react";
import { ActionIcon, Button, Modal, TextInput } from "@mantine/core";
import { useDisclosure } from "@mantine/hooks";
import { useDiagram } from "../../../context/DiagramContext.tsx";
import type { Step } from "../../../types/diagram.types.ts";
import WriteIcon from "../../../assets/icons/write.svg?react";

export default function ParameterBtn({ step }: { step: Step }): ReactNode {
  const [opened, { open, close }] = useDisclosure(false);
  const [draft, setDraft] = useState<string>("");
  const { updateParameter, removeParameter } = useDiagram();

  function handleOpen() {
    setDraft(step.parameter ?? "");
    open();
  }

  function handleDelete() {
    removeParameter(step.id);
    close();
  }

  function handleValidate() {
    updateParameter(step.id, draft);
    close();
  }

  return (
    <>
      <Modal opened={opened} onClose={close} title="Ajouter un paramètre">
        <TextInput
          label={"Ajouter un paramètre"}
          value={draft}
          onChange={(event) => setDraft(event.currentTarget.value)}
        />

        <div className={"flex flex-row gap-2 mt-2 justify-end"}>
          <Button color={"red"} onClick={handleDelete}>
            Supprimer
          </Button>
          <Button onClick={handleValidate}>Valider</Button>
        </div>
      </Modal>

      <ActionIcon
        variant={`${step.parameter ? "outline" : "transparent"}`}
        onClick={handleOpen}
        id={"tour-target-5"}
      >
        <WriteIcon width={20} height={20} />
      </ActionIcon>
    </>
  );
}
