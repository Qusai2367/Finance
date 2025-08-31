import { Mail, Lock } from "feather-icons-react";
import Header from "../Components/Header/Header";
import Captions from "../utilities/Captions";
import Forms from "../Components/Forms/Forms";
import { Link } from "react-router";
import { InputContext } from "../Context/InputsContext/InputProvideContext";
import { useContext } from "react";
import { RouteContext } from "../Context/RouteContext/RouteContext";
import Buttons from "../utilities/Buttons";

const Register = () => {
    const { login } = useContext(RouteContext);

    const {
        formData,
        setFormData,
        showPassword,
        passwordHandleBtn,
    } = useContext(InputContext);

    const handleSubmit = (e) => {
        console.log(formData.password, formData.email)
        e.preventDefault();
        login();
    };


    return (
        <div className="spacing min-h-screen flex flex-col">
            <div className="flex-1">
                <Header
                    caption={"New Account"}
                    other={"X"}
                    style={`w-12 h-12 text-xl bg-gray-200  rounded-full cursor-pointer`}
                />

                <div className="mt-15">
                    <div>
                        <Captions
                            welcomeMessage={"Welcome !"}
                            infoData={
                                "We Need to Verify your data. Enter your Data To Create New Account."
                            }
                        />
                    </div>

                    <div className="mt-8 flex justify-around flex-col">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <Forms
                                label="Username"
                                value={formData.username}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        username: e.target.value,
                                    });
                                }}
                                type="text"
                                name="Username"
                                InputType="Username (By English)"
                                placeHolder="Enter Username"
                                iconMail={"@"}
                            />

                            <Forms
                                label="Email"
                                value={formData.email}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        email: e.target.value,
                                    });
                                }}
                                type="email"
                                name="email"
                                InputType="Email"
                                placeHolder="Enter Your Email"
                                iconMail={
                                    <Mail size={20} className="t-color-2" />
                                }
                            />

                            <Forms
                                label="Password"
                                value={formData.password}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        password: e.target.value,
                                    });
                                }}
                                type={showPassword ? "password" : "text"}
                                name="password"
                                InputType="Password"
                                placeHolder="Enter Your Password"
                                iconMail={
                                    <Lock size={20} className="t-color-2" />
                                }
                                Button={passwordHandleBtn()}
                            />

                            <div className="flex justify-between">
                                <Link
                                    to="/login"
                                    className="t-main hover:underline"
                                >
                                    Login
                                </Link>

                                <a
                                    href="#"
                                    className=" t-secondary  hover:underline"
                                >
                                    Don't have an account?
                                </a>
                            </div>
                        </form>
                    </div>
                </div>
            </div>

            <div className="mt-auto ">
                <div className="mb-8">
                    <p className="t-secondary text-center">
                        By continuing, you agree to the{" "}
                        <a href="" className="t-main">
                            Terms of Service
                        </a>
                        ,{" "}
                        <a href="" className="t-main">
                            Terms and Conditions
                        </a>
                        , and{" "}
                        <a href="" className="t-main">
                            Privacy Policy
                        </a>
                    </p>
                </div>

                <Buttons
                    navigations="phone"
                    inputName="Register"
                    hisFunctionality={handleSubmit}
                />
                {/* <button
                    onClick={handleSubmit}
                    className="w-full bg-main text-white py-6 rounded-2xl font-black text-lg hover:opacity-90 transition-opacity"
                >
                    <Link to="phone"> Register</Link>
                
                </button> */}
            </div>
            {/* <Link to="/login">Login</Link> */}
        </div>
    );
};

export default Register;
