import {RouteContext} from "../src/Context/RouteContext/RouteContext";
import HandleRoutes from "./Components/Routes/Routes.jsx";
import Splash from "./Components/Splash/Splash.jsx";
import { useContext } from "react";
import "./App.css";
import Register from "./Pages/Register";

function App() {
    const { splash } = useContext(RouteContext); //
    return splash ? <Splash /> : <HandleRoutes />;
}

export default App;
