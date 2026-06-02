import axios from "axios";
import React, { useEffect, useState } from "react";

export default function Dashboard() {
    const [stock, setStock] = useState('')
    useEffect((() => {
        axios.get(`http://127.0.0.1:8000/api/dashboard`)
            .then(res => setStock(res.data))
            .then(err => console.log(err))
            
    }

    ), [])
    

   

return (
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen hover:shadow-md transition">

        {/* Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4 shadow-sm border rounded-xl ">

            <div className="bg-white p-4 rounded-xl shadow">
                <h2 className="text-green-500">Total In</h2>
                <p className="text-2xl font-bold text-green-600">
                    {stock.total_in}
                </p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
                <h2 className="text-red-500">Total Out</h2>
                <p className="text-2xl font-bold text-red-600">
                    {stock.total_out}
                </p>
            </div>

            <div className="bg-white p-4 rounded-xl shadow">
                <h2 className="text-blue-500">Total Stock</h2>
                <p className="text-2xl font-bold text-blue-600">
                    {stock.total_stock}
                </p>
            </div>

        </div>

        {/* Last Movements */}
        <div className="bg-white p-4 rounded-xl shadow">
            <h2 className="text-lg font-semibold mb-4">Last Movements</h2>

            <table className="w-full text-left">
                <thead>
                    <tr className="text-blue-500 border-b">
                        <th className="py-2">Type</th>
                        <th>Quantity</th>
                        <th>Date</th>
                    </tr>
                </thead>

                <tbody>
                    {stock && stock.last_movements.map((item) => (
                        <tr key={item.id} className="border-b hover:bg-gray-50">
                            <td className={
                                item.type === "in"
                                    ? "text-green-600 py-2"
                                    : "text-red-600 py-2"
                            }>
                                {item.type}
                            </td>

                            <td>{item.quantity}</td>
                            <td>{item.date}</td>
                        </tr>
                    ))}
                </tbody>
            </table>
        </div>

    </div>
);

    
}