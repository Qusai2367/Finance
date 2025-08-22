import { Suspense, lazy } from "react";

const Loader = lazy(() => import("../Loader/Loader"));

const Splash = () => {
    return (
        <div className="splash bg-main min-h-screen flex flex-col justify-center items-center">
            <h1 className="text-7xl text-white mb-8 font-bold">finance.</h1>
            <div>
                <Suspense>
                    <Loader />
                </Suspense>
            </div>
        </div>
    );
};

export default Splash;