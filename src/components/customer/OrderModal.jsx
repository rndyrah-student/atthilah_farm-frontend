import React, { useState } from 'react';
import { X } from 'lucide-react';

const OrderModal = ({ product, user, onClose, onSubmit, isLoading }) => {
  const [jumlah, setJumlah] = useState(1);
  const [catatan, setCatatan] = useState('');

  const price = product.harga || product.price || 0;
  const totalPrice = price * jumlah;
  const productStok = product.stok || 0;

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (jumlah <= 0) {
      alert('Jumlah minimal 1');
      return;
    }
    
    if (jumlah > productStok) {
      alert(`Stok maksimal ${productStok}`);
      return;
    }

    onSubmit({
      product,
      jumlah,
      catatan,
      totalPrice
    });
  };

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="bg-white rounded-lg shadow-xl max-w-md w-full">
        {/* Header */}
        <div className="flex items-center justify-between p-6 border-b border-gray-200">
          <h2 className="text-xl font-bold text-gray-800">Buat Pesanan</h2>
          <button onClick={onClose} className="text-gray-500 hover:text-gray-700">
            <X size={24} />
          </button>
        </div>

        {/* Body */}
        <form onSubmit={handleSubmit} className="p-6 space-y-4">
          {/* Product Info */}
          <div className="bg-gray-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Produk</p>
            <p className="font-semibold text-gray-800">{product.nama_produk || product.name}</p>
            <p className="text-green-600 font-bold mt-1">
              Rp {typeof price === 'number' ? price.toLocaleString() : '0'}
            </p>
          </div>

          {/* Quantity */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Jumlah (Stok: {productStok})
            </label>
            <div className="flex items-center gap-2">
              <button
                type="button"
                onClick={() => setJumlah(Math.max(1, jumlah - 1))}
                className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded"
              >
                -
              </button>
              <input
                type="number"
                min="1"
                max={productStok}
                value={jumlah}
                onChange={(e) => setJumlah(Math.max(1, parseInt(e.target.value) || 1))}
                className="flex-1 px-3 py-2 border border-gray-300 rounded text-center"
              />
              <button
                type="button"
                onClick={() => setJumlah(Math.min(productStok, jumlah + 1))}
                className="px-3 py-2 bg-gray-200 hover:bg-gray-300 rounded"
              >
                +
              </button>
            </div>
          </div>

          {/* Notes */}
          <div>
            <label className="block text-sm font-medium text-gray-700 mb-2">
              Catatan (Opsional)
            </label>
            <textarea
              value={catatan}
              onChange={(e) => setCatatan(e.target.value)}
              placeholder="Tambahkan catatan untuk pesanan Anda..."
              rows="3"
              className="w-full px-3 py-2 border border-gray-300 rounded-lg focus:outline-none focus:border-green-600"
            />
          </div>

          {/* Total */}
          <div className="bg-green-50 p-4 rounded-lg">
            <p className="text-sm text-gray-600">Total Harga</p>
            <p className="text-2xl font-bold text-green-600">
              Rp {typeof totalPrice === 'number' ? totalPrice.toLocaleString() : '0'}
            </p>
          </div>

          {/* Buttons */}
          <div className="flex gap-3 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="flex-1 px-4 py-2 border border-gray-300 text-gray-700 rounded-lg hover:bg-gray-50 font-semibold"
            >
              Batal
            </button>
            <button
              type="submit"
              disabled={isLoading}
              className="flex-1 px-4 py-2 bg-green-600 text-white rounded-lg hover:bg-green-700 font-semibold disabled:bg-gray-400"
            >
              {isLoading ? 'Memproses...' : 'Pesan Sekarang'}
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default OrderModal;