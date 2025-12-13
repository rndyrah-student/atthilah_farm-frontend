import React, { useState, useEffect } from "react";
import { X } from "lucide-react";
import {
  createProduk,
  updateProduk,
  getCategories,
} from "../../api/apiService";

const ProductForm = ({ token, initial = null, onClose, onSaved }) => {
  const [form, setForm] = useState({
    nama_produk: "",
    deskripsi: "",
    kategori_id: "",
    berat: "",
    harga: "",
    stok: "",
  });
  const [imageFile, setImageFile] = useState(null);
  const [loading, setLoading] = useState(false);
  const [categories, setCategories] = useState([]);
  const editing = Boolean(initial);

  useEffect(() => {
    if (initial) {
      setForm({
        nama_produk: initial.nama_produk ?? initial.name ?? "",
        deskripsi: initial.deskripsi ?? initial.description ?? "",
        kategori_id: initial.kategori_id ?? initial.kategori?.id ?? "",
        harga: initial.harga ?? initial.price ?? "",
        stok: initial.stok ?? initial.stock ?? "",
        berat: initial.berat ?? initial.weight ?? "",
      });
    }

    // fetch kategori untuk dropdown
    const loadCategories = async () => {
      try {
        console.log("Memanggil API kategori dengan token:", token); // 🔹 cek token
        const res = await getCategories(token);
        console.log("Respons API:", res); // 🔹 lihat struktur respons

        const formData = res?.data ?? res ?? [];
        console.log("formData yang di-set ke state:", formData); // 🔹 cek data

        setCategories(Array.isArray(formData) ? formData : []);
      } catch (err) {
        console.error("Failed to load categories", err);
      }
    };
    loadCategories();
  }, [initial, token]);

  const handleChange = (k, v) => setForm((s) => ({ ...s, [k]: v }));

  const handleSubmit = async (e) => {
    e.preventDefault();

    // Validasi frontend ketat
    if (!form.nama_produk.trim()) {
      alert("Nama produk wajib diisi!");
      return;
    }
    const harga = parseFloat(form.harga);
    const stok = parseInt(form.stok);
    const berat = parseFloat(form.berat);

    if (isNaN(harga) || harga <= 0) {
      alert("Harga harus diisi dan lebih dari 0!");
      return;
    }
    if (isNaN(stok) || stok < 0) {
      alert("Stok harus diisi dan tidak negatif!");
      return;
    }
    if (isNaN(berat) || berat <= 0) {
      alert("Berat harus diisi dan lebih dari 0!");
      return;
    }

    const formData = new FormData();
    formData.append("nama_produk", form.nama_produk.trim());
    formData.append("deskripsi", form.deskripsi.trim() || "");
    formData.append("harga", harga);
    formData.append("stok", stok);
    formData.append("berat", berat);
    formData.append(
      "kategori_id",
      form.kategori_id ? parseInt(form.kategori_id) : ""
    );

    if (imageFile) {
      formData.append("foto_url", imageFile);
    }

    setLoading(true);
    try {
      const res = editing
        ? await updateProduk(initial.id, formData, token)
        : await createProduk(formData, token);

      onSaved?.();
      onClose();
    } catch (err) {
      console.error("Validation errors:", err?.response?.data?.errors);
      const errors = err?.response?.data?.errors;
      if (errors) {
        const messages = Object.values(errors).flat();
        alert("Gagal menyimpan:\n" + messages.join("\n"));
      }
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black bg-opacity-40 p-4">
      <div className="w-full max-w-2xl bg-white rounded-lg shadow-xl overflow-hidden">
        <div className="flex items-center justify-between p-4 border-b">
          <h3 className="text-lg font-semibold">
            {editing ? "Edit Produk" : "Tambah Produk"}
          </h3>
          <button onClick={onClose} className="p-2 rounded hover:bg-gray-100">
            <X />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block text-sm font-medium text-gray-700">
                Nama Produk
              </label>
              <input
                required
                value={form.nama_produk}
                onChange={(e) => handleChange("nama_produk", e.target.value)}
                className="mt-1 w-full px-3 py-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Kategori
              </label>
              <select
                value={form.kategori_id}
                onChange={(e) => handleChange("kategori_id", e.target.value)}
                className="mt-1 w-full px-3 py-2 border rounded bg-white"
              >
                <option value=""> -- Pilih Kategori -- </option>
                {categories.map((cat) => (
                  <option key={cat.kategori_id} value={cat.kategori_id}>
                    {cat.nama_kategori}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Berat (kg)
              </label>
              <input
                type="number"
                step="0.01"
                required
                value={form.berat}
                onChange={(e) => handleChange("berat", e.target.value)}
                className="mt-1 w-full px-3 py-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Harga
              </label>
              <input
                type="number"
                required
                value={form.harga}
                onChange={(e) => handleChange("harga", e.target.value)}
                className="mt-1 w-full px-3 py-2 border rounded"
              />
            </div>

            <div>
              <label className="block text-sm font-medium text-gray-700">
                Stok
              </label>
              <input
                type="number"
                required
                value={form.stok}
                onChange={(e) => handleChange("stok", e.target.value)}
                className="mt-1 w-full px-3 py-2 border rounded"
              />
            </div>
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Deskripsi
            </label>
            <textarea
              value={form.deskripsi}
              onChange={(e) => handleChange("deskripsi", e.target.value)}
              rows="3"
              className="mt-1 w-full px-3 py-2 border rounded"
            />
          </div>

          <div>
            <label className="block text-sm font-medium text-gray-700">
              Gambar (opsional)
            </label>
            <input
              type="file"
              accept="image/*"
              onChange={(e) => setImageFile(e.target.files?.[0] ?? null)}
              className="mt-1"
            />
            {initial?.gambar && !imageFile && (
              <div className="mt-2 text-xs text-gray-500">
                Current: {initial.gambar}
              </div>
            )}
          </div>

          <div className="flex justify-end gap-3">
            <button
              type="button"
              onClick={onClose}
              className="px-4 py-2 border rounded"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={loading}
              className="px-4 py-2 bg-green-600 text-white rounded"
            >
              {loading
                ? "Menyimpan..."
                : editing
                ? "Simpan Perubahan"
                : "Tambah Produk"}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default ProductForm;
