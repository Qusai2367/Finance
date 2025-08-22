import { ChevronRight } from "feather-icons-react";

const Header = ({ caption }) => {
    return (
        <>
            <div className="flex justify-between items-center">
                <div className="flex justify-center items-center"></div>
                <div className="text-center text-xl">{caption} </div>
                <div className="bg-gray-200 p-3 rounded-full cursor-pointer">
                    <ChevronRight />
                </div>
            </div>
        </>
    );
};

export default Header;
