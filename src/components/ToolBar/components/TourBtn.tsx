import { type ReactNode, useState } from "react";
import { Button, Tour } from "@mantine/core";
import BookIcon from "../../../assets/icons/book.svg?react"

export default function TourBtn(): ReactNode {

    const [active, setActive] = useState<boolean>(false);
    const [step, setStep] = useState<number>(0);

    return <>

        <Button
            variant={"light"}
            onClick={() => { setStep(0); setActive(true); }}
            leftSection={<BookIcon width={20} height={20} fill={"currentColor"} />}
        >
            Guide
        </Button>

        <Tour active={active} step={step} onStepChange={setStep} onClose={() => setActive(false)}>
            <Tour.Step target="#tour-target-1" title="Étape 1">
                Créer un bloc primaire ou secondaire
            </Tour.Step>
            <Tour.Step target="#tour-target-2" title="Étape 2">
                Modifier le nom du bloc
            </Tour.Step>
            <Tour.Step target="#tour-target-3" title="Étape 3">
                Ajouter une entrée ou une sortie
            </Tour.Step>
            <Tour.Step target="#tour-target-4" title="Étape 4">
                Changer la position du bloc
            </Tour.Step>
            <Tour.Step target="#tour-target-5" title="Étape 5">
                Ajouter un commentaire
            </Tour.Step>
            <Tour.Step target="#tour-target-6" title="Étape 6">
                Supprimer un bloc
            </Tour.Step>
            <Tour.Step target="#tour-target-7" title="Étape 7">
                Exporter le diagramme dans le format de votre choix
            </Tour.Step>
        </Tour>
    </>
}