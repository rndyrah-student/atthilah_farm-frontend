import React, { useEffect, useState } from "react";
import { getAllPesanan, updatePesanan } from "../../api/apiService";
import { ChevronDown, ChevronUp, Package, ShoppingCart, X, Calendar, MapPin, FileText, Repeat } from "lucide-react";
import { Link } from "react-router-dom";
import { useCart } from "../../context/CartContext";
import toast from "react-hot-toast";

const formatPrice = (v) => {
  const n = Number(v ?? 0);
  return `Rp ${Number.isFinite(n) ? n.toLocaleString("id-ID") : "0"}`;
};

const StatusBadge = ({ status }) => {
  const s = (status || "").toLowerCase();
  const statusConfig = {
    menunggu: { 
      bg: "bg-yellow-100", 
      text: "text-yellow-800", 
      border: "border-yellow-200",
      label: "Menunggu Konfirmasi" 
    },
    pending: { 
      bg: "bg-yellow-100", 
      text: "text-yellow-800", 
      border: "border-yellow-200",
      label: "Pending" 
    },
    dikonfirmasi: { 
      bg: "bg-blue-100", 
      text: "text-blue-800", 
      border: "border-blue-200",
      label: "Dikonfirmasi" 
    },
    selesai: { 
      bg: "bg-green-100", 
      text: "text-green-800", 
      border: "border-green-200",
      label: "Selesai" 
    },
    ditolak: { 
      bg: "bg-red-100", 
      text: "text-red-800", 
      border: "border-red-200",
      label: "Ditolak" 
    },
    dibatalkan: { 
      bg: "bg-gray-100", 
      text: "text-gray-800", 
      border: "border-gray-200",
      label: "Dibatalkan" 
    },
  };
  
  const config = statusConfig[s] || { 
    bg: "bg-gray-100", 
    text: "text-gray-800", 
    border: "border-gray-200",
    label: status 
  };
  
  return (
    <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${config.bg} ${config.text} ${config.border}`}>
      {config.label}
    </span>
  );
};

const Orders = ({ token }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});
  const [actionLoading, setActionLoading] = useState(false);
  const [filterStatus, setFilterStatus] = useState("all");

  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await getAllPesanan(token);
      const data = res?.data ?? res ?? [];
      setOrders(Array.isArray(data) ? data : []);
    } catch (err) {
      console.error("Fetch orders error", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const toggleExpand = (id) => {
    setExpanded((s) => ({ ...s, [id]: !s[id] }));
  };

  const handleCancel = async (order) => {
    if (!confirm("Batalkan pesanan ini?")) return;
    setActionLoading(true);
    try {
      await updatePesanan(
        order.pesanan_id ?? order.id,
        { status: "Dibatalkan" },
        token
      );
      toast.success("Pesanan dibatalkan");
      fetchOrders();
    } catch (err) {
      console.error(err);
      toast.error("Gagal membatalkan pesanan");
    } finally {
      setActionLoading(false);
    }
  };

  const { cart, setCart } = useCart();

  const handleReorder = async (order) => {
    if (!confirm("Tambahkan produk pesanan ini ke keranjang?")) return;

    try {
      const items = order.items || order.detail_pesanan || order.details || [];
      const newItems = items.map((it) => ({
        produk_id: it.produk_id || it.produk?.id || it.id,
        nama: it.produk?.nama_produk || it.nama_produk || it.name || "Produk",
        harga: it.harga_satuan || it.harga || it.price || 0,
        jumlah: it.jumlah || it.qty || 1,
        foto_url: it.produk?.foto_url || "/img/default.png",
      }));

      const updatedCart = [...cart];
      newItems.forEach((newItem) => {
        const existing = updatedCart.find(
          (i) => i.produk_id === newItem.produk_id
        );
        if (existing) {
          existing.jumlah += newItem.jumlah;
        } else {
          updatedCart.push(newItem);
        }
      });

      setCart(updatedCart);
      toast.success("Produk berhasil ditambahkan ke keranjang");
    } catch (err) {
      console.error(err);
      toast.error("Gagal menambahkan ke keranjang");
    }
  };

  // Filter orders
  const filteredOrders = filterStatus === "all" 
    ? orders 
    : orders.filter(order => (order.status || "").toLowerCase() === filterStatus);

  // Statistics
  const stats = {
    total: orders.length,
    menunggu: orders.filter(o => ["Menunggu Konfirmasi", "pending"].includes((o.status || "").toLowerCase())).length,
    dikonfirmasi: orders.filter(o => (o.status || "").toLowerCase() === "dikonfirmasi").length,
    selesai: orders.filter(o => (o.status || "").toLowerCase() === "selesai").length,
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-gray-50 to-green-50 pt-[70px]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header Section */}
        <div className="bg-white rounded-2xl shadow-lg p-6 mb-8">
          <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-4">
            <div className="flex items-center gap-4">
              <div className="w-14 h-14 bg-gradient-to-br from-green-500 to-green-600 rounded-xl flex items-center justify-center shadow-lg">
                <Package className="w-7 h-7 text-white" />
              </div>
              <div>
                <h1 className="text-3xl font-extrabold text-gray-900">
                  Pesanan Saya
                </h1>
                <p className="text-sm text-gray-600 mt-1">
                  Pantau status dan riwayat pesanan Anda
                </p>
              </div>
            </div>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-xl hover:from-green-700 hover:to-green-800 transition-all shadow-md hover:shadow-lg font-semibold"
            >
              <ShoppingCart className="w-4 h-4" />
              Belanja Lagi
            </Link>
          </div>
        </div>

        {/* Orders List */}
        {loading ? (
          <div className="space-y-4">
            {[...Array(3)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-white rounded-2xl p-6 h-40 shadow-md"
              />
            ))}
          </div>
        ) : filteredOrders.length === 0 ? (
          <div className="bg-white rounded-2xl p-12 text-center shadow-lg">
            <div className="w-24 h-24 bg-gray-100 rounded-full flex items-center justify-center mx-auto mb-4">
              <Package className="w-12 h-12 text-gray-400" />
            </div>
            <h3 className="text-xl font-bold text-gray-900 mb-2">
              {filterStatus === "all" ? "Belum ada pesanan" : `Tidak ada pesanan ${filterStatus}`}
            </h3>
            <p className="text-sm text-gray-500 mb-6">
              {filterStatus === "all" 
                ? "Mulai belanja sekarang untuk membuat pesanan pertama Anda."
                : "Tidak ada pesanan dengan status ini."}
            </p>
            <Link
              to="/catalog"
              className="inline-flex items-center gap-2 px-6 py-3 bg-green-600 text-white rounded-xl hover:bg-green-700 transition font-semibold shadow-md"
            >
              <ShoppingCart className="w-4 h-4" />
              Mulai Belanja
            </Link>
          </div>
        ) : (
          <div className="space-y-4">
            {filteredOrders.map((order) => {
              const id = order.pesanan_id ?? order.id;
              const date = new Date(
                order.created_at ??
                  order.tanggal ??
                  order.created_at_ts ??
                  Date.now()
              );
              const items =
                order.items || order.detail_pesanan || order.details || [];
              const total =
                order.total_harga ??
                order.total ??
                items.reduce(
                  (s, it) =>
                    s + ((it.subtotal ?? it.jumlah * (it.harga || 0)) || 0),
                  0
                );
              const status = (order.status || "").toLowerCase();
              
              return (
                <div key={id} className="bg-white rounded-2xl shadow-lg hover:shadow-xl transition-all duration-300 overflow-hidden border border-gray-100">
                  {/* Order Header */}
                  <div className="bg-gradient-to-r from-green-50 to-green-100 px-6 py-4 border-b border-green-200">
                    <div className="flex flex-col md:flex-row md:items-center justify-between gap-3">
                      <div className="flex items-center gap-4">
                        <div className="flex items-center gap-2">
                          <Calendar className="w-4 h-4 text-gray-500" />
                          <span className="text-sm text-gray-700 font-medium">
                            {date.toLocaleDateString("id-ID", { 
                              day: "numeric", 
                              month: "short", 
                              year: "numeric" 
                            })}
                          </span>
                        </div>
                        <div className="h-4 w-px bg-gray-300"></div>
                        <span className="text-sm text-gray-500">
                          No. <span className="font-bold text-gray-800">#{id}</span>
                        </span>
                      </div>
                      <StatusBadge status={order.status ?? order.state ?? "—"} />
                    </div>
                  </div>

                  {/* Order Body */}
                  <div className="p-6">
                    <div className="flex flex-col md:flex-row gap-6">
                      {/* Items Preview */}
                      <div className="flex-1">
                        <div className="flex items-start gap-4">
                          {items.length > 0 && (
                            <div className="flex -space-x-2">
                              {items.slice(0, 3).map((it, idx) => (
                                <div 
                                  key={idx}
                                  className="w-16 h-16 rounded-lg border-2 border-white shadow-md overflow-hidden bg-gray-100"
                                >
                                  <img 
                                    src={it.produk?.foto_url || "/img/default.png"}
                                    alt={it.produk?.nama_produk || it.nama_produk}
                                    className="w-full h-full object-cover"
                                  />
                                </div>
                              ))}
                              {items.length > 3 && (
                                <div className="w-16 h-16 rounded-lg border-2 border-white shadow-md bg-gray-200 flex items-center justify-center">
                                  <span className="text-xs font-bold text-gray-600">
                                    +{items.length - 3}
                                  </span>
                                </div>
                              )}
                            </div>
                          )}
                          <div className="flex-1 min-w-0">
                            <h3 className="font-semibold text-gray-900 mb-1">
                              {items.length} Item dalam pesanan
                            </h3>
                            <p className="text-sm text-gray-600 truncate">
                              {items.slice(0, 2).map(it => 
                                it.produk?.nama_produk || it.nama_produk || it.name
                              ).join(", ")}
                              {items.length > 2 && "..."}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Price & Actions */}
                      <div className="flex flex-col items-end gap-3">
                        <div className="text-right">
                          <div className="text-xs text-gray-500 mb-1">Total Pembayaran</div>
                          <div className="text-2xl font-bold text-green-600">
                            {formatPrice(total)}
                          </div>
                        </div>
                      </div>
                    </div>

                    {/* Action Buttons */}
                    <div className="flex flex-wrap items-center gap-3 mt-6 pt-4 border-t border-gray-100">
                      <button
                        onClick={() => toggleExpand(id)}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-gray-100 hover:bg-gray-200 text-gray-700 font-medium text-sm transition-colors"
                      >
                        {expanded[id] ? (
                          <>
                            <ChevronUp size={16} /> Sembunyikan Detail
                          </>
                        ) : (
                          <>
                            <ChevronDown size={16} /> Lihat Detail
                          </>
                        )}
                      </button>
                      
                      <button
                        onClick={() => handleReorder(order)}
                        disabled={actionLoading}
                        className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-green-100 hover:bg-green-200 text-green-700 font-medium text-sm transition-colors disabled:opacity-50"
                      >
                        <Repeat size={16} />
                        Pesan Lagi
                      </button>

                      {["menunggu", "pending"].includes(status) && (
                        <button
                          onClick={() => handleCancel(order)}
                          disabled={actionLoading}
                          className="inline-flex items-center gap-2 px-4 py-2 rounded-lg bg-red-100 hover:bg-red-200 text-red-700 font-medium text-sm transition-colors disabled:opacity-50"
                        >
                          <X size={16} />
                          Batalkan
                        </button>
                      )}
                    </div>

                    {/* Expanded Details */}
                    {expanded[id] && (
                      <div className="mt-6 pt-6 border-t border-gray-200">
                        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
                          {/* Products List */}
                          <div className="lg:col-span-2">
                            <h4 className="font-semibold text-gray-900 mb-4 flex items-center gap-2">
                              <Package className="w-4 h-4 text-green-600" />
                              Detail Produk
                            </h4>
                            <div className="space-y-3">
                              {items.length === 0 ? (
                                <p className="text-sm text-gray-500">
                                  Tidak ada detail pesanan
                                </p>
                              ) : (
                                items.map((it, idx) => (
                                  <div key={idx} className="flex items-center gap-4 p-3 bg-gray-50 rounded-lg hover:bg-gray-100 transition">
                                    <img 
                                      src={it.produk?.foto_url || "/img/default.png"}
                                      alt={it.produk?.nama_produk || it.nama_produk}
                                      className="w-14 h-14 object-cover rounded-lg border border-gray-200"
                                    />
                                    <div className="flex-1 min-w-0">
                                      <h5 className="text-sm font-semibold text-gray-900 truncate">
                                        {it.produk?.nama_produk ||
                                          it.nama_produk ||
                                          it.name}
                                      </h5>
                                      <p className="text-xs text-gray-500 mt-1">
                                        Qty: {it.jumlah ?? it.qty} × {formatPrice(it.harga_satuan ?? it.harga ?? it.price ?? 0)}
                                      </p>
                                    </div>
                                    <div className="text-sm font-bold text-gray-900">
                                      {formatPrice(
                                        it.subtotal ??
                                          (it.jumlah ?? 1) *
                                            (it.harga_satuan ??
                                              it.harga ??
                                              it.price ??
                                              0)
                                      )}
                                    </div>
                                  </div>
                                ))
                              )}
                            </div>
                          </div>

                          {/* Shipping Info */}
                          <div className="bg-gradient-to-br from-green-50 to-green-100 p-4 rounded-xl border border-green-200">
                            <h4 className="font-semibold text-gray-900 mb-3 flex items-center gap-2">
                              <MapPin className="w-4 h-4 text-green-600" />
                              Info Pengiriman
                            </h4>
                            <div className="space-y-3">
                              <div>
                                <div className="text-xs text-gray-600 mb-1">Alamat</div>
                                <div className="text-sm text-gray-900 font-medium">
                                  {order.alamat_pengiriman ?? order.alamat ?? "—"}
                                </div>
                              </div>
                              {order.catatan && (
                                <div>
                                  <div className="text-xs text-gray-600 mb-1 flex items-center gap-1">
                                    <FileText className="w-3 h-3" />
                                    Catatan
                                  </div>
                                  <div className="text-sm text-gray-900 italic">
                                    "{order.catatan}"
                                  </div>
                                </div>
                              )}
                            </div>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                </div>
              );
            })}
          </div>
        )}
      </main>
    </div>
  );
};

export default Orders;