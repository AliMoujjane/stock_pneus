
import React, { useEffect, useState } from "react";
import { useParams } from "react-router-dom";

import axios from "axios";
import ProductDetailcomp from "../../components/Productdetailcomp";

export default function Productdetailpage (){
    const [data , setData]=useState(null);
     const {id} = useParams()
     useEffect(()=>{
        axios
    .get(`http://127.0.0.1:8000/api/products/${id}`)
    .then(res => setData(res.data   ))
    .catch(err => console.log(err));
     },[id]);
    
     if (!data) return <p>Loading..</p>;
     
    return(
        <ProductDetailcomp product={data} />
      
       
       
    )
} 
