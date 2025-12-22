import React, { useState, useEffect } from "react";
import {
  Package,
  ShoppingCart,
  Users,
  Plus,
  Edit,
  Trash2,
  Eye,
  DollarSign,
  Calendar,
  MapPin,
  Phone,
  Mail,
} from "lucide-react";
import {
  getAllProduk,
  apiCall,
  deleteProduk,
  getAllPesanan,
  getCategories,
  getAllPelanggan,
} from "../../api/apiService";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";

const AdminDashboard = ({ user, token, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [stats, setStats] = useState({
    totalProducts: 0,
    totalOrders: 0,
    totalUsers: 0,
  });
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchStats();
  }, []);

  // AdminDashboard.jsx
  const fetchStats = async () => {
    try {
      const [productsRes, ordersRes, categoriesRes, usersRes] =
        await Promise.all([
          getAllProduk(token),
          getAllPesanan(token),
          getCategories(token),
          getAllPelanggan(token),
        ]);

      // ✅ Helper untuk ambil jumlah data dari berbagai format respons
      const extractLength = (res) => {
        // Jika respons punya .data (Laravel Resource + pagination)
        if (res?.data && Array.isArray(res.data)) {
          return res.data.length;
        }
        // Jika respons langsung array
        if (Array.isArray(res)) {
          return res.length;
        }
        // Jika respons punya .data tapi bukan array (misal: object)
        if (
          res?.data &&
          typeof res.data === "object" &&
          !Array.isArray(res.data)
        ) {
          return Object.keys(res.data).length;
        }
        return 0;
      };

      setStats({
        totalProducts: extractLength(productsRes),
        totalOrders: extractLength(ordersRes),
        totalKategori: extractLength(categoriesRes),
        totalUsers: extractLength(usersRes),
      });
    } catch (err) {
      console.error("Error fetching stats:", err);
      // Set default 0 jika error
      setStats({
        totalProducts: 0,
        totalOrders: 0,
        totalKategori: 0,
        totalUsers: 0,
      });
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar
        sidebarOpen={sidebarOpen}
        setSidebarOpen={setSidebarOpen}
        onLogout={onLogout}
      />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar user={user} onLogout={onLogout} />

        <main className="flex-1 overflow-y-auto p-6">
          {/* Stats Cards */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 mb-6">
            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Total Produk
                  </p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-2">
                    {stats.totalProducts}
                  </h3>
                </div>
                <div className="bg-green-100 p-3 rounded-lg">
                  <Package className="text-green-600" size={24} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Total Pesanan
                  </p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-2">
                    {stats.totalOrders}
                  </h3>
                </div>
                <div className="bg-blue-100 p-3 rounded-lg">
                  <ShoppingCart className="text-blue-600" size={24} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Total Kategori
                  </p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-2">
                    {stats.totalKategori}
                  </h3>
                </div>
                <div className="bg-yellow-100 p-3 rounded-lg">
                  <Package className="text-yellow-600" size={24} />
                </div>
              </div>
            </div>

            <div className="bg-white rounded-xl shadow-sm p-6 border border-gray-100">
              <div className="flex items-center justify-between">
                <div>
                  <p className="text-gray-500 text-sm font-medium">
                    Total Pelanggan
                  </p>
                  <h3 className="text-3xl font-bold text-gray-800 mt-2">
                    {stats.totalUsers}
                  </h3>
                </div>
                <div className="bg-purple-100 p-3 rounded-lg">
                  <Users className="text-purple-600" size={24} />
                </div>
              </div>
            </div>
          </div>
        </main>

        <Footer />
      </div>
    </div>
  );
};

export default AdminDashboard;
