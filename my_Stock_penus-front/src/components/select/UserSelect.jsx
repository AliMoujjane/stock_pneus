import React, { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
export default function SelectRole({setRoles,role}) {
   
      const [Role , setRole] = useState([])
    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/role`)
            .then(res => setRole(res.data))
            .then(err=>console.log(err));
    }, []);
  
   
    return (
        <select
            value={role}
            onChange={(e)=>setRoles(e.target.value)}
            className="w-full p-2 border rounded"
        >
            <option value="">Select Role</option>

            {Role.map((role) => (
                <option key={role.id} value={role.id}>
                    {role.name}
                </option>
            ))}
        </select>


    );
}