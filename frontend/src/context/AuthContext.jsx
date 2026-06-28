import { createContext, useContext, useState } from "react";
import API from "../api/axios";
import toast from "react-hot-toast";

const AuthContext = createContext();

export const AuthProvider = ({ children }) => {

    const [user, setUser] = useState(
        JSON.parse(localStorage.getItem("user"))
    );

    const login = async (email, password) => {

        try {

            const res = await API.post("/auth/login", {
                email,
                password,
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem(
                "user",
                JSON.stringify(res.data.data)
            );

            setUser(res.data.data);

            toast.success("Login Successful");

            return true;

        } catch (err) {

            toast.error(
                err.response?.data?.message || "Login Failed"
            );

            return false;
        }
    };

    const register = async (name, email, password) => {

        try {

            const res = await API.post("/auth/register", {
                name,
                email,
                password,
            });

            localStorage.setItem("token", res.data.token);
            localStorage.setItem(
                "user",
                JSON.stringify(res.data.data)
            );

            setUser(res.data.data);

            toast.success("Account Created");

            return true;

        } catch (err) {

            toast.error(
                err.response?.data?.message || "Register Failed"
            );

            return false;
        }
    };

    const logout = () => {

        localStorage.removeItem("token");
        localStorage.removeItem("user");

        setUser(null);

        toast.success("Logged Out");
    };

    return (
        <AuthContext.Provider
            value={{
                user,
                login,
                register,
                logout,
            }}
        >
            {children}
        </AuthContext.Provider>
    );
};

export const useAuth = () => useContext(AuthContext);

