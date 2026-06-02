import axios from "axios";
import React, { useEffect, useState } from "react";
import { useNavigate, useParams } from "react-router-dom";
import Varaintformcomp from "../../components/variant/VariantFormcomp";

export default function VariantEditpage() {
    const navigate = useNavigate();
    const { id } = useParams();
    const [variantup, setVariantup] = useState('');
    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/variants/${id}`)
            .then(res => setVariantup(res.data))
            .then(err => console.log(err))
    }, [id])
    if (!variantup) return <h1>Loading..</h1>
    const handelupdate =  async (data) => {
        try {
            const formData = new FormData();
            formData.append("sku", data.sku);
            formData.append("product_id", data.product_id);
            formData.append("width", data.width);
            formData.append("ratio", data.ratio);
            formData.append("diameter", data.diameter);
            formData.append("speed_index", data.speed_index);
            formData.append("weight", data.weight);
            
            await axios.post(
                `http://127.0.0.1:8000/api/variants/${id}?_method=PUT`,
                formData
            );
            navigate('/variant') ;
            console.log('update varient')
        }
        catch(error) {
              console.log(error)
        }
    }


    return (
        <Varaintformcomp varaint={variantup} onSubmit={handelupdate} />
    )
}