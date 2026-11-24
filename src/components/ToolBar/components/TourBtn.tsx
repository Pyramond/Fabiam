import {type ReactNode, useState} from "react";
import {Button, Tour} from "@mantine/core";

export default function TourBtn(): ReactNode {

    const [active, setActive] = useState<boolean>(false);
    const [step, setStep] = useState<number>(0);

    return <>

        <Button
            variant={"light"}
            onClick={() => { setStep(0); setActive(true); }}
        >
            Guide
        </Button>

        <Tour active={active} step={step} onStepChange={setStep} onClose={() => setActive(false)}>
            <Tour.Step target="#tour-target-1" title="Étape 1">
                Créer un bloc primaire ou secondaire.
            </Tour.Step>
            <Tour.Step target="#tour-target-2" title="Étape 2">
                Modifier le nom du bloc.
            </Tour.Step>
            <Tour.Step target="#tour-target-3" title="Étape 3">
                Ajouter une entrée ou une sortie.
            </Tour.Step>
            <Tour.Step target="#tour-target-4" title="Étape 4">
                Exporter le diagramme dans le format de votre choix.
            </Tour.Step>
        </Tour>
    </>
}