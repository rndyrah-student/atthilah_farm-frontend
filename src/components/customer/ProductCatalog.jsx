import React, { useState, useEffect, useMemo } from "react";
import { useSearchParams } from "react-router-dom";
import { Search, Filter, X, ChevronDown } from "lucide-react";
import {
  getAllProduk,
  getCategories,
  addToCart,
  createPesanan,
  createDetailPesanan,
} from "../../api/apiService";
import OrderModal from "./OrderModal";
import ProductCard from "./ProductCard";

const ProductCatalog = ({ user, token, onLogout }) => {
  const [products, setProducts] = useState([]);
  const [filteredProducts, setFilteredProducts] = useState([]);
  const [categories, setCategories] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("all");
  const [searchQuery, setSearchQuery] = useState("");
  const [sortBy, setSortBy] = useState("popular");
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null); // Untuk modal
  

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    applyFilters();
  }, [products, selectedCategory, searchQuery, sortBy]);

  const fetchProducts = async () => {
    try {
      const response = await getAllProduk(token);
      const productsData = response?.data || response || [];
      setProducts(Array.isArray(productsData) ? productsData : []);
    } catch (err) {
      console.error("Error fetching products:", err);
      setProducts([]);
    } finally {
      setLoading(false);
    }
  };

  const fetchCategories = async () => {
    try {
      const response = await getCategories(token);
      const categoriesData = response?.data || response || [];
      setCategories(Array.isArray(categoriesData) ? categoriesData : []);
    } catch (err) {
      console.error("Error fetching categories:", err);
      setCategories([]);
    }
  };

  const applyFilters = () => {
    let list = [...products];

    // category
    if (selectedCategory !== "all") {
      list = list.filter((p) => {
        // Ambil ID kategori dari berbagai kemungkinan struktur
        const catId =
          p.kategori_id || // langsung di root
          p.kategori?.kategori_id || // relasi dimuat
          null;

        return catId != null && String(catId) === String(selectedCategory);
      });
    }

    // search
    if (searchQuery?.trim()) {
      const q = searchQuery.toLowerCase();
      list = list.filter(
        (p) =>
          (p.nama_produk || p.name || "").toLowerCase().includes(q) ||
          (p.deskripsi || p.description || "").toLowerCase().includes(q)
      );
    }

    // sort
    if (sortBy === "price_asc") {
      list.sort(
        (a, b) =>
          Number(a.harga || a.price || 0) - Number(b.harga || b.price || 0)
      );
    } else if (sortBy === "price_desc") {
      list.sort(
        (a, b) =>
          Number(b.harga || b.price || 0) - Number(a.harga || a.price || 0)
      );
    } else if (sortBy === "newest") {
      list.sort(
        (a, b) =>
          new Date(b.created_at || b.tanggal || 0) -
          new Date(a.created_at || a.tanggal || 0)
      );
    } // popular handled by default order from backend

    setFilteredProducts(list);
  };

  const handleAddToCart = async (product) => {
    try {
      await addToCart(
        {
          produk_id: product.id || product.produk_id,
          jumlah: 1,
        },
        token
      );

      setCart((c) => [...c, product]);
      // small non-blocking toast
      alert("Produk ditambahkan ke keranjang");
    } catch (err) {
      console.error("Add to cart error:", err);
      alert("Gagal menambahkan ke keranjang");
    }
  };

  // Handler untuk membuka modal pesanan
  const handleOrderNow = (product) => {
    setSelectedProduct(product);
  };

  // Handler untuk submit pesanan
  const handleSubmitOrder = async (orderData) => {
    setOrderLoading(true);
    try {
      const pesananResponse = await createPesanan(
        {
          nama_pelanggan: user?.nama_lengkap || "Pelanggan",
          email_pelanggan: user?.email || "",
          no_telepon_pelanggan: user?.no_telepon || "",
          alamat_pengiriman: user?.alamat || "",
          total_harga: orderData.totalPrice,
          catatan: orderData.catatan,
        },
        token
      );

      const pesananId = pesananResponse?.pesanan_id || pesananResponse?.id;

      await createDetailPesanan(
        pesananId,
        {
          produk_id: orderData.product.id || orderData.product.produk_id,
          jumlah: orderData.jumlah,
          harga_satuan: orderData.product.harga || orderData.product.price,
          subtotal: orderData.totalPrice,
        },
        token
      );

      alert("Pesanan berhasil dibuat! Nomor pesanan: " + pesananId);
      setSelectedProduct(null);
      fetchProducts(); // refresh stok
    } catch (err) {
      console.error("Order error:", err);
      alert("Gagal membuat pesanan: " + (err?.message || err));
    } finally {
      setOrderLoading(false);
    }
  };

  const categoryPills = useMemo(() => {
    return [{ id: "all", nama_kategori: "Semua" }, ...categories];
  }, [categories]);
console.log("Parent user:", user); // ← Tambahkan ini

  return (
    <div className="min-h-screen bg-gray-50 pt-[70px]">
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
        {/* Header */}
        <div className="mb-6 flex flex-col md:flex-row md:items-center md:justify-between gap-4">
          <div>
            <h1 className="text-2xl sm:text-3xl font-extrabold text-gray-900">
              Produk Unggulan
            </h1>
            <p className="mt-1 text-sm text-gray-600">
              Pilih produk kualitas terbaik dari peternakan kami.
            </p>
          </div>

          <div className="flex items-center gap-3">
            <div className="relative">
              <input
                type="search"
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                placeholder="Cari produk, kategori atau deskripsi..."
                className="w-72 sm:w-96 pl-10 pr-4 py-2 rounded-lg border border-gray-200 bg-white text-sm shadow-sm focus:outline-none focus:ring-2 focus:ring-green-500"
              />
              <Search
                className="absolute left-3 top-2.5 text-gray-400"
                size={18}
              />
            </div>

            <div className="flex items-center gap-2">
              <select
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
                className="px-3 py-2 rounded-lg border border-gray-200 bg-white text-sm shadow-sm focus:outline-none"
              >
                <option value="popular">Paling relevan</option>
                <option value="newest">Terbaru</option>
                <option value="price_asc">Harga: Rendah &rarr; Tinggi</option>
                <option value="price_desc">Harga: Tinggi &rarr; Rendah</option>
              </select>
            </div>
          </div>
        </div>

        {/* Categories (pills) */}
        <div className="mb-6">
          <div className="flex gap-2 flex-wrap">
            {categoryPills.map((cat) => {
              const id = cat.id || cat.kategori_id || cat.name;
              const active = String(selectedCategory) === String(id);
              return (
                <button
                  key={id}
                  onClick={() => setSelectedCategory(id)}
                  className={`px-3 py-1.5 text-sm rounded-full transition-shadow border ${
                    active
                      ? "bg-green-600 text-white shadow-md border-green-600"
                      : "bg-white text-gray-700 border-gray-200 hover:shadow-sm"
                  }`}
                >
                  {cat.nama_kategori || cat.name}
                </button>
              );
            })}
            <button
              onClick={() => {
                setSelectedCategory("all");
                setSearchQuery("");
                setSortBy("popular");
              }}
              className="ml-2 px-3 py-1.5 text-sm rounded-full bg-gray-100 text-gray-600 hover:bg-gray-200"
            >
              Reset
            </button>
          </div>
        </div>

        {/* Products Grid */}
        <section>
          {loading ? (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {[...Array(8)].map((_, i) => (
                <div
                  key={i}
                  className="animate-pulse bg-white rounded-lg p-4 h-64"
                />
              ))}
            </div>
          ) : filteredProducts.length === 0 ? (
            <div className="rounded-lg p-12 bg-white text-center">
              <h3 className="text-lg font-semibold text-gray-900">
                Tidak ditemukan
              </h3>
              <p className="text-sm text-gray-500 mt-2">
                Coba ubah kata kunci atau kategori.
              </p>
            </div>
          ) : (
            <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
              {filteredProducts.map((product) => (
                <ProductCard
                  key={product.id || product.produk_id}
                  product={product}
                  onAddToCart={handleAddToCart}
                  onOrderNow={handleOrderNow}
                />
              ))}
            </div>
          )}
        </section>
      </main>

      {selectedProduct && (
        <OrderModal
          product={selectedProduct}
          user={user}
          onClose={() => setSelectedProduct(null)}
          onSubmit={handleSubmitOrder}
          isLoading={orderLoading}
        />
      )}
      {/* Footer */}
      <footer className="bg-white border-t mt-12 w-full">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8">
          <div className="flex flex-col md:flex-row md:justify-between gap-8">
            <div className="md:flex-1">
              <h4 className="text-lg font-bold text-gray-900">Atthilah Farm</h4>
              <p className="mt-2 text-sm text-gray-600">
                Platform terpercaya untuk produk peternakan berkualitas.
                Pengiriman cepat dan layanan pelanggan ramah.
              </p>
            </div>

            <div className="flex gap-12">
              <div>
                <h5 className="text-sm font-semibold text-gray-800">Produk</h5>
                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  <li>
                    <a href="/catalog" className="hover:text-gray-900">
                      Semua Produk
                    </a>
                  </li>
                  <li>
                    <a
                      href="/catalog?category=best"
                      className="hover:text-gray-900"
                    >
                      Produk Unggulan
                    </a>
                  </li>
                </ul>
              </div>

              <div>
                <h5 className="text-sm font-semibold text-gray-800">Bantuan</h5>
                <ul className="mt-3 space-y-2 text-sm text-gray-600">
                  <li>
                    <a href="/faq" className="hover:text-gray-900">
                      FAQ
                    </a>
                  </li>
                  <li>
                    <a href="/contact" className="hover:text-gray-900">
                      Kontak
                    </a>
                  </li>
                </ul>
              </div>
            </div>

            <div className="md:flex-1 text-sm text-gray-600">
              <h5 className="text-sm font-semibold text-gray-800">Kontak</h5>
              <p className="mt-3">
                Email:{" "}
                <a
                  href="mailto:info@atthilahfarm.com"
                  className="hover:underline text-gray-700"
                >
                  info@atthilahfarm.com
                </a>
              </p>
              <p className="mt-1">
                Tel:{" "}
                <a
                  href="tel:081234567890"
                  className="hover:underline text-gray-700"
                >
                  0812-3456-7890
                </a>
              </p>
              <p className="mt-2 text-xs text-gray-500">
                Alamat: Jl. Peternakan No.123
              </p>
            </div>
          </div>

          <div className="mt-6 border-t pt-4 text-center text-xs text-gray-500">
            &copy; {new Date().getFullYear()} Atthilah Farm. All rights
            reserved.
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProductCatalog;
