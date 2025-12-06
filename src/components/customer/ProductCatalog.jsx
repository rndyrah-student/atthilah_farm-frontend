import React, { useState, useEffect } from "react";
import { Search, Filter } from "lucide-react";
import CustomerNavbar from "./CustomerNavbar";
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
  const [cart, setCart] = useState([]);
  const [loading, setLoading] = useState(true);
  const [orderLoading, setOrderLoading] = useState(false);
  const [selectedProduct, setSelectedProduct] = useState(null); // Untuk modal

  useEffect(() => {
    fetchProducts();
    fetchCategories();
  }, []);

  useEffect(() => {
    filterProducts();
  }, [products, selectedCategory, searchQuery]);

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

  const filterProducts = () => {
    let filtered = products;

    if (selectedCategory !== "all") {
      filtered = filtered.filter(
        (p) =>
          p.kategori_id === selectedCategory || p.category === selectedCategory
      );
    }

    if (searchQuery) {
      filtered = filtered.filter((p) =>
        (p.nama_produk || p.name || "")
          .toLowerCase()
          .includes(searchQuery.toLowerCase())
      );
    }

    setFilteredProducts(filtered);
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

      setCart([...cart, product]);
      alert("Produk berhasil ditambahkan ke keranjang");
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
      // Buat pesanan
      const pesananResponse = await createPesanan(
        {
          nama_pelanggan: user?.nama_lengkap || "Pelanggan",
          email_pelanggan: user?.email || "",
          no_telepon_pelanggan: user?.no_telepon || "",
          alamat_pengiriman: user?.alamat || "",
          total_harga: orderData.totalPrice,
          status: "Menunggu Konfirmasi",
          catatan: orderData.catatan,
        },
        token
      );

      const pesananId = pesananResponse?.pesanan_id || pesananResponse?.id;

      // Tambah detail pesanan
      await createDetailPesanan(
        {
          pesanan_id: pesananId,
          produk_id: orderData.product.id || orderData.product.produk_id,
          jumlah: orderData.jumlah,
          harga_satuan: orderData.product.harga || orderData.product.price,
          subtotal: orderData.totalPrice,
        },
        token
      );

      alert("Pesanan berhasil dibuat! Nomor pesanan: " + pesananId);
      setSelectedProduct(null);
      fetchProducts(); // Refresh untuk update stok
    } catch (err) {
      console.error("Order error:", err);
      alert("Gagal membuat pesanan: " + err.message);
    } finally {
      setOrderLoading(false);
    }
  };

  return (
    <div className="min-h-screen bg-gray-50">
      {/* Navbar */}
      <CustomerNavbar user={user} onLogout={onLogout} />

      {/* Filter Section */}
      <div className="bg-white border-b border-gray-200 sticky top-0 z-10">
        <div className="container mx-auto px-6 py-4 flex gap-4 items-center">
          {/* Category Filter */}
          <div className="flex items-center gap-2">
            <Filter size={20} className="text-gray-600" />
            <select
              value={selectedCategory}
              onChange={(e) => setSelectedCategory(e.target.value)}
              className="px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            >
              <option value="all">Semua Kategori</option>
              {categories.map((category) => (
                <option
                  key={category.id || category.kategori_id}
                  value={category.id || category.kategori_id}
                >
                  {category.nama_kategori || category.name}
                </option>
              ))}
            </select>
          </div>
          {/* Search */}
          <div className="flex-1 flex items-center gap-2">
            <Search size={20} className="text-gray-600" />
            <input
              type="text"
              placeholder="Cari produk..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="flex-1 px-4 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>
        </div>
      </div>

      {/* Products Grid */}
      <div className="container mx-auto px-6 py-8">
        {loading ? (
          <div className="text-center py-20">
            <div className="inline-block animate-spin rounded-full h-12 w-12 border-b-2 border-green-600"></div>
            <p className="mt-4 text-gray-600">Memuat produk...</p>
          </div>
        ) : filteredProducts.length === 0 ? (
          <div className="text-center py-20">
            <p className="text-gray-500 text-lg">
              Tidak ada produk yang ditemukan
            </p>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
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
      </div>

      {/* Order Modal */}
      {selectedProduct && (
        <OrderModal
          product={selectedProduct}
          user={user}
          onClose={() => setSelectedProduct(null)}
          onSubmit={handleSubmitOrder}
          isLoading={orderLoading}
        />
      )}

      {/* ... footer ... */}
      <footer className="bg-gray-800 text-white py-8 mt-12">
        <div className="container mx-auto px-6">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
            <div>
              <h3 className="text-xl font-bold mb-4">Livestock Store</h3>
              <p className="text-gray-400">
                Platform terpercaya untuk produk peternakan berkualitas
              </p>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Link Cepat</h4>
              <ul className="space-y-2 text-gray-400">
                <li>
                  <a href="#" className="hover:text-white">
                    Tentang Kami
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Produk
                  </a>
                </li>
                <li>
                  <a href="#" className="hover:text-white">
                    Kontak
                  </a>
                </li>
              </ul>
            </div>
            <div>
              <h4 className="text-lg font-semibold mb-4">Kontak</h4>
              <ul className="space-y-2 text-gray-400">
                <li>Email: info@livestock.com</li>
                <li>Telp: 0812-3456-7890</li>
                <li>Alamat: Jl. Peternakan No. 123</li>
              </ul>
            </div>
          </div>
          <div className="border-t border-gray-700 mt-8 pt-6 text-center text-gray-400">
            <p>&copy; 2024 Livestock Store. All rights reserved.</p>
          </div>
        </div>
      </footer>
    </div>
  );
};

export default ProductCatalog;
