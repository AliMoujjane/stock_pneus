import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";

import backlogin from "../../assets/image3/backlogin.png";

export default function Logincomp({ onSubmit, errors }) {
    const [Email, setEmail] = useState('')
    const [Password, setPassword] = useState('')
    const [showPassword, setShowPassword] = useState(false);

    const handelLogin = (e) => {
        e.preventDefault();
        onSubmit({
            email: Email,
            password: Password,
        })
    }
    return (
        <div
            className="min-h-screen flex items-center justify-center bg-cover bg-center p-4 relative"
            style={{ backgroundImage: `url(${backlogin})` }}
        >
            <form onSubmit={handelLogin} className="relative z-10 w-full max-w-xl p-8 rounded-3xl border border-white/20 bg-white/10 backdrop-blur-xl shadow-2xl space-y-4">
                <div className="w-48 h-48 mx-auto flex items-center justify-center mb-2">
                    <img
                        src="/src/assets/logo/logo2.png"
                        alt="UAS Gestion de Stock Logo"
                        className="w-full h-full object-contain drop-shadow-2xl" />
                </div>

                <h2 className="text-xl font-semibold text-center text-white">Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={(e) => setEmail(e.target.value)}
                />
                {errors?.email && (
                    <p className="text-red-500 text-sm">
                        {errors.email[0]}
                    </p>
                )}

                <div className="relative">
                    <input
                        type={showPassword ? "text" : "password"}
                        placeholder="Password"
                        className="w-full p-2 pr-10 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                        onChange={(e) => setPassword(e.target.value)}
                    />
                    {errors?.email && (
                        <p className="text-red-500 text-sm">
                            {errors.email[0]}
                        </p>
                    )}

                    <button
                        type="button"
                        className="absolute right-3 top-1/2 -translate-y-1/2"
                        onClick={() => setShowPassword(!showPassword)}
                    >

                    </button>
                </div>


                <button

                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                    Login
                </button>

                <p className="text-center text-white">
                    Don't have an account?
                </p>

                <Link
                    to="/register"
                    className="block text-center text-blue-400 hover:text-blue-300 transition"
                >
                    Create account
                </Link>


            </form>
        </div>
    )
}