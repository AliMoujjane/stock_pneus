import React, { useState } from "react";


import axios from "axios";
import { useNavigate  } from "react-router-dom";
import Logincomp from "../../components/authcomp/LoginComp";


export default function Loginpage() {
  const navigate = useNavigate();
  const  [errors,setErrors] = useState("") ;

  const handleLoginpage = (data) => {
    axios.post("http://127.0.0.1:8000/api/login", {
      email: data.email,
      password: data.password,
    })
      .then((res) => {

        console.log(res.data)
        const token = res.data.token
        localStorage.setItem("token", token);

        navigate('/home')
      })
      .catch((err) => {
        setErrors(err.response?.data || err);
      });
  };



  return (
    <Logincomp onSubmit={handleLoginpage} errors={errors}/>

  )
}