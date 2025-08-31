import { useState } from "react";

const Numbers = ({ length = 10, onComplete }) => {
    const [value, setValues] = useState(Array(length).fill(""));
    const [error, setError] = useState(false);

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

            const phone = newValues.filter((v) => v !== "").join("");
            if (onComplete) {
                onComplete(phone);
            }

            if (index === length - 1) {
                console.log("Number input completed:", phone);
            }
        } else {
            console.log("Number is too long");
        }
    };
    const handleDelete = () => {
        const newValues = [...value];

        // Find the index of the last entered digit using findLastIndex for cleaner code
        const lastIndex = newValues.findLastIndex((val) => val !== "");

        if (lastIndex !== -1) {
            newValues[lastIndex] = "";
            setValues(newValues);

            const phone = newValues.filter((v) => v !== "").join("");
            if (onComplete) {
                onComplete(phone);
            }
        }
    };

    return (
        <>
            <div className="grid grid-cols-3 gap-4 place-items-center mx-8 mt-10">
                {[1, 2, 3, 4, 5, 6, 7, 8, 9].map((item) => (
                    <button
                        key={item}
                        onClick={() => handleNumberClick(item)}
                        tabIndex={-1}
                        className="w-20 h-20 rounded-2xl cursor-pointer text-2xl font-semibold flex items-center justify-center bg-gray-200 active:scale-90 active:bg-gray-100 transition-transform duration-150 text-gray-800"
                    >
                        {item}
                    </button>
                ))}
                <button className="w-20 h-20 flex items-center justify-center rounded-2xl cursor-pointer ">
                    {/* <img src="" alt="finger icon" className="w-10" /> */}
                </button>
                <button
                    onClick={() => handleNumberClick(0)}
                    className="w-20 h-20 rounded-2xl cursor-pointer text-2xl font-semibold flex items-center justify-center bg-gray-200  active:scale-90 active:bg-gray-100 transition-transform duration-150 text-gray-800"
                >
                    0
                </button>
                <button
                    onClick={handleDelete}
                    className="w-20 h-20 flex items-center justify-center rounded-2xl cursor-pointer  active:text-red-500"
                >
                    <div className="w-5 h-5 border-2 flex items-center justify-center font-black">
                        x
                    </div>
                </button>
            </div>
        </>
    );
};

export default Numbers;
