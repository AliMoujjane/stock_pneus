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
    <div className="p-6 space-y-6 bg-gray-100 min-h-screen">

        {/* 🎯 HEADER د الصفحة */}
        <div className="flex items-center justify-between border-b pb-4">
            
            <div className="text-xs bg-blue-50 text-blue-600 font-semibold px-3 py-1.5 rounded-full border border-blue-100">
                Mis à jour en temps réel
            </div>
        </div>

        {/* 🎯 CARDS (معزولين، نقيين وفيهم إيموجي كرموز مؤقتة) */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">

            {/* Total In */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-green-500 flex items-center justify-between hover:shadow-md transition duration-200">
                <div className="space-y-2">
                    <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Total Entrées</h2>
                    <p className="text-3xl font-bold text-gray-800">
                        {stock.total_in} <span className="text-xs font-normal text-gray-400">pcs</span>
                    </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-green-50 text-green-600 flex items-center justify-center text-xl font-bold">
                    📥
                </div>
            </div>

            {/* Total Out */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-red-500 flex items-center justify-between hover:shadow-md transition duration-200">
                <div className="space-y-2">
                    <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Total Sorties</h2>
                    <p className="text-3xl font-bold text-gray-800">
                        {stock.total_out} <span className="text-xs font-normal text-gray-400">pcs</span>
                    </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-red-50 text-red-600 flex items-center justify-center text-xl font-bold">
                    📤
                </div>
            </div>

            {/* Total Stock */}
            <div className="bg-white p-6 rounded-2xl shadow-sm border border-blue-500 flex items-center justify-between hover:shadow-md transition duration-200">
                <div className="space-y-2">
                    <h2 className="text-sm font-medium text-gray-400 uppercase tracking-wider">Stock Actuel</h2>
                    <p className="text-3xl font-bold text-blue-600">
                        {stock.total_stock} <span className="text-xs font-normal text-blue-400">pcs</span>
                    </p>
                </div>
                <div className="w-12 h-12 rounded-xl bg-blue-50 text-blue-600 flex items-center justify-center text-xl font-bold">
                    📦
                </div>
            </div>

        </div>

        {/* 🎯 TABLE (Last Movements الاحترافي) */}
        <div className="bg-white rounded-2xl shadow-sm border border-gray-100 overflow-hidden">
            <div className="p-5 border-b border-gray-100 flex items-center justify-between bg-gray-50/50">
                <h2 className="text-lg font-bold text-gray-800 flex items-center gap-2">
                    <span>🔄</span> Derniers Mouvements
                </h2>
                <span className="text-xs text-gray-400 font-medium">Les 10 dernières opérations</span>
            </div>

            <div className="overflow-x-auto">
                <table className="w-full text-left border-collapse">
                    <thead>
                        <tr className="text-gray-400 text-xs font-semibold uppercase tracking-wider border-b border-gray-100 bg-gray-50/70">
                            <th className="p-4 w-1/4">Type</th>
                            <th className="p-4 w-1/3">Quantité</th>
                            <th className="p-4 w-1/3">Date d'opération</th>
                        </tr>
                    </thead>

                    <tbody className="text-sm text-gray-600 divide-y divide-gray-100">
                        {stock && stock.last_movements.map((item) => (
                            <tr key={item.id} className="hover:bg-gray-50/80 transition duration-150">
                                {/* الـ Badge د الـ Type */}
                                <td className="p-4">
                                    <span className={`inline-flex items-center px-2.5 py-1 rounded-md text-xs font-semibold ${
                                        item.type === "in"
                                            ? "bg-green-50 text-green-700 border border-green-100"
                                            : "bg-red-50 text-red-700 border border-red-100"
                                    }`}>
                                        {item.type === "in" ? "📥 Entrée" : "📤 Sortie"}
                                    </span>
                                </td>

                                {/* الـ Quantity بـ ستيل غليظ ونقي */}
                                <td className="p-4 font-semibold text-gray-800">
                                    {item.type === "in" ? "+" : "-"}{item.quantity} pcs
                                </td>

                                {/* الـ Date */}
                                <td className="p-4 text-gray-500 font-medium">
                                    {item.date}
                                </td>
                            </tr>
                        ))}
                    </tbody>
                </table>
            </div>
        </div>²

    </div>
);

    
}