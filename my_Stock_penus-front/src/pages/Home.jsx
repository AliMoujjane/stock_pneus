import Navbar from "../components/Navbar.jsx";
import React from "react";
import backhome from '../assets/image/backgroundhome.png';
export default function Home() {
    return (
        <div
            className="h-screen w-full bg-cover bg-center bg-no-repeat flex items-center justify-start relative overflow-hidden"
            style={{ backgroundImage: `url(${backhome})` }}
        >
            {/* 1️⃣ الـ Overlay خفيف باش الألوان د الطوموبيل يبقاو حيين ومنورين */}
            <div className="absolute inset-0 bg-black/0 pointer-events-none"></div>

            {/* 2️⃣ CONTAINER الرئيسي: مدفوع لليسر بـ justify-start وزدنا px-6 md:px-16 */}
            <div className="relative z-10 w-full max-w-7xl mx-auto px-6 md:px-16 flex justify-start">

                {/* 3️⃣ الـ CARD الزجاجية (Glassmorphism) جات ف اليسر */}
                <div className="bg-black/40 backdrop-blur-md border border-white/10 p-8 md:p-10 rounded-2xl w-full max-w-md text-left text-white shadow-2xl">

                    {/* اللوغو والهوية */}
                    <div className="flex items-center gap-3 mb-4">
                        <div className="bg-red-600 p-2 rounded-lg">
                            <span className="text-xl">⚙️</span>
                        </div>
                        <div>
                            <h1 className="text-2xl font-black uppercase tracking-tight text-white">
                                UNION AUTO <span className="text-red-600">SERVICE</span>
                            </h1>
                            <p className="text-[10px] text-gray-400 uppercase tracking-widest">Système de Gestion</p>
                        </div>
                    </div>

                    <div className="w-16 h-1 bg-red-600 mb-6"></div>

                    {/* النص الترحيبي */}
                    <p className="text-gray-200 text-sm md:text-base mb-6 leading-relaxed">
                        Bienvenue dans votre espace de gestion. Utilisez les raccourcis ci-dessous pour ajouter rapidement des éléments au stock :
                    </p>

                    {/* ⚡ الأزرار السريعة ديال الإضافة (Quick Add Shortcuts) */}
                    <div className="space-y-3">

                        {/* 1️⃣ زر إضافة منتج جديد */}
                        <button
                            onClick={() => window.location.href = '/addproduct'} // أو خدم بـ useNavigate د react-router
                            className="w-full flex items-center justify-between bg-red-600 hover:bg-red-700 text-white font-bold uppercase tracking-wider text-xs px-5 py-4 rounded-xl shadow-lg shadow-red-600/25 transition duration-200 transform hover:-translate-y-0.5"
                        >
                            <span>📦 Ajouter un Produit</span>
                            <span className="text-sm">＋</span>
                        </button>

                        {/* 2️⃣ زر إضافة فيريانت (Variant) جديد */}
                        <button
                            onClick={() => window.location.href = '/addvaraint'}
                            className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 text-white border border-white/10 font-bold uppercase tracking-wider text-xs px-5 py-4 rounded-xl transition duration-200 transform hover:-translate-y-0.5"
                        >
                            <span>🔧 Ajouter une Variante</span>
                            <span className="text-sm">＋</span>
                        </button>
                        <button
                            onClick={() => window.location.href = '/stock'}
                            className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 text-white border border-white/10 font-bold uppercase tracking-wider text-xs px-5 py-4 rounded-xl transition duration-200 transform hover:-translate-y-0.5"
                        >
                            <span>🔧 Stock</span>
                            <span className="text-sm">＋</span>
                        </button>
                          <button
                            onClick={() => window.open('https://uas.ma')}
                            className="w-full flex items-center justify-between bg-white/10 hover:bg-white/20 text-white border border-white/10 font-bold uppercase tracking-wider text-xs px-5 py-4 rounded-xl transition duration-200 transform hover:-translate-y-0.5"
                        >
                            <span>uas.ma</span>
                            <span className="text-sm">↗</span>
                        </button>
                    </div>

                  

                </div>

            </div>
        </div>
    );
}