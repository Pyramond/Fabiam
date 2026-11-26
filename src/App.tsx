import "./App.css";
import SetInformations from "./components/SetInformations/SetInformations.tsx";
import ToolBar from "./components/ToolBar/ToolBar.tsx";
import DiagramPreview from "./components/DiagramPreview/DiagramPreview.tsx";
import Header from "./components/Header/Header.tsx";

function App() {
  return (
    <div className={"flex flex-col items-center justify-center"}>
      <Header />
      <SetInformations />
      <ToolBar />
      <DiagramPreview />
    </div>
  );
}

export default App;
