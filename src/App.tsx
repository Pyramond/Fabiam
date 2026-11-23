import './App.css'
import { Title } from "@mantine/core";
import SetInformations from "./components/SetInformations/SetInformations.tsx";

function App() {

  return (
    <>
      <Title className={"text-center"}>Diagramme de fabrication</Title>
        <SetInformations />
    </>
  )
}

export default App
