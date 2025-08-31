import ProtectedRoute from "../ProtectedRouter/ProtectedRouter";
import { Routes, Route, Navigate } from "react-router";
import PageNotFound from "../../Pages/404.jsx";
import { Suspense, lazy } from "react";
import Home from "../../Pages/Home";
import Loader from "../Loader/Loader.jsx";
import Register from "../../Pages/Register.jsx";
import PhoneNumber from "../Register/Phone.jsx";
import RegisterOutlet from "../Register/RegisterOutlet.jsx";

// Lazy load Login and Onboarding components
const Login = lazy(() => import("../../Pages/Login"));
const Onboarding = lazy(() => import("../Onboarding/Onboarding"));

export function HandleRoutes() {
    return (
        <>
            <Routes>
                <Route
                    path="/onboarding"
                    element={
                        <ProtectedRoute type="onboarding">
                            <Suspense fallback={<Loader />}>
                                <Onboarding />
                            </Suspense>
                        </ProtectedRoute>
                    }
                />

                {/* Login (Public) */}
                <Route
                    path="/login"
                    element={
                        <ProtectedRoute type="public">
                            <Suspense fallback={<Loader />}>
                                <Login />
                            </Suspense>
                        </ProtectedRoute>
                    }
                />

                {/* Home (Private) */}
                <Route
                    path="/"
                    element={
                        <ProtectedRoute type="private">
                            <Home />
                        </ProtectedRoute>
                    }
                />
                <Route path="*" element={<Navigate to="/notFound" />} />
                <Route path="/notFound" element={<PageNotFound />} />

                <Route path="/register" element={<RegisterOutlet />}>
                    <Route index element={<Register />} />
                    <Route path="phone" element={<PhoneNumber />} />
                </Route>
            </Routes>
        </>
    );
}

export default HandleRoutes;
