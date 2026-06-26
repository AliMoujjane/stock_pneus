import React, { useState } from "react";
import { Link } from "react-router-dom";
import { Navigate } from "react-router-dom";
import Productlist from "../pages/product/ProductList";
import backProduct from '../assets/image/backgroundProduct.png';
export default function Productlistcomp({ product, onDelet }) {
  const [searchTerm, setSearchTerm] = useState("");

  const filteredProducts = product.filter((p) =>
    p.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    (p.description && p.description.toLowerCase().includes(searchTerm.toLowerCase()))
  )

  console.log(product);
  return (

    <div
      className="w-full min-h-screen p-6 bg-cover bg-center bg-fixed"
      style={{ backgroundImage: `url(${backProduct})` }}
    >
      {/* الـ Container الأساسي ديالك */}
      <div className="w-full flex flex-col gap-6 bg-white/0 backdrop-blur-sm p-6 rounded-2xl">

        <div className="w-full max-w-2xl mx-auto mb-4 flex items-center gap-3">
          {/* Champ de recherche */}
          <div className="relative flex-1">
            <input
              type="text"
              placeholder="🔍 Rechercher un pneu ou produit..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full px-5 py-3 pl-12 rounded-xl border border-gray-200 focus:border-red-500 focus:ring-2 focus:ring-red-100 shadow-sm transition outline-none text-sm text-gray-700 bg-white"
            />

            {searchTerm && (
              <button
                onClick={() => setSearchTerm("")}
                className="absolute right-4 top-3.5 text-xs text-gray-400 hover:text-gray-600 font-semibold"
              >
                Effacer
              </button>
            )}
          </div>

          {/* Bouton */}
          <Link
            to="/addproduct"
            className="px-6 py-3 bg-red-600 text-white rounded-xl hover:bg-green-700 transition duration-300 shadow-md"
          >
            + Ajouter
          </Link>
        </div>

        {/* 📦 4️⃣ عرض المنتجات المفلترة */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6 justify-items-center">
          {filteredProducts.length > 0 ? (
            filteredProducts.map((p) => (
              <div key={p.id} className="bg-white p-4 rounded-xl shadow border border-gray-100 flex flex-col w-full max-w-[280px]">
                {/* IMAGE */}
                <img
                  src=
                  {p.image || "/default.png"}

                  alt={p.name}
                  className="w-full h-40 object-cover rounded-lg mb-3"
                />
                {/* NAME */}
                <h2 className="text-lg font-bold text-gray-800 mb-1">{p.name}</h2>
                {/* DESCRIPTION */}
                <p className="text-gray-500 text-sm line-clamp-2 mb-3">
                  {p.description}
                </p>
                {/* CATEGORY */}
                <p className="text-xs font-semibold text-blue-500 mb-4 bg-blue-50 px-2 py-1 rounded self-start">
                  Category ID: {p.category_id}
                </p>
                {/* ACTIONS */}
                <div className="mt-auto flex justify-between gap-2 pt-2 border-t border-gray-50">
                  <Link
                    to={`/products/${p.id}`}
                    className="bg-blue-500 hover:bg-blue-600 text-white text-xs px-3 py-2 rounded-lg font-medium transition text-center flex-1"
                  >
                    Detail
                  </Link>
                  <Link
                    to={`/editproduct/${p.id}`}
                    className="bg-gray-500 hover:bg-gray-600 text-white text-xs px-3 py-2 rounded-lg font-medium transition text-center flex-1"
                  >
                    Edit
                  </Link>
                  <button
                    onClick={() => onDelet(p.id)}
                    className="bg-red-500 hover:bg-red-600 text-white text-xs px-3 py-2 rounded-lg font-medium transition flex-1"
                  >
                    Delete
                  </button>
                </div>
              </div>
            ))
          ) : (
            <div className="col-span-full text-center text-gray-400 py-12">
              ❌ Aucun produit trouvé pour "{searchTerm}"
            </div>
          )}
        </div>
      </div>
    </div>
  );

}