import React, { useState } from "react";
import Productselect from "../select/ProductSlecte";
import { useEffect } from "react";

export default function Varaintformcomp({onSubmit ,varaint}) {
   const [productId, setProductId] = useState("");
  const [sku, setSku] = useState("");
  const [width, setWidth] = useState("");
  const [ratio, setRatio] = useState("");
  const [diameter, setDiameter] = useState("");
  const [speed_Index, setSpeedIndex] = useState("");
  const [weight, setWeight] = useState("");


   useEffect (()=>{
    if (varaint){
        setProductId(varaint.product_id || "")
         setSku(varaint.sku || "");
         setWidth(varaint.width|| "");
         setRatio(varaint.ratio || "");
         setDiameter(varaint.diameter || "");
         setSpeedIndex(varaint.speed_index || "") ;
         setWeight(varaint.weight || "") ;
        

    }
  },[varaint])

  const handleSubmit = (e) => {
    e.preventDefault();
  
    onSubmit ({
        
      product_id: productId,
      sku :sku,
      width :width,
      ratio : ratio,
      diameter :diameter,
      speed_index: speed_Index,
      weight :weight,
      
    })
  
    
  };
    return (


        <div className="max-w-[1200px] mx-auto mt-10  bg-white p-6 rounded-lg shadow border border-blue-200 hover:border-blue-400 transition">

            <h2 className="text-xl font-bold mb-1"></h2>

            <form onSubmit={handleSubmit} className="space-y-4">

                <div className="grid grid-cols-2 gap-4">
                  <Productselect value={productId}  setProductId={setProductId}/>
                    
                    {/* sku */}
                    <input
                        type="text"
                        placeholder="SKU"
                        value={sku}
                        onChange={(e) => setSku(e.target.value)}
                        className="border p-2 rounded"
                    />

                    {/* width */}
                    <input
                        type="number"
                        placeholder="Width"
                        value={width}
                        onChange={(e) => setWidth(e.target.value)}
                        className="border p-2 rounded"
                    />

                    {/* ratio */}
                    <input
                        type="number"
                        placeholder="Ratio"
                        value={ratio}
                        onChange={(e) => setRatio(e.target.value)}
                        className="border p-2 rounded"
                    />

                    {/* diameter */}
                    <input
                        type="number"
                        placeholder="Diameter"
                        value={diameter}
                        onChange={(e) => setDiameter(e.target.value)}
                        className="border p-2 rounded"
                    />

                    {/* speed index */}
                    <input
                        type="text"
                        placeholder="Speed Index"
                        value={speed_Index}
                        onChange={(e) => setSpeedIndex(e.target.value)}
                        className="border p-2 rounded"
                    />

                    {/* weight */}
                    <input
                        type="number"
                        placeholder="Weight"
                        value={weight}
                        onChange={(e) => setWeight(e.target.value)}
                        className="border p-2 rounded"
                    />

                   

                </div>

                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white p-2 rounded hover:bg-blue-700"
                >
                    Save Variant
                </button>

            </form>
        </div>
    )
}