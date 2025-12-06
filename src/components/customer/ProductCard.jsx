import React, { useState } from "react";
import { ShoppingCart, Plus } from "lucide-react";

const ProductCard = ({ product, onAddToCart, onOrderNow }) => {
  if (!product) return null;

  const price = product.harga || product.price || product.harga_produk || 0;
  const productName = product.nama_produk || product.name || "Produk Tanpa Nama";
  const productImage = product.gambar
    ? `/img/${product.gambar}`
    : "/img/default.png";
  const productStok = product.stok || product.stock || 0;

  return (
    <div className="bg-white rounded-lg shadow-md overflow-hidden hover:shadow-lg transition-shadow">
      {/* Product Image */}
      <div className="relative h-40 bg-gray-200 overflow-hidden">
        <img
          src={productImage}
          alt={productName}
          className="w-full h-full object-cover"
          onError={(e) => (e.target.src = "/img/default.jpg")}
        />
      </div>

      {/* Product Info */}
      <div className="p-4">
        <h3 className="font-semibold text-gray-800 truncate">{productName}</h3>

        {/* Price */}
        <div className="mt-2 text-lg font-bold text-green-600">
          Rp {typeof price === "number" ? price.toLocaleString() : "0"}
        </div>

        {/* Stock */}
        <div className="mt-1 text-sm text-gray-500">
          Stok: {productStok || 0}
        </div>

        {/* Action Buttons */}
        <div className="mt-4 flex gap-2">
          <button
            onClick={() => onAddToCart(product)}
            disabled={productStok === 0}
            className={`flex-1 py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
              productStok === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-blue-600 text-white hover:bg-blue-700"
            }`}
          >
            <ShoppingCart size={16} />
            Keranjang
          </button>

          <button
            onClick={() => onOrderNow(product)}
            disabled={productStok === 0}
            className={`flex-1 py-2 rounded-lg font-semibold transition flex items-center justify-center gap-2 ${
              productStok === 0
                ? "bg-gray-300 text-gray-500 cursor-not-allowed"
                : "bg-green-600 text-white hover:bg-green-700"
            }`}
          >
            <Plus size={16} />
            Pesan
          </button>
        </div>
      </div>
    </div>
  );
};

export default ProductCard;