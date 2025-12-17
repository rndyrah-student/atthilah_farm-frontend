import React from 'react';
import { NavLink } from 'react-router-dom';
import {
  Home,
  Package,
  ShoppingCart,
  Users,
  Settings,
  LogOut,
  Menu,
  X,
  ChevronRight,
} from 'lucide-react';

const items = [
  { to: '/admin/dashboard', icon: Home, label: 'Dashboard' },
  { to: '/admin/pesanan', icon: ShoppingCart, label: 'Pesanan' },
  { to: '/admin/produk', icon: Package, label: 'Produk' },
  { to: '/admin/kategori', icon: Package, label: 'kategori' },
  { to: '/admin/pelanggan', icon: Users, label: 'Pelanggan' },
  { to: '/admin/settings', icon: Settings, label: 'Pengaturan' },
];

const Sidebar = ({ sidebarOpen = true, setSidebarOpen = () => {}, onLogout = () => {} }) => {
  return (
    <aside
      className={`flex flex-col bg-white border-r border-gray-200 transition-all duration-300 h-screen ${
        sidebarOpen ? 'w-64' : 'w-20'
      }`}
      aria-label="Navigasi Admin"
    >
      {/* Header */}
      <div className="flex items-center justify-between px-4 py-3 border-b border-gray-200">
        <div className="flex items-center min-w-0">
          {sidebarOpen && (
            <h2 className="text-base font-bold text-gray-800 truncate">Atthilah Farm</h2>
          )}
        </div>

        <button
          onClick={() => setSidebarOpen(!sidebarOpen)}
          className="p-2 rounded-lg hover:bg-gray-100 focus:outline-none focus:ring-2 focus:ring-green-300"
          aria-label={sidebarOpen ? 'Perkecil sidebar' : 'Perbesar sidebar'}
        >
          {sidebarOpen ? <X size={18} className="text-gray-600" /> : <Menu size={18} className="text-gray-600" />}
        </button>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto px-2 py-4 space-y-1">
        {items.map(({ to, icon: Icon, label }) => (
          <NavLink
            key={to}
            to={to}
            className={({ isActive }) =>
              `group flex items-center gap-3 px-3 py-2.5 rounded-lg transition-all duration-200 ${
                isActive
                  ? 'bg-green-50 text-green-700 font-medium shadow-sm'
                  : 'text-gray-700 hover:bg-gray-50 hover:text-gray-900'
              }`
            }
            title={!sidebarOpen ? label : undefined}
            aria-label={label}
          >
            {/*
              Use NavLink children-as-function to access isActive inside the link content
              so Icon and other children can react to active state.
            */}
            {({ isActive }) => (
              <>
                <Icon
                  size={18}
                  className={`shrink-0 ${isActive ? 'text-green-600' : 'text-gray-500 group-hover:text-green-600'}`}
                />
                {sidebarOpen && <span className="text-sm font-medium truncate">{label}</span>}
                {!sidebarOpen && (
                  <ChevronRight
                    size={14}
                    className="ml-auto text-gray-400 group-hover:text-green-600 opacity-0 group-hover:opacity-100 transition-opacity"
                  />
                )}
              </>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Footer */}
      <div className="px-3 py-3 border-t border-gray-100">
        <button
          onClick={onLogout}
          className="w-full flex items-center gap-3 px-3 py-2 rounded-lg text-sm text-red-600 hover:bg-red-50 hover:text-red-700 transition-colors group"
          aria-label="Keluar dari akun"
        >
          <LogOut size={18} className="text-red-500 group-hover:text-red-600 shrink-0" />
          {sidebarOpen && <span className="font-medium">Keluar</span>}
          {!sidebarOpen && (
            <ChevronRight
              size={14}
              className="ml-auto text-red-400 opacity-0 group-hover:opacity-100 transition-opacity"
            />
          )}
        </button>

        {/* Help link (only in expanded mode) */}
        {sidebarOpen && (
          <div className="mt-3 text-xs text-gray-500">
            Butuh bantuan?{' '}
            <a
              href="/admin/help"
              className="text-green-600 hover:underline font-medium"
              aria-label="Buka panduan pengguna"
            >
              Buka panduan
            </a>
          </div>
        )}
      </div>
    </aside>
  );
};

export default Sidebar;
