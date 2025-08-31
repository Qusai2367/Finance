import { RouteContext } from "../Context/RouteContext/RouteContext";
import PinInput from "../Components/PinInput/PinInput";
import pinLogin from "../assets/peeps-avatar.png";
import Header from "../Components/Header/Header";
// import { useContext } from "react";

const PinLogin = () => {
    // const { logout } = useContext(RouteContext);
    //  console.log("login value  is ", logout);
    const handleComplete = (pin) => {
        console.log("الـ PIN هو: " + pin);
    };

    return (
        <>
            <div className="spacing flex flex-col justify-baseline">
                <Header caption={"Login"} />

                <div className="flex flex-col justify-center items-center gap-2.5 mt-22 ">
                    <img
                        src={pinLogin}
                        alt="profile photo"
                        className="rounded-full w-1/4 h-1/4"
                    />
                    <h4 className="font-black mt-8 text-xl">Qusai Mubarak</h4>
                </div>
                <PinInput length={6} onComplete={handleComplete} />

                {/* 
                <button onClick={logout}>Logout</button> */}
            </div>
        </>
    );
};

export default PinLogin;
