import { InputContext } from "../Context/InputsContext/InputProvideContext";
import { RouteContext } from "../Context/RouteContext/RouteContext";
import { Mail, Lock } from "feather-icons-react";
import Header from "../Components/Header/Header";
import Forms from "../Components/Forms/Forms";
import Captions from "../utilities/Captions";
import { useContext } from "react";
import { Link } from "react-router";
import Buttons from "../utilities/Buttons";

const Login = () => {
    // const { showPassword } = useContext(InputProvideContext);
    const { login } = useContext(RouteContext);
     const {
         formData,
         setFormData,
         passwordHandleBtn,
     } = useContext(InputContext);

     
    const handleSubmit = (e) => {
        // console.log(formData.password, formData.email)
        e.preventDefault();
        login();
    };


    return (
        <div className="spacing min-h-screen flex flex-col">
            <div className="flex-1">
                <Header caption="Login" />

                <div className="mt-15">
                    <div>
                        <Captions
                            welcomeMessage={"Welcome Again!"}
                            infoData={
                                "  To continue you must verify your data. Enter your credentials to continue."
                            }
                        />
                    </div>

                    <div className="mt-8 flex justify-around flex-col">
                        <form className="space-y-6" onSubmit={handleSubmit}>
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
                                    <Mail size={23} className="t-color-2" />
                                }
                            />

                            <Forms
                                label="Password"
                                type="password"
                                name="password"
                                value={formData.password}
                                onChange={(e) => {
                                    setFormData({
                                        ...formData,
                                        password: e.target.value,
                                    });
                                }}
                                InputType="Password"
                                placeHolder="Enter Your Password"
                                iconMail={
                                    <Lock size={23} className="t-color-2" />
                                }
                                Button={passwordHandleBtn()}
                            />

                            <div className="flex justify-between">
                                <Link
                                    to="/register"
                                    className="t-main hover:underline"
                                >
                                    Register
                                </Link>

                                <div className=" t-secondary  hover:underline">
                                    Don't have an account?
                                </div>
                            </div>
                        </form>

                        {/* Sign Up Link */}
                    </div>
                </div>
            </div>

            {/* Login Button moved to bottom of page */}
            <div className="mt-auto pb-9">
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
              
                    inputName="Login"
                    hisFunctionality={handleSubmit}
                />
                {/* <button
                    onClick={handleSubmit}
                    className="w-full bg-main text-white py-6 rounded-2xl font-black text-lg hover:opacity-90 transition-opacity"
                >
                    Login
                </button> */}
            </div>
        </div>
    );
};

export default Login;
