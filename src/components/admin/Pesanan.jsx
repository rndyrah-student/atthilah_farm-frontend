import React, { useState, useEffect } from "react";
import { Eye } from "lucide-react";
import { getAllPesanan, apiCall } from "../../api/apiService";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import DetailPesananModal from "./DetailPesananModal";
import toast from "react-hot-toast";

const Pesanan = ({ user, token, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [orders, setOrders] = useState([]);
  const [loading, setLoading] = useState(true);
  const [selectedOrder, setSelectedOrder] = useState(null); // ✅ state untuk pesanan yang dipilih
  const [showDetailModal, setShowDetailModal] = useState(false); // ✅ state untuk modal

  useEffect(() => {
    fetchOrders();
  }, []);

  const fetchOrders = async () => {
    setLoading(true);
    try {
      const ordersRes = await getAllPesanan(token);
      console.log("getAllPesanan response:", ordersRes);
      const payload = ordersRes?.data ?? ordersRes?.pesanan ?? ordersRes ?? [];
      const list = Array.isArray(payload) ? payload : payload.data ?? [];
      setOrders(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Error fetching orders:", err);
      setOrders([]);
    } finally {
      setLoading(false);
    }
  };

  const handleUpdateOrderStatus = async (orderId, newStatus) => {
    try {
      await apiCall(`/pesanan/${orderId}`, "PUT", { status: newStatus }, token);
      fetchOrders();
      toast.success("Status pesanan berhasil diupdate");
    } catch (err) {
      toast.error("Gagal mengupdate status pesanan");
    }
  };

  const handleViewDetail = (order) => {
    setSelectedOrder(order);
    setShowDetailModal(true);
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onLogout={onLogout}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar user={user} />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-lg font-bold text-gray-800">
                Daftar Pesanan
              </h3>
            </div>

            <div className="overflow-x-auto">
              {loading ? (
                <div className="p-8 text-center text-gray-500">Loading...</div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        ID
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        Pelanggan
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        Total
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        Status
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {orders.length === 0 ? (
                      <tr>
                        <td
                          colSpan="5"
                          className="px-6 py-8 text-center text-gray-500"
                        >
                          Belum ada pesanan.
                        </td>
                      </tr>
                    ) : (
                      orders.map((order) => {
                        const orderId =
                          order.pesanan_id ?? order.id ?? order.pesananId;
                        const total = order.total_harga ?? order.total ?? 0;
                        return (
                          <tr key={orderId} className="hover:bg-gray-50">
                            <td className="px-6 py-4 text-sm text-gray-900">
                              {orderId}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                              {order.nama_pelanggan ?? order.customer_name}
                            </td>
                            <td className="px-6 py-4 text-sm text-gray-900">
                              Rp {Number(total)?.toLocaleString?.() ?? total}
                            </td>
                            <td className="px-6 py-4">
                              <select
                                value={order.status}
                                onChange={(e) =>
                                  handleUpdateOrderStatus(
                                    orderId,
                                    e.target.value
                                  )
                                }
                                className={`px-3 py-1 rounded-full text-xs font-semibold ${
                                  order.status === "Menunggu Konfirmasi"
                                    ? "bg-yellow-100 text-yellow-700"
                                    : order.status === "Dikonfirmasi"
                                    ? "bg-blue-100 text-blue-700"
                                    : order.status === "Selesai"
                                    ? "bg-green-100 text-green-700"
                                    : "bg-red-100 text-red-700"
                                }`}
                              >
                                <option value="Menunggu Konfirmasi">
                                  Menunggu Konfirmasi
                                </option>
                                <option value="Dikonfirmasi">
                                  Dikonfirmasi
                                </option>
                                <option value="Ditolak">Ditolak</option>
                                <option value="Selesai">Selesai</option>
                              </select>
                            </td>
                            <td className="px-6 py-4">
                              <button
                                onClick={() => handleViewDetail(order)}
                                className="text-blue-600 hover:text-blue-800 p-1"
                              >
                                <Eye size={18} />
                              </button>
                            </td>
                          </tr>
                        );
                      })
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </main>
        <DetailPesananModal
          order={selectedOrder}
          isOpen={showDetailModal}
          onClose={() => setShowDetailModal(false)}
        />
        <Footer />
      </div>
    </div>
  );
};

export default Pesanan;
