import React, { useState } from "react";
import SelectRole from "../select/UserSelect";
export default function Registercomp({ onSubmit }) {

    const [roleId, setRoleId] = useState('');
    const [Name, setName] = useState('');
    const [Prenom, setPrenom] = useState('');
    const [Email, setEmail] = useState('');
    const [Phone, setPhone] = useState('');
    const [Password, setPassword] = useState('');

    const handleSubmit = (e) => {
         e.preventDefault(); 
        onSubmit({
            name: Name,
            prenom : Prenom ,
            role_id: roleId,
            email: Email,
            phone: Phone,
            password: Password
        })
    }
  

    return (
        <div className="min-h-screen flex items-center justify-center bg-gray-100">
            <form onSubmit={handleSubmit} className="bg-white p-6 rounded-xl shadow w-[600px] space-y-4">

                <h2 className="text-2xl font-semibold text-center">
                    Register
                </h2>

                {/* Name */}
                <input
                    type="text"
                    onChange={(e) => setName(e.target.value)}
                    placeholder="Nom"
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />
                {/* Prenom */}
                <input
                    type="text"
                    onChange={(e) => setPrenom(e.target.value)}
                    placeholder="Prenom"
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {/* Email */}
                <input
                    type="email"
                    onChange={(e) => setEmail(e.target.value)}
                    placeholder="Email"
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {/* Phone */}
                <input
                    type="text"
                    onChange={(e) => setPhone(e.target.value)}
                    placeholder="tele"
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                {/* Role */}
                <SelectRole setRoles={setRoleId} role={roleId} />

                {/* Password */}
                <input
                    type="password"
                    onChange={(e) => setPassword(e.target.value)}
                    placeholder="Password"
                    className="w-full p-2 border rounded focus:outline-none focus:ring-2 focus:ring-blue-500"
                />

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white py-2 rounded hover:bg-blue-700 transition"
                >
                    Register
                </button>

            </form>
        </div>
    )
}