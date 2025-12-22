import React, { useState, useEffect } from "react";
import { Plus, Edit, Trash2, Eye } from "lucide-react";
import {
  getCategories,
  deleteKategoriProduk,
} from "../../api/apiService";
import Sidebar from "./Sidebar";
import Navbar from "./Navbar";
import Footer from "./Footer";
import CategoryForm from "./CategoryForm";
import toast from "react-hot-toast";

const Kategori = ({ user, token, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [categories, setCategories] = useState([]);
  const [loading, setLoading] = useState(true);
  const [showForm, setShowForm] = useState(false);
  const [editingCategory, setEditingCategory] = useState(null);

  useEffect(() => {
    fetchCategories();
  }, []);

  const fetchCategories = async () => {
    try {
      const res = await getCategories(token);
      // Asumsi: respons berupa array langsung atau { data: [...] }
      const payload = Array.isArray(res) ? res : (res?.data || res || []);
      setCategories(Array.isArray(payload) ? payload : []);
    } catch (err) {
      console.error("Error fetching categories:", err);
      toast.error("Gagal memuat daftar kategori");
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm("Apakah Anda yakin ingin menghapus kategori ini?")) return;

    try {
      await deleteKategoriProduk(id, token);
      fetchCategories();
      toast.success("Kategori berhasil dihapus");
    } catch (err) {
      console.error("Delete error:", err);
      toast.error("Gagal menghapus kategori");
    }
  };

  const handleOpenCreate = () => {
    setEditingCategory(null);
    setShowForm(true);
  };

  const handleOpenEdit = (category) => {
    setEditingCategory(category);
    setShowForm(true);
  };

  const handleSaved = () => {
    fetchCategories();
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
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-800">Daftar Kategori</h3>
              <button
                onClick={handleOpenCreate}
                className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2"
              >
                <Plus size={20} />
                Tambah Kategori
              </button>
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
                        Nama Kategori
                      </th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">
                        Aksi
                      </th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {categories.length === 0 ? (
                      <tr>
                        <td
                          colSpan="3"
                          className="px-6 py-8 text-center text-gray-500"
                        >
                          Belum ada kategori. Silakan tambahkan kategori baru.
                        </td>
                      </tr>
                    ) : (
                      categories.map((category) => (
                        <tr key={category.kategori_id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900">
                            {category.id}
                          </td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">
                            {category.nama_kategori}
                          </td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              {/* Jika Anda ingin detail, gunakan Eye */}
                              <button
                                onClick={() => handleOpenEdit(category)}
                                className="text-green-600 hover:text-green-800 p-1"
                                title="Edit"
                              >
                                <Edit size={18} />
                              </button>
                              <button
                                onClick={() => handleDelete(category.kategori_id)}
                                className="text-red-600 hover:text-red-800 p-1"
                              >
                                <Trash2 size={18} />
                              </button>
                            </div>
                          </td>
                        </tr>
                      ))
                    )}
                  </tbody>
                </table>
              )}
            </div>
          </div>
        </main>
        <Footer />
      </div>

      {showForm && (
        <CategoryForm
          token={token}
          initialData={editingCategory}
          onClose={() => setShowForm(false)}
          onSaved={handleSaved}
        />
      )}
    </div>
  );
};

export default Kategori;