import { useRef, useState, useEffect } from "react";
import { Link, useNavigate } from "react-router-dom";
import AuthModal from "./AuthModal";
import toast from "react-hot-toast";
import {
  FaSearch,
  FaUser,
  FaShoppingCart,
  FaBars,
  FaTimes,
} from "react-icons/fa";
import { getCategories } from "../../api/apiService";
import { useCart } from "../../context/CartContext";

const NavLink = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="text-gray-700 hover:text-green-600 font-medium transition-colors relative group"
  >
    {children}
    <span className="absolute -bottom-1 left-0 w-0 h-0.5 bg-green-600 transition-all group-hover:w-full"></span>
  </Link>
);

const MobileNavLink = ({ to, children, onClick }) => (
  <Link
    to={to}
    onClick={onClick}
    className="block text-gray-700 hover:text-green-600 font-medium py-1"
  >
    {children}
  </Link>
);

const CustomerNavbar = ({ onLogout }) => {
  const [categories, setCategories] = useState([]);
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [loadingCategories, setLoadingCategories] = useState(true);
  const profileRef = useRef(null);
  const [showAuthModal, setShowAuthModal] = useState(false);
  const [authMode, setAuthMode] = useState("login");
  const navigate = useNavigate();
  const { cart } = useCart();
  const totalItems = cart.reduce(
    (total, item) => total + (item.jumlah || 0),
    0
  );

  // Fetch kategori
  useEffect(() => {
    const fetchCategories = async () => {
      try {
        const token = localStorage.getItem("token");
        const response = await getCategories(token);
        const data = Array.isArray(response) ? response : response?.data || [];
        setCategories(data);
      } catch (err) {
        console.error("Gagal memuat kategori:", err);
        setCategories([]);
      } finally {
        setLoadingCategories(false);
      }
    };
    fetchCategories();
  }, []);

  // Scroll effect
  useEffect(() => {
    const handleScroll = () => setIsScrolled(window.scrollY > 50);
    window.addEventListener("scroll", handleScroll);
    return () => window.removeEventListener("scroll", handleScroll);
  }, []);

  // Close profile dropdown outside click
  useEffect(() => {
    const handleClickOutside = (e) => {
      if (profileRef.current && !profileRef.current.contains(e.target)) {
        setIsProfileOpen(false);
      }
    };
    document.addEventListener("mousedown", handleClickOutside);
    return () => document.removeEventListener("mousedown", handleClickOutside);
  }, []);

  const scrollToTop = () => {
    window.scrollTo({ top: 0, behavior: "smooth" });
    navigate("/");
  };

  const toggleMenu = () => setIsMenuOpen(!isMenuOpen);

  const handleLogout = () => {
    if (window.confirm("Apakah Anda yakin ingin keluar?")) {
      setIsProfileOpen(false);
      onLogout();
    }
  };

  // Render kategori sebagai link
  const renderCategoryNav = (isMobile = false) => {
    if (loadingCategories) {
      return (
        <span
          className={`${isMobile ? "block py-1" : ""} text-gray-500 text-sm`}
        >
          Memuat...
        </span>
      );
    }

    if (categories.length === 0) {
      return (
        <span
          className={`${isMobile ? "block py-1" : ""} text-gray-500 text-sm`}
        >
          Tidak ada kategori
        </span>
      );
    }

    return categories.map((cat) => (
      <Link
        key={cat.kategori_id}
        to={`/catalog?kategori=${cat.kategori_id}`}
        onClick={() => isMobile && setIsMenuOpen(false)}
        className={`${
          isMobile ? "block py-1" : "hover:text-green-600"
        } text-gray-700 font-medium transition-colors`}
      >
        {cat.nama_kategori}
      </Link>
    ));
  };

  return (
    <>
      <nav
        className={`fixed top-0 left-0 w-full z-50 transition-all duration-300 ${
          isScrolled ? "bg-white shadow-md py-2" : "bg-transparent py-4"
        }`}
      >
        <div className="w-full px-6 lg:px-10 flex justify-between items-center">
          {/* Logo — tetap arahkan ke beranda */}
          <div className="flex items-center">
            <button
              onClick={scrollToTop}
              className="flex items-center space-x-2 focus:outline-none"
              aria-label="Kembali ke beranda"
            >
              <div className="w-10 h-10 rounded-full bg-green-600 flex items-center justify-center">
                <span className="text-white font-bold text-xl">AF</span>
              </div>
              <span className="text-lg font-bold text-gray-800 hidden md:block">
                Atthilah Farm
              </span>
            </button>
          </div>

          {/* Menu Desktop: HANYA KATEGORI */}
          <div className="hidden md:flex items-center space-x-6">
            {renderCategoryNav(false)}
          </div>

          {/* Ikon Kanan */}
          <div className="flex items-center space-x-4 relative">
            <button
              onClick={() => navigate("/cari")}
              className="p-2 rounded-full hover:bg-gray-100 transition-colors"
              aria-label="Cari produk"
            >
              <FaSearch className="text-gray-700 text-lg" />
            </button>

            <div ref={profileRef} className="relative">
              <button
                onClick={() => {
                  if (localStorage.getItem("token")) {
                    setIsProfileOpen((p) => !p);
                  } else {
                    setAuthMode("login");
                    setShowAuthModal(true);
                  }
                }}
                className="p-2 rounded-full hover:bg-emerald-100 transition"
                aria-label="Profil"
              >
                <FaUser />
              </button>

              {isProfileOpen && (
                <div className="absolute right-0 mt-2 w-48 bg-white rounded-md shadow-lg py-2 z-50 border">
                  <Link
                    to="/profil"
                    className="block px-4 py-2 hover:bg-green-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    Profil Saya
                  </Link>
                  <Link
                    to="/orders"
                    className="block px-4 py-2 hover:bg-green-50"
                    onClick={() => setIsProfileOpen(false)}
                  >
                    Pesanan Saya
                  </Link>
                  <button
                    onClick={handleLogout}
                    className="w-full text-left px-4 py-2 hover:bg-green-50"
                  >
                    Keluar
                  </button>
                </div>
              )}
            </div>

            <Link
              to="cart"
              className="p-2 rounded-full hover:bg-gray-100 relative transition-colors"
              aria-label="Keranjang belanja"
            >
              <FaShoppingCart className="text-gray-700 text-lg" />
              {totalItems > 0 && (
                <span className="absolute -top-1 -right-1 bg-green-600 text-white text-xs rounded-full h-5 w-5 flex items-center justify-center">
                  {totalItems}
                </span>
              )}
            </Link>

            <button
              onClick={toggleMenu}
              className="md:hidden p-2 rounded-md text-gray-700 hover:bg-gray-100"
              aria-label="Buka menu"
            >
              {isMenuOpen ? <FaTimes /> : <FaBars />}
            </button>
          </div>
        </div>

        {/* Menu Mobile: HANYA KATEGORI */}
        {isMenuOpen && (
          <div className="md:hidden bg-white shadow-lg py-4 px-4 space-y-3">
            {renderCategoryNav(true)}
          </div>
        )}
      </nav>

      {showAuthModal && (
        <AuthModal
          mode={authMode}
          setMode={setAuthMode}
          onClose={() => setShowAuthModal(false)}
        />
      )}
    </>
  );
};

export default CustomerNavbar;
