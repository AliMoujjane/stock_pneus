import React from "react";
import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";
import Productlist from "../pages/product/ProductList";
export default function Productlistcomp({ product, onDelet }) {


  return (
    <div className="grid grid-cols-4 gap-6 justify-items-center ">
      {product.map((p) => (
        <div key={p.id} className="bg-white p-1 rounded-xl shadow">

          {/* IMAGE */}
          <img
            src={
              p.image === "default.png"
                ? "/default.png"
                : `http://127.0.0.1:8000/storage/${p.image}`
            }
            alt={p.name}
            className="w-full h-40 object-cover rounded-lg mb-3"
          />

          {/* NAME */}
          <h2 className="text-lg font-semibold">{p.name}</h2>

          {/* DESCRIPTION */}
          <p className="text-gray-600 text-sm">
            {p.description}
          </p>

          {/* CATEGORY */}
          <p className="text-xs text-blue-500 mt-2">
            Category ID: {p.category_id}
          </p>
          <div className="mt-auto flex justify-center gap-2 flex-1">
            {/* DETAIL */}
            <button className="bg-blue-500 text-white text-xs px-2 py-1 rounded hover:bg-blue-600">
              <Link to={`/products/${p.id}`}>Detail</Link>

            </button>

            {/* EDIT */}
            <button className="bg-gray-500 text-white text-xs px-2 py-1 rounded hover:bg-yellow-600">
              <Link to={`/editproduct/${p.id}`} >Edit</Link>
            </button>

            {/* DELETE */}
            <button onClick={() => onDelet(p.id)} className="bg-red-500 text-white text-xs px-2 py-1 rounded hover:bg-red-600">
              Delete
            </button>

          </div>

        </div>

      ))}
    </div>

  )

}