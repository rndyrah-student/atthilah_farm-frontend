import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { FiTrash2, FiMinus, FiPlus, FiShoppingBag } from "react-icons/fi";
import { useCart } from "../../context/CartContext";

const CartPage = () => {
  const navigate = useNavigate();
  const { cart, setCart } = useCart();

  console.log("Keranjang:", cart);

  const total = cart.reduce(
    (sum, item) => sum + (item.harga || 0) * (item.jumlah || 0),
    0
  );

  const handleQuantityChange = (produk_id, newQty) => {
    if (newQty < 1) return;
    setCart((prev) =>
      (prev || []).map((item) =>
        item.produk_id === produk_id ? { ...item, jumlah: newQty } : item
      )
    );
  };

  const handleRemoveItem = (produk_id) => {
    if (!window.confirm("Hapus produk ini dari keranjang?")) return;
    setCart((prev) => (prev || []).filter((i) => i.produk_id !== produk_id));
    toast.success("Produk dihapus dari keranjang");
  };

  const handleCheckout = () => {
    if (!cart || cart.length === 0) {
      toast.error("Keranjang masih kosong");
      return;
    }
    const token = localStorage.getItem("token");
    if (!token) {
      if (
        confirm(
          "Anda harus login untuk melanjutkan checkout. Pergi ke halaman login?"
        )
      ) {
        navigate("/");
      }
      return;
    }
    navigate("/checkout");
  };

  const isEmpty = !cart || cart.length === 0;

  return (
    <div className="min-h-screen bg-gray-50 py-8 pt-[90px]">
      <div className="max-w-7xl mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Section - Cart Items */}
          <div className="lg:col-span-2">
            <div className="mb-6 text-left">
              <h1 className="text-3xl font-bold text-gray-900">Keranjang Kamu</h1>
              <p className="text-gray-600 mt-1">
                {isEmpty
                  ? "0 Items"
                  : `${cart.length} Item${cart.length > 1 ? "s" : ""}`}
              </p>
              {!isEmpty && (
                <p className="text-lg font-semibold text-gray-900 mt-2">
                  Rp{total.toLocaleString("id-ID")} Subtotal
                </p>
              )}
            </div>

            {isEmpty ? (
              <div className="bg-white rounded-lg shadow-sm p-12 text-center">
                <FiShoppingBag className="w-16 h-16 mx-auto text-gray-300 mb-4" />
                <p className="text-gray-600 text-lg">
                  Keranjang Anda masih kosong
                </p>
                <button
                  onClick={() => navigate("/catalog")}
                  className="mt-4 px-6 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 transition"
                >
                  Mulai Belanja
                </button>
              </div>
            ) : (
              <div className="space-y-4">
                {cart.map((item) => (
                  <div
                    key={item.produk_id}
                    className="bg-white rounded-lg shadow-sm p-6 hover:shadow-md transition"
                  >
                    <div className="flex gap-6">
                      {/* Product Image */}
                      <div className="flex-shrink-0">
                        <img
                          src={item.foto_url || "/img/default.png"}
                          alt={item.nama}
                          className="w-48 h-32 object-cover rounded-lg"
                        />
                      </div>

                      {/* Product Details */}
                      <div className="flex-1">
                        <div className="flex justify-between items-start">
                          <div>
                            <h3 className="font-semibold text-gray-900 text-lg mb-1">
                              {item.nama}
                            </h3>
                            <p className="text-gray-600 text-sm mb-3">
                              Berat: {item.berat || "Default"} | Size:{" "}
                              {item.ukuran || "Standard"}
                            </p>
                          </div>
                          <button
                            onClick={() => handleRemoveItem(item.produk_id)}
                            className="text-gray-400 hover:text-red-600 transition p-2"
                            aria-label="Remove item"
                          >
                            <FiTrash2 className="w-5 h-5" />
                          </button>
                        </div>

                        <div className="flex items-center justify-between mt-4">
                          {/* Quantity Controls */}
                          <div className="flex items-center border border-gray-300 rounded-lg">
                            <button
                              disabled={item.jumlah <= 1}
                              onClick={() =>
                                handleQuantityChange(
                                  item.produk_id,
                                  item.jumlah - 1
                                )
                              }
                              className={`px-4 py-2 hover:bg-gray-100 transition ${
                                item.jumlah <= 1
                                  ? "opacity-30 cursor-not-allowed"
                                  : ""
                              }`}
                            >
                              <FiMinus className="w-4 h-4" />
                            </button>
                            <span className="px-6 py-2 border-x border-gray-300 font-medium min-w-[60px] text-center">
                              {item.jumlah}
                            </span>
                            <button
                              onClick={() =>
                                handleQuantityChange(
                                  item.produk_id,
                                  item.jumlah + 1
                                )
                              }
                              className="px-4 py-2 hover:bg-gray-100 transition"
                            >
                              <FiPlus className="w-4 h-4" />
                            </button>
                          </div>

                          {/* Price */}
                          <div className="text-right">
                            <p className="text-2xl font-bold text-green-600">
                              Rp{(item.harga || 0).toLocaleString("id-ID")}
                            </p>
                            {item.harga_asli &&
                              item.harga_asli > item.harga && (
                                <p className="text-sm text-gray-500 line-through">
                                  Rp{item.harga_asli.toLocaleString("id-ID")}
                                </p>
                              )}
                          </div>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>

          {/* Right Section - Order Summary */}
          {!isEmpty && (
            <div className="lg:col-span-1">
              <div className="bg-gray-100 rounded-lg p-6 sticky top-24">
                <h2 className="text-2xl font-bold text-gray-900 mb-6">
                  Ringkasan Pesanan
                </h2>

                {/* Price Breakdown */}
                <div className="space-y-3 mb-6">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal</span>
                    <span className="font-semibold">
                      Rp{total.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Biaya Pengiriman</span>
                    <span className="font-semibold">Rp0</span>
                  </div>
                  <div className="border-t border-gray-300 pt-3">
                    <div className="flex justify-between items-center">
                      <span className="text-gray-700">Estimasi Pajak</span>
                      <span className="text-gray-700">—</span>
                    </div>
                  </div>
                </div>

                {/* Total */}
                <div className="border-t-2 border-gray-300 pt-4 mb-6">
                  <div className="flex justify-between items-center mb-2">
                    <span className="text-xl font-bold text-gray-900">
                      Estimasi Total
                    </span>
                    <span className="text-2xl font-bold text-gray-900">
                      Rp{total.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>

                {/* Checkout Buttons */}
                <div className="space-y-3">
                  <button
                    onClick={handleCheckout}
                    className="w-full py-3 bg-green-600 text-white font-semibold rounded-lg hover:bg-green-700 transition shadow-md"
                  >
                    Checkout
                  </button>
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartPage;
