import React from "react";
import Varaintformcomp from "../../components/variant/VariantFormcomp";
import axios from "axios";
import { useNavigate } from "react-router-dom";

export default function Varaintformpage() {
  const navigate = useNavigate()
    const handleCreate = async (data) => {
  try {

    await axios.post(
      "http://127.0.0.1:8000/api/variants",
      {
        product_id: data.product_id,
        sku: data.sku,
        width: data.width,
        ratio: data.ratio,
        diameter: data.diameter,
        speed_index: data.speed_index,
        weight: data.weight,
       
      }
    );

    console.log("Variant created");
    navigate('/variant') ;
    

  } catch (error) {
    console.log(error.response?.data || error);
  }
};
   return(
    <Varaintformcomp onSubmit={handleCreate} />
   )
}