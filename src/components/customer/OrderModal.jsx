import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";

const OrderModal = ({ product, user, onClose, onSubmit, isLoading }) => {
  const [jumlah, setJumlah] = useState(1);
  const [catatan, setCatatan] = useState("");
  const navigate = useNavigate();

  useEffect(() => {
    setJumlah(1);
    setCatatan("");
  }, [product]);
  const productName =
    product.nama_produk || product.name || "Produk Tanpa Nama";
  const price = Number(product.harga ?? product.price ?? 0);
  const productImage = product.foto_url || "/img/default.png";
  const productStok = Number(product.stok ?? 0);
  const totalPrice = price * jumlah;
  console.log("User:", user);

  const handleSubmit = (e) => {
    e.preventDefault();

    // Cek apakah user sudah login
    if (!user) {
      toast.error("Silakan login terlebih dahulu untuk mengakses fitur ini!");
      navigate("/");
      onClose();
      return;
    }

    if (jumlah <= 0) {
      alert("Jumlah minimal 1");
      return;
    }
    if (jumlah > productStok) {
      alert(`Stok maksimal ${productStok}`);
      return;
    }

    onSubmit({ product, jumlah, catatan, totalPrice });
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b">
          <div>
            <h3 className="text-lg font-semibold">
              Pesan: {product.nama_produk || product.name}
            </h3>
            <p className="text-sm text-gray-500">
              Pilih jumlah dan konfirmasi pesanan
            </p>
          </div>
          <button onClick={onClose} className="p-2 rounded hover:bg-gray-100">
            <X size={20} />
          </button>
        </div>

        <form
          onSubmit={handleSubmit}
          className="p-6 grid grid-cols-1 md:grid-cols-3 gap-6"
        >
          <div className="md:col-span-1">
            <img
              src={productImage}
              alt={productName}
              className="w-full h-40 object-cover"
              onError={(e) => (e.target.src = "/img/default.png")}
            />

            <div className="mt-3 text-sm text-gray-600">
              Stok tersedia: {productStok}
            </div>
          </div>

          <div className="md:col-span-2 space-y-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Jumlah
              </label>
              <div className="inline-flex items-center mt-2">
                <button
                  type="button"
                  onClick={() => setJumlah((v) => Math.max(1, v - 1))}
                  className="px-3 py-2 bg-gray-100 rounded-l border border-r-0"
                >
                  -
                </button>
                <input
                  type="number"
                  min="1"
                  max={productStok}
                  value={jumlah}
                  onChange={(e) =>
                    setJumlah(Math.max(1, parseInt(e.target.value || "1")))
                  }
                  className="w-24 text-center px-3 py-2 border-t border-b border-gray-200"
                />
                <button
                  type="button"
                  onClick={() => setJumlah((v) => Math.min(productStok, v + 1))}
                  className="px-3 py-2 bg-gray-100 rounded-r border border-l-0"
                >
                  +
                </button>
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Catatan (opsional)
              </label>
              <textarea
                value={catatan}
                onChange={(e) => setCatatan(e.target.value)}
                rows="3"
                className="w-full mt-2 px-3 py-2 border rounded focus:outline-none focus:ring-2 focus:ring-green-500"
                placeholder="Contoh: saya ingin berkonsultasi tentang produk ini"
              />
            </div>

            <div className="flex items-center justify-between">
              <div>
                <div className="text-sm text-gray-500">Harga satuan</div>
                <div className="text-lg font-bold text-green-600">
                  Rp {Number.isFinite(price) ? price.toLocaleString() : 0}
                </div>
              </div>

              <div className="text-right">
                <div className="text-sm text-gray-500">Total</div>
                <div className="text-xl font-extrabold text-gray-900">
                  Rp{" "}
                  {Number.isFinite(totalPrice)
                    ? totalPrice.toLocaleString()
                    : 0}
                </div>
              </div>
            </div>

            <div className="flex gap-3">
              <button
                type="button"
                onClick={onClose}
                className="flex-1 px-4 py-2 border rounded-lg text-sm font-medium"
              >
                Batal
              </button>
              <button
                type="submit"
                disabled={isLoading}
                className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg text-sm font-semibold hover:bg-green-700 disabled:opacity-60"
              >
                {isLoading ? "Memproses..." : "Pesan Sekarang"}
              </button>
            </div>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;
