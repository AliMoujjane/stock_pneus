import React from "react";
import { useState } from "react";
import { Link } from "react-router-dom";


export default function Logincomp({ onSubmit }) {
    const [Email, setEmail] = useState('')
    const [Password, setPassword] = useState('')

    const handelLogin = (e) => {
         e.preventDefault(); 
        onSubmit({
            email: Email,
        password: Password,
        })
    }
    return  (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handelLogin} className="bg-white p-6 rounded-xl shadow w-80 space-y-4">

                <h2 className="text-xl font-semibold text-center">Login</h2>

                <input
                    type="email"
                    placeholder="Email"
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={(e) => setEmail(e.target.value)}
                />

                <input
                    type="password"
                    placeholder="Password"
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                    onChange={(e) => setPassword(e.target.value)}
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                    Login
                </button>

                <Link
                    to="/register"
                    className="w-full block text-center bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                    Create account
                </Link>

            </form>
        </div>
    )
}