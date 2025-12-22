// src/components/admin/DetailPesananModal.jsx
import React from 'react';
import { X, User, Mail, Phone, MapPin, Calendar, Package, FileText, DollarSign, ShoppingBag } from 'lucide-react';

const DetailPesananModal = ({ order, isOpen, onClose }) => {
  if (!isOpen || !order) return null;

  const formatRupiah = (angka) => {
    return new Intl.NumberFormat('id-ID', {
      style: 'currency',
      currency: 'IDR',
      minimumFractionDigits: 0
    }).format(angka);
  };

  const formatDate = (dateString) => {
    return new Date(dateString).toLocaleDateString('id-ID', {
      day: '2-digit',
      month: 'long',
      year: 'numeric',
      hour: '2-digit',
      minute: '2-digit'
    });
  };

  const getStatusConfig = (status) => {
    const configs = {
      'Menunggu Konfirmasi': {
        bg: 'bg-yellow-100',
        text: 'text-yellow-800',
        border: 'border-yellow-300',
        icon: '⏳'
      },
      'Dikonfirmasi': {
        bg: 'bg-blue-100',
        text: 'text-blue-800',
        border: 'border-blue-300',
        icon: '✓'
      },
      'Diproses': {
        bg: 'bg-purple-100',
        text: 'text-purple-800',
        border: 'border-purple-300',
        icon: '⚙️'
      },
      'Dikirim': {
        bg: 'bg-green-100',
        text: 'text-green-800',
        border: 'border-green-300',
        icon: '🚚'
      },
      'Selesai': {
        bg: 'bg-green-100',
        text: 'text-green-800',
        border: 'border-green-300',
        icon: '✅'
      },
      'Dibatalkan': {
        bg: 'bg-red-100',
        text: 'text-red-800',
        border: 'border-red-300',
        icon: '✕'
      }
    };
    return configs[status] || {
      bg: 'bg-gray-100',
      text: 'text-gray-800',
      border: 'border-gray-300',
      icon: '•'
    };
  };

  const statusConfig = getStatusConfig(order.status);
  const totalItems = order.detail_pesanan?.reduce((sum, item) => sum + item.jumlah, 0) || 0;

  return (
    <div 
      className="fixed inset-0 bg-black bg-opacity-60 flex items-center justify-center z-50 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-white rounded-2xl shadow-2xl max-w-4xl w-full max-h-[90vh] overflow-hidden flex flex-col"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header with Gradient */}
        <div className="bg-gradient-to-r from-green-600 to-green-700 px-6 py-5 flex justify-between items-center">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-white bg-opacity-20 rounded-lg flex items-center justify-center">
              <ShoppingBag className="w-6 h-6 text-white" />
            </div>
            <div>
              <h2 className="text-xl font-bold text-white">Detail Pesanan</h2>
              <p className="text-green-100 text-sm">Order #{order.pesanan_id}</p>
            </div>
          </div>
          <button
            onClick={onClose}
            className="text-white hover:bg-white hover:bg-opacity-20 rounded-lg p-2 transition-all"
          >
            <X size={24} />
          </button>
        </div>

        {/* Content - Scrollable */}
        <div className="flex-1 overflow-y-auto p-6">
          {/* Status Banner */}
          <div className={`${statusConfig.bg} ${statusConfig.border} border-2 rounded-xl p-4 mb-6 flex items-center justify-between`}>
            <div className="flex items-center gap-3">
              <span className="text-2xl">{statusConfig.icon}</span>
              <div>
                <p className="text-xs text-gray-600 mb-1">Status Pesanan</p>
                <p className={`text-lg font-bold ${statusConfig.text}`}>{order.status}</p>
              </div>
            </div>
            <div className="text-right">
              <p className="text-xs text-gray-600 mb-1">Tanggal Pesanan</p>
              <p className="text-sm font-semibold text-gray-800 flex items-center gap-2">
                <Calendar className="w-4 h-4" />
                {formatDate(order.tanggal_pesanan)}
              </p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-2 gap-6 mb-6">
            {/* Info Pelanggan Card */}
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-5 border border-blue-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center">
                  <User className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-gray-900">Informasi Pelanggan</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <User className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-600">Nama Lengkap</p>
                    <p className="text-sm font-semibold text-gray-900">{order.nama_pelanggan}</p>
                  </div>
                </div>
                {order.email_pelanggan && (
                  <div className="flex items-start gap-3">
                    <Mail className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600">Email</p>
                      <p className="text-sm font-semibold text-gray-900 break-all">{order.email_pelanggan}</p>
                    </div>
                  </div>
                )}
                <div className="flex items-start gap-3">
                  <Phone className="w-4 h-4 text-blue-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-600">No. Telepon</p>
                    <p className="text-sm font-semibold text-gray-900">{order.no_telepon_pelanggan}</p>
                  </div>
                </div>
              </div>
            </div>

            {/* Alamat Pengiriman Card */}
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-5 border border-green-200">
              <div className="flex items-center gap-2 mb-4">
                <div className="w-8 h-8 bg-green-600 rounded-lg flex items-center justify-center">
                  <MapPin className="w-5 h-5 text-white" />
                </div>
                <h3 className="font-bold text-gray-900">Alamat Pengiriman</h3>
              </div>
              <div className="space-y-3">
                <div className="flex items-start gap-3">
                  <MapPin className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                  <div>
                    <p className="text-xs text-gray-600 mb-1">Alamat Lengkap</p>
                    <p className="text-sm font-medium text-gray-900 leading-relaxed">
                      {order.alamat_pengiriman}
                    </p>
                  </div>
                </div>
                {order.catatan && (
                  <div className="flex items-start gap-3 pt-3 border-t border-green-200">
                    <FileText className="w-4 h-4 text-green-600 mt-0.5 flex-shrink-0" />
                    <div>
                      <p className="text-xs text-gray-600 mb-1">Catatan Pesanan</p>
                      <p className="text-sm text-gray-700 italic">"{order.catatan}"</p>
                    </div>
                  </div>
                )}
              </div>
            </div>
          </div>

          {/* Detail Produk */}
          <div className="bg-white border border-gray-200 rounded-xl overflow-hidden">
            <div className="bg-gradient-to-r from-purple-50 to-purple-100 px-5 py-4 border-b border-purple-200">
              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <Package className="w-5 h-5 text-purple-600" />
                  <h3 className="font-bold text-gray-900">Detail Produk</h3>
                </div>
                <span className="px-3 py-1 bg-purple-200 text-purple-800 rounded-full text-xs font-semibold">
                  {totalItems} Item
                </span>
              </div>
            </div>

            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50 border-b-2 border-gray-200">
                  <tr>
                    <th className="text-left p-4 text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Produk
                    </th>
                    <th className="text-center p-4 text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Jumlah
                    </th>
                    <th className="text-right p-4 text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Harga Satuan
                    </th>
                    <th className="text-right p-4 text-xs font-bold text-gray-700 uppercase tracking-wider">
                      Subtotal
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {order.detail_pesanan?.map((item, index) => (
                    <tr key={index} className="hover:bg-gray-50 transition-colors">
                      <td className="p-4">
                        <div className="flex items-center gap-3">
                          <div className="w-12 h-12 bg-gray-100 rounded-lg overflow-hidden flex-shrink-0">
                            {item.produk?.foto_url ? (
                              <img 
                                src={item.produk.foto_url} 
                                alt={item.produk?.nama_produk}
                                className="w-full h-full object-cover"
                              />
                            ) : (
                              <div className="w-full h-full flex items-center justify-center">
                                <Package className="w-6 h-6 text-gray-400" />
                              </div>
                            )}
                          </div>
                          <div>
                            <p className="text-sm font-semibold text-gray-900">
                              {item.produk?.nama_produk || 'Produk tidak ditemukan'}
                            </p>
                            {item.produk?.kategori && (
                              <p className="text-xs text-gray-500 mt-0.5">
                                {typeof item.produk.kategori === 'object' 
                                  ? item.produk.kategori.nama_kategori 
                                  : item.produk.kategori}
                              </p>
                            )}
                          </div>
                        </div>
                      </td>
                      <td className="p-4 text-center">
                        <span className="inline-flex items-center justify-center px-3 py-1 bg-gray-100 text-gray-800 rounded-full text-sm font-semibold">
                          {item.jumlah}
                        </span>
                      </td>
                      <td className="p-4 text-right text-sm font-medium text-gray-700">
                        {formatRupiah(item.harga_satuan)}
                      </td>
                      <td className="p-4 text-right text-sm font-bold text-gray-900">
                        {formatRupiah(item.subtotal)}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>

            {/* Total Section */}
            <div className="bg-gradient-to-r from-green-50 to-green-100 border-t-2 border-green-200">
              <div className="p-5 flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <DollarSign className="w-5 h-5 text-green-600" />
                  <span className="text-lg font-bold text-gray-900">Total Pembayaran</span>
                </div>
                <div className="text-right">
                  <p className="text-2xl font-bold text-green-600">
                    {formatRupiah(order.total || 0)}
                  </p>
                  <p className="text-xs text-gray-600 mt-1">
                    {totalItems} item × Rata-rata {formatRupiah((order.total || 0) / totalItems)}
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Summary Stats */}
          <div className="grid grid-cols-3 gap-4 mt-6">
            <div className="bg-gradient-to-br from-blue-50 to-blue-100 rounded-xl p-4 border border-blue-200">
              <p className="text-xs text-blue-700 mb-1">Total Item</p>
              <p className="text-2xl font-bold text-blue-900">{totalItems}</p>
            </div>
            <div className="bg-gradient-to-br from-green-50 to-green-100 rounded-xl p-4 border border-green-200">
              <p className="text-xs text-green-700 mb-1">Total Harga</p>
              <p className="text-lg font-bold text-green-900">{formatRupiah(order.total || 0)}</p>
            </div>
            <div className="bg-gradient-to-br from-purple-50 to-purple-100 rounded-xl p-4 border border-purple-200">
              <p className="text-xs text-purple-700 mb-1">Jenis Produk</p>
              <p className="text-2xl font-bold text-purple-900">{order.detail_pesanan?.length || 0}</p>
            </div>
          </div>
        </div>

        {/* Footer */}
        <div className="border-t border-gray-200 px-6 py-4 bg-gray-50 flex justify-end">
          <button
            onClick={onClose}
            className="px-6 py-2.5 bg-gradient-to-r from-green-600 to-green-700 text-white rounded-lg hover:from-green-700 hover:to-green-800 transition-all font-semibold shadow-md hover:shadow-lg"
          >
            Tutup
          </button>
        </div>
      </div>
    </div>
  );
};

export default DetailPesananModal;