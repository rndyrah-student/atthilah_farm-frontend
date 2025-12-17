import React from "react";
import { useNavigate } from "react-router-dom";

export default function AtthilahFarm() {
  const navigate = useNavigate();

  return (
    <div className="min-h-screen bg-white">

      {/* Hero Section */}
      <section className="relative h-screen bg-gradient-to-r from-emerald-900 to-emerald-700 overflow-hidden pt-[80px]">
        {/* Background Image */}
        <div className="absolute inset-0">
          <img
            src="https://images.unsplash.com/photo-1500382017468-9049fed747ef?w=1920&h=600&fit=crop"
            alt="Farm"
            className="w-full h-full object-cover"
          />
        </div>

        {/* Hero Content */}
        <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 md:py-24 lg:py-32">
          <div className="flex flex-col md:flex-row items-center gap-10 lg:gap-16">
            {/* Konten Teks */}
            <div className="text-center md:text-left max-w-2xl">
              <div className="inline-block bg-white/20 backdrop-blur-sm px-4 py-2 rounded-full text-sm font-medium mb-6">
                🌱 Fresh From Our Farm
              </div>
              <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold text-white leading-tight mb-6">
                Kualitas Peternakan Terbaik
              </h1>
              <p className="text-lg sm:text-xl text-emerald-50 mb-8">
                Dibesarkan dengan Cinta, Diproses dengan Hati — Hanya yang
                Terbaik dari Atthilah Farm.
              </p>
              <div className="flex flex-col sm:flex-row justify-center md:justify-start gap-4">
                <button
                  onClick={() => navigate("/catalog")}
                  className="bg-white text-emerald-700 px-8 py-4 rounded-lg font-bold text-lg hover:bg-emerald-50 transition transform hover:scale-105 shadow-lg whitespace-nowrap"
                >
                  Belanja Sekarang
                </button>
              </div>
            </div>
          </div>
        </div>
      </section>
    </div>
  );
}
