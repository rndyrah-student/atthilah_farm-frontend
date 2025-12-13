import React from "react";
import { ShoppingCart, Plus } from "lucide-react";
import { useNavigate } from 'react-router-dom';

const ProductCard = ({ user, product, onAddToCart, onOrderNow }) => {
  if (!product) return null;
  const price = Number(
    product.harga ?? product.price ?? product.harga_produk ?? 0
  );
  const productName =
    product.nama_produk || product.name || "Produk Tanpa Nama";

  const productImage = product.foto_url || "/img/default.png";
  const productStok = Number(product.stok ?? product.stock ?? 0);

  const navigate = useNavigate();

  return (
    <article className="bg-white rounded-lg shadow-sm hover:shadow-lg transition transform hover:-translate-y-1 overflow-hidden">
      <div className="relative h-44 bg-gray-100">
        <img
          src={productImage}
          alt={productName}
          className="w-full h-full object-cover"
          onError={(e) => (e.target.src = "/img/default.png")}
        />

        {productStok === 0 && (
          <span className="absolute top-3 left-3 bg-red-600 text-white text-xs px-2 py-1 rounded">
            Stok Habis
          </span>
        )}
        {product.diskon && (
          <span className="absolute top-3 right-3 bg-yellow-400 text-black text-xs px-2 py-1 rounded">
            -{product.diskon}%
          </span>
        )}
      </div>

      <div className="p-4 flex flex-col gap-3">
        <div>
          <h3 className="text-sm font-semibold text-gray-900 line-clamp-2">
            {productName}
          </h3>
          <p className="text-xs text-gray-500 mt-1 line-clamp-2">
            {product.kategori?.nama_kategori || product.kategori_nama || ""}
          </p>
        </div>

        <div className="mt-auto flex items-center justify-between gap-4">
          <div>
            <div className="text-lg font-bold text-green-600">
              Rp {Number.isFinite(price) ? price.toLocaleString() : "0"}
            </div>
            <div className="text-xs text-gray-500">Stok: {productStok}</div>
          </div>

          <div className="flex gap-2">
            <button
              onClick={() => onAddToCart(product)}
              disabled={productStok === 0}
              className="p-2 rounded-lg bg-white border border-gray-200 hover:bg-gray-50 disabled:opacity-50"
              title="Tambah ke keranjang"
            >
              <ShoppingCart size={18} className="text-green-600" />
            </button>
              <button
                onClick={() => onOrderNow(product)}
                disabled={productStok === 0}
                className="px-3 py-2 rounded-lg bg-green-600 text-white text-sm font-semibold hover:bg-green-700 disabled:opacity-50"
              >
                <Plus size={14} className="inline mr-2 -ml-1" /> Pesan
              </button>
          </div>
        </div>
      </div>
    </article>
  );
};

export default ProductCard;
