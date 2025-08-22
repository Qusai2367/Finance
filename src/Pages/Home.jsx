import {RouteContext} from "../Context/RouteContext/RouteContext";
import React, { useContext } from "react";

const Home = () => {
    const { logout } = useContext(RouteContext);
    //  console.log("login value  is ", logout);

    return (
        <>
            <div style={{ textAlign: "center" }}>
                <h1>Home Page</h1>
                <p>You are logged in ✅</p>
                <button onClick={logout}>Logout</button>
            </div>
        </>
    );
};

export default Home;
