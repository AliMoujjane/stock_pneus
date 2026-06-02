import React from "react";


export default function ProductDetailcomp({ product }) {
    if (!product) {

        return (
            <div className="text-center p-6 text-gray-500">
                Loading...
            </div>
        );
    }

    return (
        <div className="max-w-md mx-auto bg-white shadow-lg rounded-2xl overflow-hidden">

            {/* IMAGE */}
            <img
                src={
                    product.image
                        ? `http://127.0.0.1:8000/storage/${product.image}`
                        : "/placeholder.png"
                }
                alt={product.name}
                className="w-full h-60 object-cover"
            />

            {/* INFO */}
            <div className="p-5">

                <h2 className="text-2xl font-bold text-gray-800">
                    {product.name}
                </h2>

                <p className="text-gray-600 mt-3">
                    {product.description}
                </p>

                <p className="mt-4 text-sm text-gray-500">
                    <span className="font-semibold">ID:</span> {product.id}
                </p>

            </div>
        </div>
    );
}