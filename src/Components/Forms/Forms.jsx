import {  useRef, useEffect } from "react";

const Forms = 
    (
        {
            iconMail,
            InputType,
            placeHolder,
            Button,
            inputValue,
            label,
            onChange,
        }
    ) => {
        const inputRef = useRef(null); 

        useEffect(() => {
    
            inputRef.current.focus();
        }, []);

        return (
            <div>
                <div className="relative">
                    <label className="absolute top-4 left-19 px-2  t-secondary z-10">
                        {label}
                    </label>
                    <div className="relative">
                        <input
                            ref={inputRef}
                            type={InputType}
                            name={InputType}
                            placeholder={placeHolder}
                            value={inputValue || ""}
                            onChange={onChange}
                            className="add-line bg-gray-100 w-full pl-20 pr-20 pt-10 pb-5 rounded-2xl border-2 border-transparent focus:border-blue-500 focus:outline-none transition-colors t-color-3"
                            required
                        />
                        <span className="absolute left-7 top-1/2 -translate-y-1/2 t-color-2">
                            {iconMail}
                        </span>
                        {/* Vertical line separator for lock icon */}
                        <div className="absolute left-16 top-3 bottom-3 w-px bg-color-2"></div>
                        {Button}
                    </div>
                </div>
            </div>
        );
    };

export default Forms;
