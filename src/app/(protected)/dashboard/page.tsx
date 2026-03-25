"use client";

import { useQuery } from "@tanstack/react-query";
import { AlertCircle, PackageX } from "lucide-react";

// Import komponen yang sudah dipisah
import Navbar from "./navbar"; // Pastikan path-nya benar
import Footer from "./footer";

import { getProducts } from "../../../lib/queries/authQueries";

export default function DashboardPage() {
  // Query untuk produk tetap di sini karena spesifik untuk konten dashboard
  const {
    data: products,
    isLoading,
    isError,
    error,
  } = useQuery({
    queryKey: ["products"],
    queryFn: getProducts,
  });

  // Helper gambar dummy
  const getGamingImage = (index: number) => {
    const images = [
      "https://images.unsplash.com/photo-1616763355548-1b606f439f86?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1603481588273-2f908a9a7a1b?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1511467687858-23d96c32e4ae?q=80&w=800&auto=format&fit=crop",
      "https://images.unsplash.com/photo-1587202372775-e229f172b9d7?q=80&w=800&auto=format&fit=crop",
    ];
    return images[(index || 0) % images.length];
  };

  return (
    <div className="min-h-screen bg-white font-sans text-gray-900">
      {/* 1. NAVBAR (Sudah dipisah, tinggal panggil) */}
      <Navbar />

      <main className="max-w-7xl mx-auto px-6 py-10 space-y-16">
        {/* 2. HERO SECTION */}
        <section className="grid lg:grid-cols-3 gap-6">
          <div className="lg:col-span-2 relative overflow-hidden rounded-[2rem] bg-gradient-to-br from-[#ccd6f6] to-[#e0e7ff] min-h-[400px] flex items-center p-12 group">
            <div className="relative z-10 max-w-xs">
              <h2 className="text-6xl font-black text-blue-900 leading-[0.9] tracking-tighter">
                PLAY
                <br />
                YOUR
                <br />
                WAY
              </h2>
              <p className="mt-6 text-blue-800/70 font-medium text-lg italic">
                Premium gaming gear essentials for the ultimate experience.
              </p>
              <button className="mt-8 bg-blue-900 text-white px-8 py-3 rounded-full font-bold text-sm uppercase tracking-widest hover:bg-blue-800 transition shadow-lg">
                Explore Now
              </button>
            </div>
            <div className="absolute right-0 bottom-0 w-1/2 h-full">
              <img
                src="https://images.unsplash.com/photo-1587831990711-23ca6441447b?auto=format&fit=crop&q=80&w=800"
                alt="Gaming Setup"
                className="w-full h-full object-contain object-bottom transform group-hover:scale-105 transition duration-700"
              />
            </div>
          </div>

          <div className="relative overflow-hidden rounded-[2rem] bg-[#2e1065] p-10 flex flex-col justify-center text-white">
            <div className="relative z-10">
              <p className="text-xs font-black uppercase tracking-[0.3em] text-purple-300 mb-2">
                NVIDIA PC GAMES
              </p>
              <h3 className="text-3xl font-bold leading-tight mb-6">
                Choose your PC <br /> and play instantly.
              </h3>
              <button className="border-2 border-white/30 hover:border-white px-6 py-2 rounded-full text-xs font-bold uppercase transition">
                Read More
              </button>
            </div>
            <div className="absolute -right-10 -bottom-10 w-40 h-40 bg-purple-500/20 blur-3xl rounded-full"></div>
          </div>
        </section>

        {/* 3. OFFERS SECTION (Handling Loading, Error, Empty) */}
        <section>
          <div className="flex flex-col items-center mb-12">
            <h2 className="text-3xl font-black uppercase tracking-tighter text-gray-900">
              Offers
            </h2>
            <div className="h-1.5 bg-[#0088b4] w-12 rounded-full mt-2"></div>
          </div>

          {isLoading ? (
            <div className="flex flex-col items-center justify-center py-20 w-full">
              {/* Animasi Ring Berputar */}
              <div className="w-12 h-12 border-4 border-gray-200 border-t-[#0088b4] rounded-full animate-spin"></div>
              <p className="mt-4 text-sm font-bold text-gray-400 uppercase tracking-widest">
                Fetching Gears...
              </p>
            </div>
          ) : isError ? (
            <div className="flex flex-col items-center justify-center p-12 bg-red-50 rounded-[2rem] border border-red-100 text-center">
              <AlertCircle className="w-12 h-12 text-red-500 mb-4" />
              <h3 className="text-xl font-bold text-red-900 mb-2">
                Oops! Something went wrong
              </h3>
              <p className="text-red-600 max-w-md">
                {error instanceof Error
                  ? error.message
                  : "Failed to load products."}
              </p>
            </div>
          ) : products?.length === 0 ? (
            <div className="flex flex-col items-center justify-center p-12 bg-gray-50 rounded-[2rem] border border-gray-100 text-center">
              <PackageX className="w-12 h-12 text-gray-400 mb-4" />
              <h3 className="text-xl font-bold text-gray-800 mb-2">
                No Products Available
              </h3>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-10">
              {products?.map((product: any, index: number) => (
                <div key={product.id} className="group relative flex flex-col">
                  <div className="aspect-square bg-gray-50 rounded-[2rem] overflow-hidden mb-6 flex items-center justify-center p-8 relative">
                    <span className="absolute top-4 left-4 z-10 bg-white/90 backdrop-blur text-[#0088b4] text-[10px] font-black px-3 py-1 rounded-full shadow-sm">
                      20% OFF
                    </span>
                    <img
                      src={getGamingImage(index)}
                      alt={product.title}
                      className="max-h-full object-contain group-hover:scale-110 transition duration-500"
                    />
                  </div>

                  <div className="text-center px-2">
                    <p className="text-[10px] font-black uppercase tracking-widest text-[#0088b4] mb-1">
                      {product.category}
                    </p>
                    <h3 className="text-sm font-bold text-gray-800 line-clamp-1 mb-3 group-hover:text-[#0088b4] transition">
                      {product.title}
                    </h3>
                    <p className="text-xl font-black text-gray-900 mb-4">
                      ${product.price}
                    </p>
                    <button className="w-full py-3 bg-gray-900 text-white text-[10px] font-black rounded-xl uppercase tracking-widest hover:bg-[#0088b4] transition-all shadow-md active:scale-95">
                      View Details
                    </button>
                  </div>
                </div>
              ))}
            </div>
          )}
        </section>

        {/* 4. NOTEBOOKS PREVIEW */}
        <section className="relative h-[400px] rounded-[3rem] overflow-hidden flex items-center bg-gray-900">
          <img
            src="https://images.unsplash.com/photo-1593640408182-31c70c8268f5?auto=format&fit=crop&q=80&w=1200"
            className="absolute inset-0 w-full h-full object-cover opacity-50"
            alt="Gaming Notebooks"
          />
          <div className="relative z-10 px-16">
            <h2 className="text-5xl font-black text-white uppercase tracking-tighter">
              Notebooks
            </h2>
            <p className="text-gray-300 mt-4 max-w-md font-medium text-lg">
              Work and play anywhere with our curated collection of
              high-performance laptops.
            </p>
            <button className="mt-8 bg-[#0088b4] text-white px-10 py-4 rounded-full font-bold uppercase tracking-widest text-xs">
              Shop Collection
            </button>
          </div>
        </section>
      </main>

      <Footer />
    </div>
  );
}
