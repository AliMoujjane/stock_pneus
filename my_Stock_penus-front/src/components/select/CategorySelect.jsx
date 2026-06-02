import React, { useState } from "react";
import axios from "axios";

import { useEffect } from "react";

import Productformcomp from "../ProductFormComp";
export default function Categoryselectcomp({ categoryId, setCategory1 ,value }) {


    const [category, setCategory] = useState([]);
    useEffect(() => {
        axios.get(`http://127.0.0.1:8000/api/categories`)
            .then(res => setCategory(res.data))
            .catch(err => console.log(err))
    }, [])
    if (!category) return <h1>Loading..</h1>


    return (
        <div>
            <div>
                <select
                    name="category_id"
                    value={value}
                    onChange={(e) => setCategory1(e.target.value)}
                    className="w-full bg-white border border-gray-300 rounded-xl px-3 py-2 
             text-gray-800 shadow-sm 
             focus:outline-none focus:ring-2 focus:ring-blue-500"
                >
                    <option value="">Select category</option>

                    {category.map((c) => (
                        <option key={c.id} value={c.id}>
                            {c.name}
                        </option>
                    ))}
                </select>
            </div>

        </div>


    )
}