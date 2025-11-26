import React from 'react';
import { Package, ShoppingCart, User } from 'lucide-react';

const CustomerNavbar = ({ user, cartCount, onLogout }) => {
  return (
    <nav className="bg-white shadow-md sticky top-0 z-50">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-2">
            <Package className="text-green-600" size={32} />
            <h1 className="text-2xl font-bold text-gray-800">Livestock Store</h1>
          </div>
          
          <div className="flex items-center gap-6">
            <div className="relative">
              <button className="relative">
                <ShoppingCart className="text-gray-700" size={24} />
                {cartCount > 0 && (
                  <span className="absolute -top-2 -right-2 bg-red-500 text-white text-xs rounded-full w-5 h-5 flex items-center justify-center">
                    {cartCount}
                  </span>
                )}
              </button>
            </div>
            
            <div className="flex items-center gap-2">
              <User className="text-gray-700" size={20} />
              <span className="text-gray-700 font-medium">{user.name}</span>
            </div>
            
            <button 
              onClick={onLogout}
              className="bg-red-500 text-white px-4 py-2 rounded-lg hover:bg-red-600 transition"
            >
              Logout
            </button>
          </div>
        </div>
      </div>
    </nav>
  );
};

export default CustomerNavbar;