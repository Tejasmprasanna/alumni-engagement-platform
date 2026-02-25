import { createContext, useContext, useEffect, useState } from "react";
import api from "../lib/api";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {
    const [user, setUser] = useState(null);
    const [loading, setLoading] = useState(true);

    const checkSession = async () => {
        try {
            const { data } = await api.get("/api/auth/me");
            if (data.success) {
                setUser(data.user);
            } else {
                setUser(null);
            }
        } catch (err) {
            setUser(null);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        checkSession();
    }, []);

    const login = async () => {
        // After login succeeds, reload session from server via /me
        await checkSession();
    };

    const logout = async () => {
        try {
            await api.post("/api/auth/logout");
            setUser(null);
            window.location.href = "/login";
        } catch (err) {
            setUser(null);
            window.location.href = "/login";
        }
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                logout,
                loading,
                isAuthenticated: !!user,
                isAdmin: user?.role === "admin",
                isAlumni: user?.role === "alumni",
                isStudent: user?.role === "student"
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);
