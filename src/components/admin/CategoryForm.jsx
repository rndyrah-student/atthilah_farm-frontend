import React, { useState, useEffect } from "react";
import { createKategoriProduk, updateKategoriProduk } from "../../api/apiService";
import toast from "react-hot-toast";

const CategoryForm = ({ token, initialData, onClose, onSaved }) => {
  const [namaKategori, setNamaKategori] = useState("");
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState("");

  // Isi form saat mode edit
  useEffect(() => {
    if (initialData) {
      setNamaKategori(initialData.nama_kategori || "");
    } else {
      setNamaKategori("");
    }
  }, [initialData]);

  const handleSubmit = async (e) => {
    e.preventDefault();
    if (!namaKategori.trim()) {
      setError("Nama kategori wajib diisi");
      return;
    }

    setLoading(true);
    setError("");

    try {
      if (initialData) {
        // Update
        await updateKategoriProduk(initialData.kategori_id, { nama_kategori: namaKategori }, token);
        toast.success("Kategori berhasil diperbarui");
      } else {
        // Create
        await createKategoriProduk({ nama_kategori: namaKategori }, token);
        toast.success("Kategori berhasil ditambahkan");
      }
      onSaved();
      onClose();
    } catch (err) {
      console.error("Submit error:", err);
      const msg = err?.response?.data?.message || "Gagal menyimpan kategori. Silakan coba lagi.";
      setError(msg);
      alert(msg);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-xl w-full max-w-md p-6">
        <h2 className="text-lg font-bold text-gray-800 mb-4">
          {initialData ? "Edit Kategori" : "Tambah Kategori"}
        </h2>

        {error && <div className="mb-4 text-red-600 text-sm">{error}</div>}

        <form onSubmit={handleSubmit}>
          <div className="mb-4">
            <label className="block text-sm font-medium text-gray-700 mb-1">
              Nama Kategori
            </label>
            <input
              type="text"
              value={namaKategori}
              onChange={(e) => setNamaKategori(e.target.value)}
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-green-500"
              placeholder="Contoh: Susu Kambing"
              disabled={loading}
            />
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 text-gray-700 bg-gray-200 rounded-lg hover:bg-gray-300"
              disabled={loading}
            >
              Batal
            </button>
            <button
              type="submit"
              className="px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 disabled:opacity-50"
              disabled={loading}
            >
              {loading ? "Menyimpan..." : initialData ? "Perbarui" : "Simpan"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default CategoryForm;