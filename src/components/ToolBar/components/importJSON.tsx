import { Button, FileButton } from "@mantine/core";
import {type ReactNode, useEffect, useState} from "react";

export default function ImportJSON():ReactNode{

    const [file, setFile] = useState<File | null>(null);

    useEffect(()=>{

    }, [file])

    return <FileButton onChange={setFile} accept="image/png">
        {(props) => <Button {...props} variant={"light"}>Importer JSON</Button>}
    </FileButton>
}