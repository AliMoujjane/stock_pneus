import React from "react";
import { useState } from "react";
import axios from "axios";
import Productformcomp from "../../components/ProductFormComp";
import { useNavigate, useParams } from "react-router-dom";

export default function Productformpage({ }) {
  const navigate = useNavigate()
  
  const handleCreate = async (data) => {
    try {
      const formData = new FormData();

      formData.append("name", data.name);
      formData.append("description", data.description);
      formData.append("category_id", data.category_id);
      formData.append("image", data.image);

      await axios.post(
        `http://127.0.0.1:8000/api/products`,
        formData
      );
      navigate('/products') ;
      console.log("Product created ");
    } catch (error) {
      console.log(error);
    }
  };




  return (
    <Productformcomp onSubmit={handleCreate} />
  )
}