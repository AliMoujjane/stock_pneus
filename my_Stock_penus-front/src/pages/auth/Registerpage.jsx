import React from "react";
import Registercomp from "../../components/authcomp/Registercomp";

import axios from "axios";

export default function Registerpage() {
    const handelRegister = async (data) => {

        try{
            const formData = new FormData();

            formData.append("name", data.name);

            formData.append("prenom", data.prenom);
            formData.append("email", data.email);
            formData.append("role_id", data.role_id);
            formData.append("phone", data.phone);
            formData.append("password", data.password);
            await axios.post(`http://127.0.0.1:8000/api/addregister`, formData)
            .then(res=>console(res) )
        }catch (err) {
    console.log(err.response);
}



       
    }
  
    return (
        <Registercomp onSubmit={handelRegister} />
    )
}