// src/components/ProtectedRoute.jsx
import { Navigate } from "react-router";
import {RouteContext} from "../../Context/RouteContext/RouteContext";
import { useContext } from "react";

export default function ProtectedRoute({ children, type }) {
    const { finishedOnboarding, isLoggedIn, splash } = useContext(RouteContext);

    if (splash) return null;

    if (type === "onboarding") {
        if (finishedOnboarding) {
            return <Navigate to={isLoggedIn ? "/" : "/login"} />;
        }
        return children;
    }

    // إذا المستخدم ما خلص Onboarding → رجع للـ Onboarding
    if (!finishedOnboarding) {
        return <Navigate to="/onboarding" />;
    }

    // مسارات خاصة تتطلب تسجيل الدخول
    if (type === "private" && !isLoggedIn) {
        return <Navigate to="/login" />;
    }

    // مسارات عامة (login مثلًا) → لو مسجل دخل يروح Home
    if (type === "public" && isLoggedIn) {
        return <Navigate to="/" />;
    }

    return children;
}
