import './App.css'
import { Title } from "@mantine/core";
import SetInformations from "./components/SetInformations/SetInformations.tsx";
import ToolBar from "./components/ToolBar/ToolBar.tsx";
import DiagramPreview from "./components/DiagramPreview/DiagramPreview.tsx";

function App() {

  return (
    <div className={"flex flex-col items-center justify-center"}>
      <Title>Diagramme de fabrication</Title>
        <SetInformations />
        <ToolBar />
        <DiagramPreview />
    </div>
  )
}

export default App
