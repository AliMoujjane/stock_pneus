import React, { useEffect, useState } from "react";
import axios from "axios";

export default function Productselect({value,setProductId}){
    const [products , setProduct] = useState('')
         useEffect(()=>{
            axios.get(`http://127.0.0.1:8000/api/products`)
            .then(res => setProduct(res.data))
            .catch(err => console.log(err))
         },[])
         if (!products) return <h1>Loading..</h1>
  return(
      <div>
            <select
                name="product_id"
                value={value}
                onChange={(e) => setProductId(e.target.value)}
                className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 
                text-gray-800 shadow-sm 
                focus:outline-none focus:ring-2 focus:ring-blue-500"
            >
                <option value="">Select product</option>

                {products.map((p) => (
                    <option key={p.id} value={p.id}>
                        {p.name}
                    </option>
                ))}
            </select>
        </div>
    );
  
}