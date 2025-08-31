import { useState, useEffect } from "react";
import finger from "../../assets/fingerprint-svgrepo-com.svg";

const PinInput = ({ length = 4, onComplete }) => {
    const [values, setValues] = useState(Array(length).fill(""));
    const [error, setError] = useState(false);

    const handleNumberClick = (num) => {
        if (error) {
            setError(false);
            setValues(Array(length).fill(""));
        }
        const newValues = [...values];
        const index = newValues.findIndex((val) => val === "");

        if (index !== -1) {
            newValues[index] = num;
            setValues(newValues);

            if (index === length - 1) {
                const pin = newValues.join("");
                if (onComplete && onComplete(pin)) {
                    // PIN is correct
                } else {
                    setError(true);
                }
            }
        }
    };

    const handleDelete = () => {
        const newValues = [...values];
        // Find the index of the last entered digit
        let lastIndex = -1;
        for (let i = newValues.length - 1; i >= 0; i--) {
            if (newValues[i] !== "") {
                lastIndex = i;
                break;
            }
        }

        if (lastIndex !== -1) {
            newValues[lastIndex] = "";
            setValues(newValues);
        }
    };

    useEffect(() => {
        if (error) {
            const timer = setTimeout(() => {
                setError(false);
                setValues(Array(length).fill(""));
            }, 1000);
            return () => clearTimeout(timer);
        }
    }, [error, length]);

    return (
        <div>
            <div className="relative -bottom-5">
                <div className="text-center mt-5 cursor-pointer text-gray-400">
                    Enter Your PIN
                </div>
                <div
                    className={`flex justify-center gap-2.5 items-center mt-5 ${
                        error ? "shake" : ""
                    }`}
                >
                    {values.map((val, i) => {
                        return (
                            <div
                                className={`w-4 h-4 rounded-full  ${
                                    val !== "" ? "pin" : "bg-gray-200"
                                } ${error ? "bg-red-500" : ""}`}
                                key={i}
                            ></div>
                        );
                    })}
                </div>
                <div className="text-center mt-5 cursor-pointer t-main">
                    Forget PIN
                </div>

                <div className="grid grid-cols-3 gap-4 place-items-center mx-8 mt-10">
                    {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                        <button
                            /* <div className="w-18 h-18 flex items-center justify-center p-4 rounded-2xl  cursor-pointer">
                        2
                    </div> */

                            key={item}
                            onClick={() => handleNumberClick(item)}
                            className="w-20 h-20 rounded-2xl cursor-pointer text-2xl font-semibold flex items-center justify-center bg-gray-200  active:scale-90 active:bg-gray-100 transition-transform duration-150 text-gray-800"
                        >
                            {item}
                        </button>
                    ))}
                    <button className="w-20 h-20 flex items-center justify-center rounded-2xl cursor-pointer bg-gray-200">
                        <img src={finger} alt="finger icon" className="w-10" />
                    </button>
                    <button
                        onClick={() => handleNumberClick(0)}
                        className="w-20 h-20 rounded-2xl cursor-pointer text-2xl font-semibold flex items-center justify-center bg-gray-200  active:scale-90 active:bg-gray-100 transition-transform duration-150 text-gray-800"
                    >
                        0
                    </button>
                    <button
                        onClick={handleDelete}
                        className="w-20 h-20 flex items-center justify-center rounded-2xl cursor-pointer bg-gray-200 active:text-red-500"
                    >
                        <div className="w-5 h-5 border-2 flex items-center justify-center font-black">x</div>
                    </button>
                </div>
            </div>
        </div>
    );
};

export default PinInput;
