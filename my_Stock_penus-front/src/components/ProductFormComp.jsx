import React from "react";
import { useState, useEffect } from "react";
import Productformpage from "../pages/product/ProductFormPage";

import Categoryselectcomp from "./select/CategorySelect";
export default function Productformcomp({ onSubmit, product }) {
  const [categoryId, setCategoryId] = useState("");
  const [image, setImage] = useState("");
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  useEffect(() => {
    if (product) {
      setName(product.name || "");
      setImage(null)
      setCategoryId(product.category_id || "");
      setDescription(product.description || "");
    }
  }, [product]);


  const handleSubmit = (e) => {
    e.preventDefault()
    onSubmit({
      category_id: categoryId,
      image: image,
      name: name,
      description: description,

    })

  }


  return (
    <div className="max-w-[1200px] mx-auto mt-10  bg-white p-6 rounded-lg shadow border border-blue-200 hover:border-blue-400 transition">
      <h2 className="text-2xl font-bold mb-6">

      </h2>

      <form onSubmit={handleSubmit} className="space-y-5" >
        <Categoryselectcomp value={categoryId} setCategory1={setCategoryId} />

        {/* NAME */}
        <div>
          <label className="block mb-2 text-sm font-medium text-blue-700">
            Product Name
          </label>
          <input
            name="name"
            type="text"
            placeholder="Enter product name"
            value={name}
            onChange={(e) => setName(e.target.value)}
            className="w-full border border-gray-300 rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
        <div>
          <label className="block mb-2 text-sm font-medium text-blue-700">
            Product Image
          </label>

          <input
            name="image"

            type="file"
            onChange={(e) => setImage(e.target.files[0])}
            className="w-full border border-gray-300 rounded-lg px-4 py-2"
          />
        </div>

        {/* DESCRIPTION */}
        <div>
          <label className="block mb-2 text-sm font-semibold text-blue-700">Description          </label>
          <textarea
            name="description"
            rows="4"
            placeholder="Enter description"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            className="w-full p-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-blue-400"
          ></textarea>
        </div>

        {/* BUTTON */}
        <button
          type="submit"

          className="w-full bg-blue-500 text-white py-2 rounded-lg hover:bg-blue-600 transition"
        >
          Save
        </button>


      </form>

    </div>
  )
}