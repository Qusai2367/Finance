import { useContext, useRef } from "react";
import Header from "../Header/Header";
import { NumberContext } from "../../Context/NumberContext/NumberProvideContext";
import { InputContext } from "../../Context/InputsContext/InputProvideContext";
import Forms from "../Forms/Forms";
import { Mail, Phone } from "feather-icons-react";
import Buttons from "../../utilities/Buttons";
import Numbers from "../../utilities/Numbers";

const PhoneNumber = () => {
    const inputRef = useRef(null);

 const { formData, setFormData } = useContext(InputContext);

    const handleComplete = (phone) => {
        setFormData({
            ...formData,
            phone: phone,
        });

        if (inputRef.current) {
            inputRef.current.focus();
        }

    };


    const handleSubmit = (e) => {
        e.preventDefault();
    };

    return (
        <div className="spacing">
            <Header
                caption={"New Account"}
                other={"X"}
                style={`w-12 h-12 text-xl bg-gray-200  rounded-full cursor-pointer`}
            />

            <div className="mt-15">
                <h1 className="font-bold text-xl">
                    What's Your Phone Number ?
                </h1>

                <form onClick={handleSubmit} className="space-y-6 mt-5">
                    <Forms
                        ref={inputRef}
                        label="Phone Number"
                        inputValue={formData.phone}
                        onChange={(e) => {
                            setFormData({
                                ...formData,
                                phone: e.target.value,
                            });
                        }}
                        type="number"
                        name="number"
                        InputType="number"
                        placeHolder="Enter Your Phone Number"
                        iconMail={<Phone size={23} className="t-color-2" />}
                    />
                </form>
            </div>

            <div className="mt-10">
                <Buttons inputName="Continue" />
            </div>

            <Numbers
            
                onComplete={handleComplete}
            />
        </div>
    );
};

export default PhoneNumber;
