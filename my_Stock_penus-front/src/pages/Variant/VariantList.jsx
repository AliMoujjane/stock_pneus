
import React from "react";
import Variantcard from "../../components/variant/VariantCard";
import { useState } from "react";
import { useEffect } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Variantformcomp from "../../components/variant/VariantFormcomp";
export default function Varaintlist() {
    const [data, setdata] = useState([]);
    const [resulteV, setResulteV] = useState([]);
    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/variants`)
            .then(res => { setdata(res.data) })
            .catch(err => {
                console.log(err)
            })
    }, [])
    const deleteVariant = (id) => {
        axios.delete(`http://127.0.0.1:8000/api/variants/${id}`)
            .then(res => {
                setResulteV(res.data)
                setdata(data => data.filter((v) => v.id !== id))
            })
            .catch(err => console.log(err))
    }
    const upadateQte =async (id,qte) => {
      
        try {
           await axios.put(`http://127.0.0.1:8000/api/variantqty/${id}/qty`,  {quantity: qte} ) ;
            console.log("quantity update ");
        } catch (error) {
            console.log(error);
        }
    }

    if (!data) return <p>Loading..</p>;
    return (

        <div>
            <Link to="/addvaraint">addvariant</Link>
            <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                {data.map(v => (
                    <Variantcard key={v.id} variant={v} onDelete={deleteVariant} onupdate={upadateQte} resulte={resulteV} />
                ))}
            </div>
        </div>
    )
}