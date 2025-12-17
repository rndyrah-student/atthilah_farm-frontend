import React, { useEffect, useState } from "react";
import { getAllPesanan, updatePesanan, addToCart } from "../../api/apiService";
import { ChevronDown, ChevronUp } from "lucide-react";
import { Link } from "react-router-dom";

const formatPrice = (v) => {
  const n = Number(v ?? 0);
  return `Rp ${Number.isFinite(n) ? n.toLocaleString() : "0"}`;
};

const StatusBadge = ({ status }) => {
  const s = (status || "").toLowerCase();
  const map = {
    menunggu: "bg-yellow-100 text-yellow-800",
    pending: "bg-yellow-100 text-yellow-800",
    dikonfirmasi: "bg-blue-100 text-blue-800",
    selesai: "bg-green-100 text-green-800",
    ditolak: "bg-red-100 text-red-800",
    dibatalkan: "bg-red-100 text-red-800",
  };
  const cls = map[s] || "bg-gray-100 text-gray-800";
  return (
    <span className={`px-2 py-0.5 rounded-full text-xs font-semibold ${cls}`}>
      {status}
    </span>
  );
};

const Orders = ({ user, token, onLogout, product }) => {
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [expanded, setExpanded] = useState({});
  const [actionLoading, setActionLoading] = useState(false);


  useEffect(() => {
    fetchOrders();
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const res = await getAllPesanan(token);
      // handle different response shapes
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
      // update status — jika backend memakai nilai berbeda sesuaikan (atau hapus status agar backend default)
      await updatePesanan(
        order.pesanan_id ?? order.id,
        { status: "Dibatalkan" },
        token
      );
      alert("Pesanan dibatalkan");
      fetchOrders();
    } catch (err) {
      console.error(err);
      alert("Gagal membatalkan pesanan");
    } finally {
      setActionLoading(false);
    }
  };

  const handleReorder = async (order) => {
    if (!confirm("Tambahkan produk pesanan ini ke keranjang?")) return;
    setActionLoading(true);
    try {
      // jika detail pesanan tersedia di order.items atau order.detail_pesanan
      const items = order.items || order.detail_pesanan || order.details || [];
      for (const it of items) {
        // adapt field names
        await addToCart(
          {
            produk_id: it.produk_id || it.produk?.id || it.id,
            jumlah: it.jumlah || it.qty || 1,
          },
          token
        );
      }
      alert("Produk ditambahkan ke keranjang");
    } catch (err) {
      console.error(err);
      alert("Gagal menambahkan ulang ke keranjang");
    } finally {
      setActionLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50 pt-[50px]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        <div className="flex items-center justify-between mb-6">
          <div>
            <h1 className="text-2xl font-extrabold text-gray-900">
              Pesanan Saya
            </h1>
            <p className="text-sm text-gray-600 mt-1">
              Riwayat pesanan dan detail — pantau status pesanan Anda di sini.
            </p>
          </div>
          <div>
            <Link
              to="/catalog"
              className="inline-block px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700"
            >
              Belanja Lagi
            </Link>
          </div>
        </div>

        {loading ? (
          <div className="space-y-4">
            {[...Array(4)].map((_, i) => (
              <div
                key={i}
                className="animate-pulse bg-white rounded-lg p-4 h-28"
              />
            ))}
          </div>
        ) : orders.length === 0 ? (
          <div className="bg-white rounded-lg p-8 text-center">
            <h3 className="text-lg font-semibold">Belum ada pesanan</h3>
            <p className="text-sm text-gray-500 mt-2">
              Mulai belanja sekarang untuk membuat pesanan pertama Anda.
            </p>
            <div className="mt-4">
              <Link
                to="/catalog"
                className="px-4 py-2 bg-green-600 text-white rounded"
              >
                Lihat Produk
              </Link>
            </div>
          </div>
        ) : (
          <div className="space-y-4">
            {orders.map((order) => {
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
              return (
                <div key={id} className="bg-white rounded-lg shadow-sm p-4">
                  <div className="flex items-start justify-between gap-4">
                    <div>
                      <div className="text-sm text-gray-500">
                        No. Pesanan{" "}
                        <span className="font-medium text-gray-800">#{id}</span>
                      </div>
                      <div className="text-sm text-gray-500">
                        {date.toLocaleString()}
                      </div>
                      <div className="mt-2">
                        <StatusBadge
                          status={order.status ?? order.state ?? "—"}
                        />
                      </div>
                    </div>

                    <div className="text-right">
                      <div className="text-lg font-bold text-gray-900">
                        {formatPrice(total)}
                      </div>
                      <div className="text-sm text-gray-500">
                        Item: {items.length}
                      </div>
                    </div>
                  </div>

                  <div className="mt-4 flex items-center justify-between">
                    <div className="flex items-center gap-2">
                      <button
                        onClick={() => toggleExpand(id)}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded bg-gray-50 border text-sm"
                      >
                        {expanded[id] ? (
                          <>
                            <ChevronUp size={16} /> Ringkasan
                          </>
                        ) : (
                          <>
                            <ChevronDown size={16} /> Lihat detail
                          </>
                        )}
                      </button>
                      <button
                        onClick={() => handleReorder(order)}
                        disabled={actionLoading}
                        className="inline-flex items-center gap-2 px-3 py-2 rounded bg-white border text-sm hover:bg-gray-50"
                      >
                        Tambah ke Keranjang
                      </button>
                    </div>

                    <div className="flex items-center gap-2">
                      {/* Cancel allowed only for pending/menunggu states */}
                      {["menunggu", "pending"].includes(
                        (order.status || "").toLowerCase()
                      ) && (
                        <button
                          onClick={() => handleCancel(order)}
                          disabled={actionLoading}
                          className="px-3 py-2 bg-red-600 text-white rounded text-sm hover:bg-red-700"
                        >
                          Batalkan
                        </button>
                      )}
                      <Link
                        to={`/orders/${id}`}
                        className="px-3 py-2 bg-gray-100 rounded text-sm hover:bg-gray-200"
                      >
                        Lihat
                      </Link>
                    </div>
                  </div>

                  {expanded[id] && (
                    <div className="mt-4 border-t pt-4 grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div className="md:col-span-2">
                        <ul className="space-y-3">
                          {items.length === 0 ? (
                            <li className="text-sm text-gray-500">
                              Tidak ada detail pesanan
                            </li>
                          ) : (
                            items.map((it, idx) => (
                              <li key={idx} className="flex items-center gap-4">

                                <div className="flex-1">
                                  <div className="text-sm font-medium">
                                    {it.produk?.nama_produk ||
                                      it.nama_produk ||
                                      it.name}
                                  </div>
                                  <div className="text-xs text-gray-500">
                                    Jumlah: {it.jumlah ?? it.qty}
                                  </div>
                                </div>
                                <div className="text-sm font-medium">
                                  {formatPrice(
                                    it.subtotal ??
                                      (it.jumlah ?? 1) *
                                        (it.harga_satuan ??
                                          it.harga ??
                                          it.price ??
                                          0)
                                  )}
                                </div>
                              </li>
                            ))
                          )}
                        </ul>
                      </div>

                      <div className="bg-gray-50 p-3 rounded">
                        <div className="text-sm text-gray-600">
                          Alamat Pengiriman
                        </div>
                        <div className="text-sm text-gray-800 mt-1">
                          {order.alamat_pengiriman ?? order.alamat ?? "—"}
                        </div>
                        <div className="mt-4 text-sm text-gray-600">
                          Catatan
                        </div>
                        <div className="text-sm text-gray-800 mt-1">
                          {order.catatan ?? "-"}
                        </div>
                      </div>
                    </div>
                  )}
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
