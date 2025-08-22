import {  useState,createContext , useEffect} from "react";


export const RouteContext = createContext();

export default function RouteProvider({ children }) {
    const [finishedOnboarding, setFinishedOnboarding] = useState(false);
    const [isLoggedIn, setIsLoggedIn] = useState(false);
    const [loading, setLoading] = useState(true);
    const [splash, setSplash] = useState(true);

    useEffect(() => {
        const timer = setTimeout(() => {
            const onboarded =
                localStorage.getItem("finishedOnboarding") === "true";
            const logged = localStorage.getItem("isLoggedIn") === "true";

            setFinishedOnboarding(onboarded);
            setIsLoggedIn(logged);
            setLoading(false);
            setSplash(false);
        }, 1500);
        return () => clearTimeout(timer);
    }, []);

    const completeOnboarding = () => {
        console.log("you are Loging");
        setFinishedOnboarding(true);
        localStorage.setItem("finishedOnboarding", "true");
    };

    const login = () => {
        console.log("you are Loging");

        setIsLoggedIn(true);
        localStorage.setItem("isLoggedIn", "true");
    };

    const logout = () => {
        setIsLoggedIn(false);
        localStorage.setItem("isLoggedIn", "false");
    };

    return (
        <RouteContext.Provider
            value={{
                finishedOnboarding,
                isLoggedIn,
                loading,
                splash,
                completeOnboarding,
                login,
                logout,
            }}
        >
            {children}
        </RouteContext.Provider>
    );
}
