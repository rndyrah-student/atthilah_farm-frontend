// src/pages/CartPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import {
  getCart,
  updateCartItem,
  deleteCartItem,
} from "../api/apiService"; // sesuaikan path API Anda

const CartPage = ({ token }) => {
  const [cartItems, setCartItems] = useState([]);
  const [loading, setLoading] = useState(true);
  const [updating, setUpdating] = useState(false);
  const navigate = useavigate();

  // Muat keranjang saat pertama kali
  useEffect(() => {
    const fetchCart = async () => {
      try {
        const response = await getCart(token);
        // Sesuaikan struktur respons API Anda
        const items = Array.isArray(response) ? response : response?.data || [];
        setCartItems(items);
      } catch (err) {
        console.error("Gagal memuat keranjang:", err);
        toast.error("Gagal memuat keranjang");
      } finally {
        setLoading(false);
      }
    };

    if (token) fetchCart();
  }, [token]);

  // Hitung total
  const total = cartItems.reduce(
    (sum, item) => sum + (item.harga || 0) * (item.jumlah || 1),
    0
  );

  // Ubah jumlah
  const handleQuantityChange = async (itemId, newQty) => {
    if (newQty < 1) return;
    setUpdating(true);
    try {
      await updateCartItem(itemId, { jumlah: newQty }, token);
      setCartItems((prev) =>
        prev.map((item) =>
          item.id === itemId || item.produk_id === itemId
            ? { ...item, jumlah: newQty }
            : item
        )
      );
    } catch (err) {
      console.error("Gagal update jumlah:", err);
      toast.error("Gagal mengubah jumlah");
    } finally {
      setUpdating(false);
    }
  };

  // Hapus item
  const handleRemoveItem = async (itemId) => {
    if (!window.confirm("Hapus produk ini dari keranjang?")) return;
    try {
      await deleteCartItem(itemId, token);
      setCartItems((prev) =>
        prev.filter(
          (item) => !(item.id === itemId || item.produk_id === itemId)
        )
      );
      toast.success("Produk dihapus dari keranjang");
    } catch (err) {
      console.error("Gagal hapus item:", err);
      toast.error("Gagal menghapus produk");
    }
  };

  // Lanjut ke checkout (opsional: nanti ke halaman order)
  const handleCheckout = () => {
    if (cartItems.length === 0) {
      toast.error("Keranjang masih kosong");
      return;
    }
    navigate("/orders/new"); // atau "/checkout"
  };

  if (loading) {
    return (
      <div className="min-h-screen flex items-center justify-center">
        Memuat keranjang...
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8">
      <div className="max-w-4xl mx-auto px-4">
        <h1 className="text-2xl font-bold text-gray-800 mb-6">Keranjang Belanja</h1>

        {cartItems.length === 0 ? (
          <div className="text-center py-12">
            <p className="text-gray-600">Keranjang Anda masih kosong</p>
            <button
              onClick={() => navigate("/catalog")}
              className="mt-4 px-4 py-2 bg-green-600 text-white rounded hover:bg-green-700"
            >
              Lihat Produk
            </button>
          </div>
        ) : (
          <>
            <div className="bg-white rounded-lg shadow overflow-hidden">
              {cartItems.map((item) => {
                const productId = item.id || item.produk_id;
                const productName = item.nama || item.nama_produk;
                const price = item.harga || 0;
                const qty = item.jumlah || 1;
                const image = item.gambar || "/placeholder.jpg";

                return (
                  <div
                    key={productId}
                    className="flex items-center p-4 border-b last:border-b-0"
                  >
                    <img
                      src={image}
                      alt={productName}
                      className="w-16 h-16 object-cover rounded"
                    />
                    <div className="ml-4 flex-1">
                      <h3 className="font-medium text-gray-800">{productName}</h3>
                      <p className="text-green-600 font-semibold">
                        Rp{price.toLocaleString("id-ID")}
                      </p>
                    </div>

                    {/* Quantity */}
                    <div className="flex items-center space-x-2">
                      <button
                        onClick={() => handleQuantityChange(productId, qty - 1)}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
                        disabled={updating}
                      >
                        -
                      </button>
                      <span className="w-10 text-center">{qty}</span>
                      <button
                        onClick={() => handleQuantityChange(productId, qty + 1)}
                        className="w-8 h-8 rounded-full bg-gray-200 flex items-center justify-center"
                        disabled={updating}
                      >
                        +
                      </button>
                    </div>

                    {/* Hapus */}
                    <button
                      onClick={() => handleRemoveItem(productId)}
                      className="ml-4 text-red-500 hover:text-red-700"
                    >
                      Hapus
                    </button>
                  </div>
                );
              })}
            </div>

            {/* Ringkasan */}
            <div className="mt-6 bg-white p-4 rounded-lg shadow flex justify-between items-center">
              <div>
                <p className="text-lg font-bold">
                  Total: <span className="text-green-600">Rp{total.toLocaleString("id-ID")}</span>
                </p>
              </div>
              <button
                onClick={handleCheckout}
                className="px-6 py-2 bg-green-600 text-white rounded hover:bg-green-700"
              >
                Lanjutkan ke Pemesanan
              </button>
            </div>
          </>
        )}
      </div>
    </div>
  );
};

export default CartPage;