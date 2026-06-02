import React from "react";
export default function Varientdatailcomp({ variant }) {
    if (!variant) {
        return <p className="text-center mt-10 text-gray-500">Loading...</p>;
    }

    return (
       <div className="w-full mx-auto bg-white shadow-lg rounded-xl p-10">

            {/* SKU + QTY */}
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-xl font-bold text-gray-800">
                   sku: {variant.sku}
                </h2>

                <span className="bg-blue-100 text-blue-600 px-3 py-1 rounded text-sm">
                    Qty: {variant.quantity}
                </span>
            </div>

            {/* SPECS */}
            <div className="grid grid-cols-2 gap-3 text-gray-700 text-sm">

                <p><span className="font-semibold">Width:</span> {variant.width}</p>
                <p><span className="font-semibold">Ratio:</span> {variant.ratio}</p>

                <p><span className="font-semibold">Diameter:</span> {variant.diameter}</p>
                <p><span className="font-semibold">Speed:</span> {variant.speed_index}</p>

                <p><span className="font-semibold">Weight:</span> {variant.weight}</p>
                <p><span className="font-semibold">Product ID:</span> {variant.product_id}</p>

            </div>
        </div>
    )
}