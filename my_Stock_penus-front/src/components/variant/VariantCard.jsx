
import React, { useState } from "react";
import { Link } from "react-router-dom";

export default function Variantcard({ variant, onDelete, resulte, onupdate }) {
    const [qte, setQte] = useState(null);


    return (
<div className="bg-white shadow-sm rounded-lg p-3 border border-gray-500 hover:shadow-md transition">

            {/* HEADER */}
            <div className="flex justify-between items-center mb-3">
                <h2 className="font-[Poppins] text-lg text-gray-800">
                    SKU: <span className="text-blue-600">{variant.sku}</span>
                </h2>

                <span className="inline-flex items-center gap-1 text-xs font-semibold bg-blue-100 text-blue-700 px-3 py-1 rounded-full shadow-sm hover:bg-blue-200 transition">
                    📦 Qty: {variant.quantity}
                </span>
            </div>

            {/* SPECS */}
            <div className="grid grid-cols-2 gap-2 text-sm">

                <div className="bg-white p-2 rounded-md border shadow-sm">
                    <p className="text-xs text-blue-600 font-medium">Width</p>
                    <p className="text-gray-800 font-semibold text-sm">{variant.width}</p>
                </div>

                <div className="bg-white p-2 rounded-md border shadow-sm">
                    <p className="text-xs text-blue-600 font-medium">Ratio</p>
                    <p className="text-gray-800 font-semibold text-sm">{variant.ratio}</p>
                </div>

                <div className="bg-white p-2 rounded-md border shadow-sm">
                    <p className="text-xs text-blue-600 font-medium">Diameter</p>
                    <p className="text-gray-800 font-semibold text-sm">{variant.diameter}</p>
                </div>

                <div className="bg-white p-2 rounded-md border shadow-sm">
                    <p className="text-xs text-blue-600 font-medium">Speed</p>
                    <p className="text-gray-800 font-semibold text-sm">{variant.speed_index}</p>
                </div>

                <div className="bg-white p-2 rounded-md border shadow-sm">
                    <p className="text-xs text-blue-600 font-medium">Weight</p>
                    <p className="text-gray-800 font-semibold text-sm">{variant.weight}</p>
                </div>

                <div className="bg-white p-2 rounded-md border shadow-sm">
                    <p className="text-xs text-blue-600 font-medium">Product ID</p>
                    <p className="text-gray-800 font-semibold text-sm">{variant.product_id}</p>
                </div>

            </div>
            <div className="mt-3 grid grid-cols-3 gap-1 text-center">

                {/* Detail */}
                <Link
                    to={`/variant/${variant.id}`}
                    className="text-xs py-1 bg-blue-500 text-white rounded hover:bg-blue-600 transition"
                >
                    Detail
                </Link>

                {/* Edit */}
                <Link
                    to={`/editvariant/${variant.id}`}
                    className="text-xs py-1 bg-gray-500 text-white rounded hover:bg-gray-600 transition"
                >
                    Edit
                </Link>

                {/* Delete */}
                <button
                    onClick={() => onDelete(variant.id)}
                      className="p-2 text-red-500 hover:bg-red-500 hover:text-white rounded transition"
                  >
                   <i className="fa-solid fa-trash-can"></i>
                </button>

            </div>
            <div className="mt-3 flex items-center justify-center gap-2 border-t border-gray-100 pt-2 text-sm">
                <form >

                    {/* input row */}
                    <div className="flex items-center gap-2">

                        {/* - button */}
                        <button
                            type="button"
                            onClick={() => setQte(qte => Math.max(-1000, qte - 1))}
                            className="bg-red-500 text-white px-3 py-1 rounded"
                        >
                            -
                        </button>

                        {/* input */}
                        <input
                            type="number"
                            className="border p-2 w-full rounded text-center"
                            placeholder="Update quantity"
                            value={qte || ''}
                            onChange={(e) => setQte(Number(e.target.value))}
                            name="qte"

                        />

                        {/* + button */}
                        <button
                            type="button"
                            onClick={() => setQte(qte => qte + 1)}
                            className="bg-green-500 text-white px-3 py-1 rounded"
                        >
                            +
                        </button>

                    </div>

                    {/* valider */}
                    <button
                        type="button"
                        className="bg-blue-500 text-white py-2 rounded hover:bg-blue-700 w-full"
                        onClick={() => onupdate(variant.id, qte)}
                    >
                        Valider
                    </button>

                </form>

            </div>

            <div>{resulte}</div>

        </div>
    );


}