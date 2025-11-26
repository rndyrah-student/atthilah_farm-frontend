import React from 'react';
import { Home, Package, ShoppingCart, Users, Settings, LogOut, Menu, X } from 'lucide-react';
import { Link } from 'react-router-dom';

const Sidebar = ({ sidebarOpen, setSidebarOpen, onLogout }) => {
  return (
    <aside className={`${sidebarOpen ? 'w-64' : 'w-20'} bg-gradient-to-b from-green-800 to-green-900 text-white transition-all duration-300 flex flex-col`}>
      <div className="p-6 flex items-center justify-between border-b border-green-700">
        {sidebarOpen && <h1 className="text-xl font-bold">Livestock Admin</h1>}
        <button onClick={() => setSidebarOpen(!sidebarOpen)} className="text-white hover:bg-green-700 p-2 rounded">
          {sidebarOpen ? <X size={20} /> : <Menu size={20} />}
        </button>
      </div>
      
      <nav className="flex-1 p-4">
        <Link to="/admin/dashboard" className="flex items-center gap-3 p-3 rounded-lg bg-green-700 mb-2 hover:bg-green-600">
          <Home size={20} />
          {sidebarOpen && <span>Dashboard</span>}
        </Link>
        <Link to="/admin/pesanan" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-700 mb-2">
          <ShoppingCart size={20} />
          {sidebarOpen && <span>Pesanan</span>}
        </Link>
        <Link to="/admin/produk" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-700 mb-2">
          <Package size={20} />
          {sidebarOpen && <span>Produk</span>}
        </Link>
        <a href="#customers" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-700 mb-2">
          <Users size={20} />
          {sidebarOpen && <span>Pelanggan</span>}
        </a>
        <a href="#settings" className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-700 mb-2">
          <Settings size={20} />
          {sidebarOpen && <span>Pengaturan</span>}
        </a>
      </nav>
      
      <div className="p-4 border-t border-green-700">
        <button onClick={onLogout} className="flex items-center gap-3 p-3 rounded-lg hover:bg-green-700 w-full">
          <LogOut size={20} />
          {sidebarOpen && <span>Keluar</span>}
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;