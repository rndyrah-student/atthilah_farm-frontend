import React, { useState, useRef, useEffect } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import {
  Package,
  ShoppingCart,
  Bell,
  ChevronDown,
  LogOut,
  Settings,
  User as UserIcon
} from 'lucide-react';

const CustomerNavbar = ({ user = {}, cartCount = 0, onLogout }) => {
  const navigate = useNavigate();
  const [open, setOpen] = useState(false);
  const ref = useRef(null);

  const displayName = user.nama_lengkap || user.name || user.username || 'Pelanggan';

  useEffect(() => {
    const onDocClick = (e) => {
      if (ref.current && !ref.current.contains(e.target)) setOpen(false);
    };
    const onKey = (e) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('click', onDocClick);
    document.addEventListener('keydown', onKey);
    return () => {
      document.removeEventListener('click', onDocClick);
      document.removeEventListener('keydown', onKey);
    };
  }, []);

  const handleLogout = () => {
    setOpen(false);
    if (typeof onLogout === 'function') onLogout();
    else navigate('/login');
  };

  return (
    <nav className="bg-white border-b shadow-sm sticky top-0 z-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Left: brand */}
          <div className="flex items-center gap-3">
            <Link to="/" className="flex items-center gap-2">
              <Package size={28} className="text-green-600" />
              <span className="text-lg font-bold text-gray-900">Atthilah Farm</span>
            </Link>
          </div>

          {/* Right: actions */}
          <div className="flex items-center gap-4">
            <button
              title="Notifikasi"
              className="relative p-2 rounded-md hover:bg-gray-50"
              onClick={() => navigate('/notifications')}
            >
              <Bell size={20} className="text-gray-600" />
              {/* optional unread badge placeholder */}
              {/* <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-4 h-4 flex items-center justify-center">3</span> */}
            </button>

            <button
              title="Keranjang"
              className="relative p-2 rounded-md hover:bg-gray-50"
              onClick={() => navigate('/cart')}
            >
              <ShoppingCart size={20} className="text-gray-600" />
              {cartCount > 0 && (
                <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                  {cartCount}
                </span>
              )}
            </button>

            {/* User dropdown */}
            <div className="relative" ref={ref}>
              <button
                onClick={() => setOpen((v) => !v)}
                aria-expanded={open}
                className="flex items-center gap-2 px-3 py-1.5 rounded-lg hover:bg-gray-50 focus:outline-none"
              >
                <div className="flex items-center gap-2">
                  <div className="w-8 h-8 rounded-full bg-gray-100 flex items-center justify-center text-gray-700">
                    <UserIcon size={16} />
                  </div>
                  <span className="hidden sm:inline text-sm font-medium text-gray-800">{displayName}</span>
                </div>
                <ChevronDown size={16} className={`text-gray-500 transition-transform ${open ? 'rotate-180' : ''}`} />
              </button>

              {open && (
                <div
                  role="menu"
                  className="absolute right-0 mt-2 w-48 bg-white border border-gray-100 rounded-lg shadow-lg py-1 z-50"
                >
                  <Link
                    to="/profile"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <UserIcon size={16} />
                    Profile
                  </Link>

                  <Link
                    to="/orders"
                    onClick={() => setOpen(false)}
                    className="flex items-center gap-2 px-4 py-2 text-sm text-gray-700 hover:bg-gray-50"
                  >
                    <Settings size={16} />
                    Pesanan Saya
                  </Link>

                  <div className="border-t my-1" />

                  <button
                    onClick={handleLogout}
                    className="w-full text-left flex items-center gap-2 px-4 py-2 text-sm text-red-600 hover:bg-red-50"
                  >
                    <LogOut size={16} />
                    Logout
                  </button>
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default CustomerNavbar;