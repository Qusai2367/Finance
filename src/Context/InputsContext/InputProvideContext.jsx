import { useState, createContext } from "react";
import { Eye, EyeOff } from "feather-icons-react";


export const InputContext = createContext();

const InputProvideContext = ({ children }) => {
    const [showPassword, setShowPassword] = useState(true);
    const [formData, setFormData] = useState({
        email: "",
        password: "",
    });


     const passwordHandleBtn = () => {
         return (
             <button
                 onClick={handlePasswordEye}
                 type="button"
                 className="absolute right-7 top-1/2 -translate-y-1/2 t-gray-3 hover:t-main transition-colors"
             >
                 {showPassword ? (<EyeOff size={20} />) : (<Eye size={20} />)}
             </button>
         );
     };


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
                passwordHandleBtn,
            }}
        >
            {children}
        </InputContext.Provider>
    );
};

export default InputProvideContext;
