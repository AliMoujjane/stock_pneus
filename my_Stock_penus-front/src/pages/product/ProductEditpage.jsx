import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Productformcomp from "../../components/ProductFormComp";

export default function ProductEditpage (){
   const navigate =useNavigate();
   const {id} = useParams()
   const [productup , setProductup] =useState('')
   useEffect(()=>{
      axios.get(`http://127.0.0.1:8000/api/products/${id}`)
      .then(res=>setProductup(res.data))
      
   },[id])
if(!productup) return <h1>en cours</h1>

  const handleUpdate = async (data) => {
    try {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("category_id", data.category_id);
      formData.append("image", data.image);
      await axios.post(
        `http://127.0.0.1:8000/api/products/${id}?_method=PUT`,
        formData
      );
      navigate('/products') ;
      console.log("Product update ");
    } catch (error) {
      console.log(error);
    }
  };
   

   return(
       <Productformcomp product={productup} onSubmit={handleUpdate} />
   )
    
}