import { createContext, useContext, useState } from "react";
import { InputContext } from "../InputsContext/InputProvideContext";

const NumberContext = createContext();

const NumberProvider = ({ children, length = 10, onComplete }) => {
    const [value, setValues] = useState(Array(length).fill(""));
    const [error, setError] = useState(false);

    const { setFormData } = useContext(InputContext);

    const handleNumberClick = (num) => {
        if (error) {
            setError(false);
            setValues(Array(length).fill(""));
        }
        const newValues = [...value];
        const index = newValues.findIndex((val) => val === "");
        console.log(newValues);
        console.log(index);

        if (index !== -1) {
            newValues[index] = num;
            setValues(newValues);

            const Phone = newValues.filter((v) => v !== "").join("");
            
            if (onComplete) {
                onComplete(Phone);
            }

            if (index === length - 1) {
                console.log("Number input completed:", Phone);
            }
        } else {
            console.log("Number is too long");
        }
    };

    // const handleNumberClick = (num) => {
    //     setFormData((prev) => ({
    //         ...prev,
    //         phone: (prev.phone || "") + num,
    //     }));
    // };

    const handleDelete = () => {
        setFormData((prev) => ({
            ...prev,
            phone: prev.phone ? prev.phone.slice(0, -1) : "",
        }));
    };

    return (
        <NumberContext.Provider
            value={{
                handleDelete,
                handleNumberClick,
                value,
                error,
                onComplete,
            }}
        >
            {children}
        </NumberContext.Provider>
    );
};

export { NumberProvider, NumberContext };
