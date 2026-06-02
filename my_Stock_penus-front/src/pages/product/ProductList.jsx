import React, { useEffect, useState } from "react";
import axios from "axios";
import { Link } from "react-router-dom";
import Productlistcomp from "../../components/ProductlistComp";
import Productselect from "../../components/select/ProductSlecte";
export default function Productlist() {
    const [products, setProducts] = useState([]);
    const [resulte, setResulte] = useState([]);
    useEffect(() => {
        axios.get('http://127.0.0.1:8000/api/products')
            .then(res => {
                setProducts(res.data);
            })
            .catch(err => {
                console.log(err);
            })
    }, [])
    const deleteProduct = (id) => {
        axios.delete(`http://127.0.0.1:8000/api/products/${id}`)
            .then(res => {
                setResulte(res.data)
                setProducts(products => products.filter(p => p.id !== id))
            })
            .catch(err => console.log(err))
    }

    return (
        <div>
            

            <Link
                to="/addproduct"
                className="inline-flex items-center gap-2 bg-red-600 text-white px-5 py-2 rounded-lg shadow hover:bg-blue-700 transition"
            >
             Add Product
            </Link>

            <Productlistcomp product={products} onDelet={deleteProduct} />


        </div>


    )
}