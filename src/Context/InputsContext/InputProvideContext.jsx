import { useState, createContext } from "react";

export const InputContext = createContext();

const InputProvideContext = ({ children }) => {
    const [showPassword, setShowPassword] = useState(true);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });

    const handleInputChange = (e) => {
        console.log("gfhfghf");
        const { name, value } = e.target;
        setFormData((prev) => ({
            ...prev,
            [name]: value,
        }));
    };

    const handlePasswordEye = () => {
        setShowPassword(!showPassword);
    };
  

    return (
        <InputContext.Provider
            value={{
                showPassword,
                formData,
                handlePasswordEye,
                handleInputChange,
                setFormData,
            }}
        >
            {children}
        </InputContext.Provider>
    );
};

export default InputProvideContext;
