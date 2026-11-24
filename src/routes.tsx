import { createBrowserRouter } from "react-router";
import App from "./App.tsx";
import AboutPage from "./pages/AboutPage.tsx";

const router = createBrowserRouter([
    {
        path: "/",
        element: <App />,
    },
    {
        path: "/about",
        element: <AboutPage />,
    }
]);

export default router;