import React, { useState, useEffect } from 'react';
import { Plus, Edit, Trash2, Eye } from 'lucide-react';
import { getAllProduk, deleteProduk } from '../../api/apiService';
import Sidebar from './Sidebar';
import Navbar from './Navbar';
import Footer from './Footer';

const Produk = ({ user, token, onLogout }) => {
  const [sidebarOpen, setSidebarOpen] = useState(true);
  const [products, setProducts] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    fetchProducts();
  }, []);

  const fetchProducts = async () => {
    try {
      const productsRes = await getAllProduk(token);
      setProducts(productsRes || []);
    } catch (err) {
      console.error('Error fetching products:', err);
    } finally {
      setLoading(false);
    }
  };

  const handleDelete = async (id) => {
    if (!confirm('Apakah Anda yakin ingin menghapus produk ini?')) return;
    
    try {
      await deleteProduk(id, token);
      fetchProducts();
      alert('Produk berhasil dihapus');
    } catch (err) {
      alert('Gagal menghapus produk');
    }
  };

  return (
    <div className="flex h-screen bg-gray-50">
      <Sidebar sidebarOpen={sidebarOpen} setSidebarOpen={setSidebarOpen} onLogout={onLogout} />

      <div className="flex-1 flex flex-col overflow-hidden">
        <Navbar user={user} />

        <main className="flex-1 overflow-y-auto p-6">
          <div className="bg-white rounded-xl shadow-sm border border-gray-100">
            <div className="p-6 border-b border-gray-200 flex justify-between items-center">
              <h3 className="text-lg font-bold text-gray-800">Daftar Produk</h3>
              <button className="bg-green-600 text-white px-4 py-2 rounded-lg hover:bg-green-700 flex items-center gap-2">
                <Plus size={20} />
                Tambah Produk
              </button>
            </div>
            
            <div className="overflow-x-auto">
              {loading ? (
                <div className="p-8 text-center text-gray-500">Loading...</div>
              ) : (
                <table className="w-full">
                  <thead className="bg-gray-50 border-b border-gray-200">
                    <tr>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">ID</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Nama Produk</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Kategori</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Harga</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Stok</th>
                      <th className="px-6 py-4 text-left text-xs font-semibold text-gray-600 uppercase">Aksi</th>
                    </tr>
                  </thead>
                  <tbody className="divide-y divide-gray-200">
                    {products.length === 0 ? (
                      <tr>
                        <td colSpan="6" className="px-6 py-8 text-center text-gray-500">
                          Belum ada produk. Silakan tambahkan produk baru.
                        </td>
                      </tr>
                    ) : (
                      products.map((product) => (
                        <tr key={product.id} className="hover:bg-gray-50">
                          <td className="px-6 py-4 text-sm text-gray-900">{product.id}</td>
                          <td className="px-6 py-4 text-sm font-medium text-gray-900">{product.nama_produk}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{product.kategori?.nama_kategori || '-'}</td>
                          <td className="px-6 py-4 text-sm text-gray-900">Rp {product.harga?.toLocaleString() || 0}</td>
                          <td className="px-6 py-4 text-sm text-gray-600">{product.stok}</td>
                          <td className="px-6 py-4">
                            <div className="flex gap-2">
                              <button className="text-blue-600 hover:text-blue-800 p-1">
                                <Eye size={18} />
                              </button>
                              <button className="text-green-600 hover:text-green-800 p-1">
                                <Edit size={18} />
                              </button>
                              <button 
                                onClick={() => handleDelete(product.id)}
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
    </div>
  );
};

export default Produk;