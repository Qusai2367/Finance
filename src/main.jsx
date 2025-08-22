import InputProvideContext from "./Context/InputsContext/InputProvideContext";
import RouteProvider from "./Context/RouteContext/RouteContext";
import { createRoot } from "react-dom/client";
import { BrowserRouter } from "react-router";
import { StrictMode } from "react";
import App from "./App.jsx";
import "./index.css";




createRoot(document.getElementById("root")).render(
    <StrictMode>
        <BrowserRouter>
            <RouteProvider>
                <InputProvideContext>
                    <App />
                </InputProvideContext>
            </RouteProvider>
        </BrowserRouter>
    </StrictMode>
);
