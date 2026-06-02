import React from "react";
import { Link } from "react-router-dom";
import AppRoutes from "../route/Routesapp";
import { useNavigate } from "react-router-dom";
import logo from "../assets/logo/logo.png";


export default function Navbar() {
    const navigate = useNavigate();

    const handleLogout = async () => {
        try {
            await api.post("/logout");
        } catch (e) { }

        localStorage.removeItem("token");
        navigate("/login");
    };
    return (
        <nav className="bg-gray-900 text-white px-6 py-4 flex items-center justify-between">

            {/* Logo */}
            <div className="flex items-center">
                <img src={logo} alt="logo" className="w-30 h-9" />
            </div>
          

            {/* Links */}
            <div className="flex items-center gap-6 text-sm">

                <Link to="/home" className="hover:text-red-500">
                    Home
                </Link>

                <Link to="/products" className="hover:text-blue-400">
                    Products
                </Link>

                <Link to="/Variant" className="hover:text-red-400">
                    Variant
                </Link>

                <Link to="/stock" className="hover:text-blue-400">
                    Stock
                </Link>
                <button onClick={handleLogout} className="hover:text-red-400">
                    Logout
                </button>

            </div>
        </nav >

    );
}