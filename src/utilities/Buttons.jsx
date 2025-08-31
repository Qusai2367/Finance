import { useNavigate } from "react-router";

const Buttons = ({ navigations, inputName, hisFunctionality }) => {
    const navigate = useNavigate();

    const handleClick = (e) => {
        if (hisFunctionality) {
            hisFunctionality(e);
        }
        if (navigations) {
            navigate(navigations);
        }
    };

    return (
        <button
            className="w-full bg-main text-white py-6 rounded-2xl font-black text-lg hover:opacity-90 transition-opacity"
            onClick={handleClick}
        >
            {inputName}
        </button>
    );
};

export default Buttons;

