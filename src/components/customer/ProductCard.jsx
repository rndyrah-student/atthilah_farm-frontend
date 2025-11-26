import React from 'react';
import { ShoppingCart } from 'lucide-react';

const ProductCard = ({ product, onAddToCart }) => {
  return (
    <div className="bg-white rounded-xl shadow-sm border border-gray-200 overflow-hidden hover:shadow-lg transition group">
      <div className="h-48 bg-gradient-to-br from-green-100 to-green-200 flex items-center justify-center">
        <img 
          src={product.image || '/placeholder-product.jpg'} 
          alt={product.name}
          className="h-full w-full object-cover"
        />
      </div>
      
      <div className="p-5">
        <div className="mb-2">
          <span className="text-xs font-semibold text-green-600 bg-green-100 px-2 py-1 rounded">
            {product.category}
          </span>
        </div>
        
        <h3 className="text-lg font-bold text-gray-800 mb-2 line-clamp-2">
          {product.name}
        </h3>
        
        <p className="text-sm text-gray-600 mb-4 line-clamp-2">
          {product.description}
        </p>
        
        <div className="flex items-center justify-between mb-4">
          <div>
            <p className="text-2xl font-bold text-green-600">
              Rp {product.price.toLocaleString()}
            </p>
            <p className="text-xs text-gray-500">Stok: {product.stock}</p>
          </div>
        </div>
        
        <button 
          onClick={() => onAddToCart(product)}
          disabled={product.stock === 0}
          className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700 transition flex items-center justify-center gap-2 disabled:bg-gray-300 disabled:cursor-not-allowed"
        >
          <ShoppingCart size={18} />
          {product.stock === 0 ? 'Stok Habis' : 'Tambah ke Keranjang'}
        </button>
      </div>
    </div>
  );
};

export default ProductCard;