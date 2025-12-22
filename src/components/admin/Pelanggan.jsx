// src/components/admin/Pelanggan.jsx
import { useEffect, useState } from "react";
import toast from "react-hot-toast";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import { getAllPelanggan } from "../../api/apiService";

const Pelanggan = ({ user, token, onLogout }) => {
  const [pelanggan, setPelanggan] = useState([]);
  const [loading, setLoading] = useState(true);
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [search, setSearch] = useState("");

  const fetchPelanggan = async () => {
    try {
      setLoading(true);
      const data = await getAllPelanggan(token);
      const list = data?.data ?? data ?? [];
      setPelanggan(Array.isArray(list) ? list : []);
    } catch (err) {
      console.error("Error fetching pelanggan:", err);
      toast.error("Gagal memuat data pelanggan");
      setPelanggan([]);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    if (token) {
      fetchPelanggan();
    }
  }, [token]);

  // ✅ Filter pelanggan berdasarkan input pencarian
  const filteredPelanggan = pelanggan.filter((p) =>
    (p.nama_lengkap || "").toLowerCase().includes(search.toLowerCase()) ||
    (p.email || "").toLowerCase().includes(search.toLowerCase()) ||
    (p.no_telepon || "").includes(search)
  );

  const formatDate = (dateString) => {
    return dateString
      ? new Date(dateString).toLocaleDateString("id-ID")
      : "-";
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
              <h3 className="text-lg font-bold text-gray-800">Daftar Pelanggan</h3>
              
              {/* ✅ Input Pencarian */}
              <div className="mt-4">
                <input
                  type="text"
                  placeholder="Cari pelanggan (nama, email, telepon)..."
                  className="w-full md:w-80 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>

            <div className="overflow-x-auto">
              {loading ? (
                <div className="p-8 text-center text-gray-500">Loading...</div>
              ) : filteredPelanggan.length === 0 ? (
                <div className="p-8 text-center text-gray-500">
                  Tidak ada pelanggan ditemukan.
                </div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        No
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        Nama
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        Email
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        Telepon
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        Tanggal Daftar
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {filteredPelanggan.map((p, index) => (
                      <tr key={p.id} className="hover:bg-gray-50">
                        <td className="px-6 py-4 text-sm text-gray-900">
                          {index + 1}
                        </td>
                        <td className="px-6 py-4 text-sm font-medium text-gray-900">
                          {p.nama_lengkap || "-"}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {p.email || "-"}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {p.no_telepon || "-"}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-700">
                          {formatDate(p.created_at)}
                        </td>
                      </tr>
                    ))}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </main>
        <Footer />
      </div>
    </div>
  );
};

export default Pelanggan;