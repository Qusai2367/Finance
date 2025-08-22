import { InputContext } from "../Context/InputsContext/InputProvideContext";
import { RouteContext } from "../Context/RouteContext/RouteContext";
import { Mail, Lock, Eye, EyeOff } from "feather-icons-react";
import Header from "../Components/Header/Header";
import Forms from "../Components/Forms/Forms";
import { useContext } from "react";

const Login = () => {
    // const { showPassword } = useContext(InputProvideContext);
    const { login } = useContext(RouteContext);
     const {
         showPassword,
         formData,
         handlePasswordEye,
         handleInputChange,
     } = useContext(InputContext);

     console.log(handleInputChange);
     
    const handleSubmit = (e) => {
        e.preventDefault();
        login();
    };

    const passwordHandleBtn = () => {
        return (
            <button
                onClick={handlePasswordEye}
                type="button"
                className="absolute right-7 top-1/2 -translate-y-1/2 t-gray-3 hover:t-main transition-colors"
            >
             
                {showPassword ? <EyeOff size={20} /> : <Eye size={20} />}
            </button>
        );
    };

    return (
        <div className="spacing min-h-screen flex flex-col">
            <div className="flex-1">
                <Header caption="Login" />

                <div className="mt-8">
                    <h1 className="text-3xl font-bold text-black">
                        Welcome Again!
                    </h1>
                    <p className="mt-5 t-secondary leading-6">
                        To continue you must verify your data. Enter your
                        credentials to continue.
                    </p>

                    <div className="mt-8 flex justify-around flex-col">
                        <form className="space-y-6" onSubmit={handleSubmit}>
                            <Forms
                                value={formData.email}
                                onChange={handleInputChange}
                                type="email"
                                name="email"
                                InputType="Email"
                                placeHolder="Enter Your Email"
                                iconMail={
                                    <Mail size={23} className="t-color-2" />
                                }
                            />

                            <Forms
                                type="password"
                                passw
                                name="password"
                                value={formData.password}
                                onChange={handleInputChange}
                                InputType="Password"
                                placeHolder="Enter Your Password"
                                iconMail={
                                    <Lock size={23} className="t-color-2" />
                                }
                                Button={passwordHandleBtn()}
                            />

                            <div className="flex justify-between">
                                <a href="#" className="t-main hover:underline">
                                    Register
                                </a>

                                <a
                                    href="#"
                                    className=" t-secondary  hover:underline"
                                >
                                    Don't have an account?
                                </a>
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
                <button
                    onClick={handleSubmit}
                    className="w-full bg-main text-white py-6 rounded-2xl font-black text-lg hover:opacity-90 transition-opacity"
                >
                    Login
                </button>
            </div>
        </div>
    );
};

export default Login;
