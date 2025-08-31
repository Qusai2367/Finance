import { RouteContext } from "../Context/RouteContext/RouteContext";
import Header from "../Components/Header/Header";
import { useContext } from "react";

const Home = () => {
    const { logout } = useContext(RouteContext);
    //  console.log("login value  is ", logout);

    return (
        <>
            <div className="spacing">
                <button onClick={logout}>Logout</button>
            </div>
        </>
    );
};

export default Home;