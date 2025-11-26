import React from 'react';
import { User } from 'lucide-react';

const Navbar = ({ user }) => {
  return (
    <header className="bg-white shadow-sm border-b border-gray-200 px-6 py-4">
      <div className="flex items-center justify-between">
        <h2 className="text-2xl font-bold text-gray-800">Dashboard</h2>
        <div className="flex items-center gap-4">
          <div className="flex items-center gap-2 bg-gray-100 px-4 py-2 rounded-lg">
            <User size={20} className="text-gray-600" />
            <span className="font-medium text-gray-700">{user.name}</span>
          </div>
        </div>
      </div>
    </header>
  );
};

export default Navbar;