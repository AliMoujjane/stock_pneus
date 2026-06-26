
import React, { useState } from "react";
import axios from "axios";
import Varientdatailcomp from "../../components/variant/VarientDetailComp";
import { useEffect } from "react";
import { useParams } from "react-router-dom";

export default function Variantdetailpage(){
     const [variant,setVariant]=useState(null);
     const {id}= useParams();
     useEffect((()=>{
        axios
        .get(`http://127.0.0.1:8000/api/variants/${id}`)
        .then(res=>setVariant(res.data))
        .catch(err=>console.log(err))
     }
    

     ),[id])
     console.log(variant)
     if (!variant) return <h1>Loading..</h1>
     return(
        <Varientdatailcomp variant={variant} />
     )
}
 