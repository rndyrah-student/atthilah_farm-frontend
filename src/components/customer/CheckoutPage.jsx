// src/pages/CheckoutPage.jsx
import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import toast from "react-hot-toast";
import { useCart } from "../../context/CartContext";
import { createPesanan } from "../../api/apiService";
import {
  FiPackage,
  FiTruck,
  FiCreditCard,
  FiShield,
  FiChevronDown,
  FiChevronUp,
} from "react-icons/fi";

const CheckoutPage = () => {
  const { cart, setCart } = useCart();
  const navigate = useNavigate();
  const [hasCheckedInitialCart, setHasCheckedInitialCart] = useState(false);
  const [currentStep, setCurrentStep] = useState(1);
  const [showOrderSummary, setShowOrderSummary] = useState(true);

  useEffect(() => {
    if (!hasCheckedInitialCart) {
      if (!cart || cart.length === 0) {
        toast.error(
          "Keranjang kosong. Silakan tambahkan produk terlebih dahulu."
        );
        navigate("/products", { replace: true });
      }
      setHasCheckedInitialCart(true);
    }
  }, [cart, navigate, hasCheckedInitialCart]);

  // Form state
  const [formData, setFormData] = useState({
    email: "",
    nama: "",
    alamat: "",
    telepon: "",
    catatan: "",
  });

  const [isSubmitting, setIsSubmitting] = useState(false);

  // Hitung total
  const total = cart.reduce((sum, item) => sum + item.harga * item.jumlah, 0);
  const shippingCost = 0; // Gratis ongkir
  const tax = Math.round(total * 0.11); // PPN 11%
  const grandTotal = total + shippingCost + tax;

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
  };

  const validateForm = () => {
    if (!formData.nama.trim()) {
      toast.error("Nama lengkap wajib diisi");
      return false;
    }
    if (!formData.alamat.trim()) {
      toast.error("Alamat wajib diisi");
      return false;
    }
    if (!/^\d{10,13}$/.test(formData.telepon.replace(/\D/g, ""))) {
      toast.error("Nomor telepon tidak valid (min. 10 digit)");
      return false;
    }
    return true;
  };

  const pesananData = {
    nama_pelanggan: formData.nama.trim(),
    email_pelanggan: formData.email.trim(),
    no_telepon_pelanggan: formData.telepon.replace(/\D/g, ""),
    alamat_pengiriman: formData.alamat.trim(),
    catatan: formData.catatan.trim() || null,
    produk: cart.map((item) => ({
      produk_id: item.produk_id,
      jumlah: item.jumlah,
    })),
  };

  const submitOrder = async () => {
    console.log("Isi cart saat checkout:", cart);
    const token = localStorage.getItem("token");
    if (!token) {
      toast.error("Silakan login terlebih dahulu");
      navigate("/login");
      return;
    }

    try {
      setIsSubmitting(true);
      const response = await createPesanan(pesananData, token);
      setCart([]);
      toast.success("Pesanan berhasil dibuat! Cek riwayat pesanan Anda.");
      navigate("/orders", { replace: true });
    } catch (err) {
      console.error("Error saat checkout:", err);

      if (err.status === 422) {
        const errors = Object.values(err.errors || {}).flat();
        errors.forEach((msg) => toast.error(msg));
      } else if (err.status === 401) {
        toast.error("Sesi login berakhir. Silakan login ulang.");
        navigate("/login");
      } else if (err.status === 403) {
        toast.error("Akses ditolak. Anda harus login sebagai pelanggan.");
      } else {
        toast.error(err.message || "Gagal membuat pesanan. Coba lagi nanti.");
      }
    } finally {
      setIsSubmitting(false);
    }
  };

  const handleCheckout = () => {
    if (!validateForm()) return;
    submitOrder();
  };

  if (!cart || cart.length === 0) {
    return (
      <div className="min-h-screen bg-gray-50 flex items-center justify-center">
        <div className="text-center">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-green-600 mx-auto mb-4"></div>
          <p className="text-gray-600">Memuat...</p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-gray-100 py-8 pt-[90px]">
      <div className="max-w-7xl mx-auto px-4">
        {/* Progress Steps */}
        <div className="mb-8">
          <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900 mb-4 text-left">
            Checkout
          </h1>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
          {/* Left Section - Form */}
          <div className="lg:col-span-2 space-y-6">
            {/* Contact Information */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="px-6 py-4">
                <div className="flex items-center text-black">
                  <FiPackage className="w-6 h-6 mr-3" />
                  <h2 className="text-xl font-bold">Informasi Kontak</h2>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Email
                  </label>
                  <input
                    type="email"
                    name="email"
                    value={formData.email}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-green-500 focus:border-transparent transition"
                    placeholder="contoh@email.com"
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Kami akan mengirim konfirmasi pesanan ke email ini
                  </p>
                </div>
              </div>
            </div>

            {/* Shipping Information */}
            <div className="bg-white rounded-xl shadow-md overflow-hidden">
              <div className="px-6 py-4">
                <div className="flex items-center text-black">
                  <FiTruck className="w-6 h-6 mr-3" />
                  <h2 className="text-xl font-bold">Informasi Pengiriman</h2>
                </div>
              </div>
              <div className="p-6 space-y-4">
                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nama Lengkap <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    name="nama"
                    value={formData.nama}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="Masukkan nama lengkap"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Nomor Telepon <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    name="telepon"
                    value={formData.telepon}
                    onChange={handleChange}
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition"
                    placeholder="081234567890"
                    required
                  />
                  <p className="text-xs text-gray-500 mt-1">
                    Format: 08xxxxxxxxxx (minimal 10 digit)
                  </p>
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Alamat Lengkap <span className="text-red-500">*</span>
                  </label>
                  <textarea
                    name="alamat"
                    value={formData.alamat}
                    onChange={handleChange}
                    rows="4"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                    placeholder="Jalan, RT/RW, Kelurahan, Kecamatan, Kabupaten/Kota, Provinsi, Kode Pos"
                    required
                  />
                </div>

                <div>
                  <label className="block text-sm font-medium text-gray-700 mb-2">
                    Catatan Pesanan{" "}
                    <span className="text-gray-400">(Opsional)</span>
                  </label>
                  <textarea
                    name="catatan"
                    value={formData.catatan}
                    onChange={handleChange}
                    rows="3"
                    className="w-full border border-gray-300 rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent transition resize-none"
                    placeholder="Contoh: Kirim pada hari kerja, Hubungi sebelum kirim, dll"
                  />
                </div>
              </div>
            </div>

            {/* Security Badge */}
            <div className="flex items-center justify-center space-x-6 text-sm text-gray-600 py-4">
              <div className="flex items-center">
                <FiShield className="w-5 h-5 text-green-600 mr-2" />
                <span>Secure Checkout</span>
              </div>
              <div className="flex items-center">
                <FiCreditCard className="w-5 h-5 text-blue-600 mr-2" />
                <span>Payment Protected</span>
              </div>
            </div>
          </div>

          {/* Right Section - Order Summary */}
          <div className="lg:col-span-1">
            <div className="bg-white rounded-xl shadow-lg overflow-hidden sticky top-24">
              {/* Header */}
              <div
                className="px-6 py-4 cursor-pointer lg:cursor-default"
                onClick={() => setShowOrderSummary(!showOrderSummary)}
              >
                <div className="flex items-center justify-between text-black">
                  <h2 className="text-xl font-bold">Ringkasan Pesanan</h2>
                  <button className="lg:hidden">
                    {showOrderSummary ? <FiChevronUp /> : <FiChevronDown />}
                  </button>
                </div>
              </div>

              {/* Content */}
              <div
                className={`${showOrderSummary ? "block" : "hidden lg:block"}`}
              >
                {/* Items List */}
                <div className="p-6 max-h-64 overflow-y-auto border-b">
                  <div className="space-y-4">
                    {cart.map((item) => (
                      <div key={item.produk_id} className="flex gap-4">
                        <div className="relative flex-shrink-0">
                          <img
                            src={item.foto_url || "/img/default.png"}
                            alt={item.nama}
                            className="w-16 h-16 object-cover rounded-lg border"
                          />
                          <span className="absolute -top-2 -right-2 bg-green-600 text-white text-xs font-bold rounded-full w-6 h-6 flex items-center justify-center">
                            {item.jumlah}
                          </span>
                        </div>
                        <div className="flex-1 min-w-0">
                          <h3 className="font-medium text-gray-900 text-sm truncate">
                            {item.nama}
                          </h3>
                          <p className="text-sm text-gray-500">
                            {item.jumlah} x Rp
                            {item.harga.toLocaleString("id-ID")}
                          </p>
                          <p className="text-sm font-semibold text-gray-900 mt-1">
                            Rp
                            {(item.harga * item.jumlah).toLocaleString("id-ID")}
                          </p>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>

                {/* Price Details */}
                <div className="p-6 space-y-3 border-b">
                  <div className="flex justify-between text-gray-700">
                    <span>Subtotal ({cart.length} item)</span>
                    <span className="font-medium">
                      Rp{total.toLocaleString("id-ID")}
                    </span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>Ongkos Kirim</span>
                    <span className="font-medium text-green-600">GRATIS</span>
                  </div>
                  <div className="flex justify-between text-gray-700">
                    <span>PPN (11%)</span>
                    <span className="font-medium">
                      Rp{tax.toLocaleString("id-ID")}
                    </span>
                  </div>
                </div>

                {/* Total */}
                <div className="p-6 bg-gray-50">
                  <div className="flex justify-between items-center mb-6">
                    <span className="text-lg font-bold text-gray-900">
                      Total Pembayaran
                    </span>
                    <span className="text-2xl font-bold text-green-600">
                      Rp{grandTotal.toLocaleString("id-ID")}
                    </span>
                  </div>

                  {/* Checkout Button */}
                  <button
                    onClick={handleCheckout}
                    disabled={isSubmitting}
                    className={`w-full py-4 rounded-lg font-bold text-white text-lg shadow-lg transform transition-all duration-200 ${
                      isSubmitting
                        ? "bg-gray-400 cursor-not-allowed"
                        : "bg-gradient-to-r from-green-600 to-green-700 hover:from-green-700 hover:to-green-800 hover:shadow-xl hover:scale-105"
                    }`}
                  >
                    {isSubmitting ? (
                      <div className="flex items-center justify-center">
                        <div className="animate-spin rounded-full h-5 w-5 border-b-2 border-white mr-2"></div>
                        Memproses...
                      </div>
                    ) : (
                      "Konfirmasi Pesanan"
                    )}
                  </button>

                  <p className="text-xs text-gray-500 text-center mt-4">
                    Dengan melanjutkan, Anda menyetujui syarat dan ketentuan
                    yang berlaku
                  </p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default CheckoutPage;
