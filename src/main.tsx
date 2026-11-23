import { StrictMode } from 'react'
import { createRoot } from 'react-dom/client'
import './index.css'
import { RouterProvider } from "react-router/dom";
import router from "./routes.tsx";
import '@mantine/core/styles.css';
import {MantineProvider} from "@mantine/core";
import { DiagramContextProvider } from "./context/DiagramContext.tsx";

createRoot(document.getElementById('root')!).render(
  <StrictMode>
    <MantineProvider>
        <DiagramContextProvider>
            <RouterProvider router={router} />
        </DiagramContextProvider>
    </MantineProvider>
  </StrictMode>,
)
