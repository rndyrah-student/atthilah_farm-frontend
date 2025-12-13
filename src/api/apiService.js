const API_BASE_URL = `${import.meta.env.VITE_API_BASE_URL}/api`;
/**
 * General API Call Function
 * @param {string} endpoint - API endpoint
 * @param {string} method - HTTP method (GET, POST, PUT, DELETE)
 * @param {object} data - Request body data
 * @param {string} token - Authorization token (optional, will use localStorage if not provided)
 */
export const apiCall = async (endpoint, method = 'GET', data = null, token = null) => {
  const authToken = token || localStorage.getItem('token');

  const headers = {
    'Content-Type': 'application/json',
    'Accept': 'application/json',
  };

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const config = {
    method,
    headers,
  };

  if (data && (method === 'POST' || method === 'PUT' || method === 'PATCH')) {
    config.body = JSON.stringify(data);
  }

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    const contentType = response.headers.get('content-type');
    let result;

    if (contentType && contentType.includes('application/json')) {
      result = await response.json();
    } else {
      result = await response.text();
    }

    if (!response.ok) {
      // Handle specific error codes
      if (response.status === 403) {
        throw new Error('Akses ditolak. Anda tidak memiliki permission untuk endpoint ini.');
      }
      if (response.status === 401) {
        // Token expired or invalid
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        throw new Error('Sesi Anda telah berakhir. Silakan login kembali.');
      }
      
      throw new Error(result.message || `Error: ${response.status}`);
    }

    return result;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

/**
 * API Call untuk FormData (upload file)
 */
export const apiCallFormData = async (endpoint, method = 'POST', formData, token = null) => {
  const authToken = token || localStorage.getItem('token');

  const headers = {
    'Accept': 'application/json',
  };
  // JANGAN set Content-Type untuk FormData, biarkan browser yang set otomatis

  if (authToken) {
    headers['Authorization'] = `Bearer ${authToken}`;
  }

  const config = {
    method,
    headers,
    body: formData, // langsung kirim FormData
  };

  try {
    const response = await fetch(`${API_BASE_URL}${endpoint}`, config);
    
    const contentType = response.headers.get('content-type');
    let result;

    if (contentType && contentType.includes('application/json')) {
      result = await response.json();
    } else {
      result = await response.text();
    }

    if (!response.ok) {
      if (response.status === 403) {
        throw new Error('Akses ditolak. Anda tidak memiliki permission untuk endpoint ini.');
      }
      if (response.status === 401) {
        localStorage.removeItem('token');
        localStorage.removeItem('user');
        window.location.href = '/login';
        throw new Error('Sesi Anda telah berakhir. Silakan login kembali.');
      }
      
      throw new Error(result.message || `Error: ${response.status}`);
    }

    return result;
  } catch (error) {
    console.error('API Error:', error);
    throw error;
  }
};

// --- Auth APIs ---
export const loginAPI = (credentials) => apiCall('/login', 'POST', credentials);
export const registerAPI = (userData) => apiCall('/register', 'POST', userData);
export const logoutAPI = (token) => apiCall('/logout', 'POST', null, token);
export const getProfileAPI = (token) => apiCall('/profile', 'GET', null, token);
export const getUserAPI = (token) => apiCall('/user', 'GET', null, token);

// --- Cart APIs ---
export const addToCart = (cartData, token) => apiCall('/cart', 'POST', cartData, token);
export const getCart = (token) => apiCall('/cart', 'GET', null, token);
export const updateCart = (cartId, cartData, token) => apiCall(`/cart/${cartId}`, 'PUT', cartData, token);
export const deleteFromCart = (cartId, token) => apiCall(`/cart/${cartId}`, 'DELETE', null, token);

// --- Produk APIs ---
export const getAllProduk = (token) => apiCall('/produk', 'GET', null, token);
export const getProdukById = (id, token) => apiCall(`/produk/${id}`, 'GET', null, token);
// Update fungsi produk untuk menggunakan apiCallFormData
export const createProduk = (produkData, token) => apiCallFormData('/produk', 'POST', produkData, token);
// Untuk update, gunakan POST dengan _method
export const updateProduk = (id, produkData, token) => {
  produkData.append('_method', 'PUT'); // Laravel method spoofing
  return apiCallFormData(`/produk/${id}`, 'POST', produkData, token);
};
export const deleteProduk = (id, token) => apiCall(`/produk/${id}`, 'DELETE', null, token);

// --- Kategori Produk APIs ---
export const getCategories = (token) => apiCall('/kategori-produk', 'GET', null, token);
export const getAllKategoriProduk = () => apiCall('/kategori-produk', 'GET');
export const getKategoriProdukById = (id) => apiCall(`/kategori-produk/${id}`, 'GET');
export const createKategoriProduk = (kategoriData, token) => apiCall('/kategori-produk', 'POST', kategoriData, token);
export const updateKategoriProduk = (id, kategoriData, token) => apiCall(`/kategori-produk/${id}`, 'PUT', kategoriData, token);
export const deleteKategoriProduk = (id, token) => apiCall(`/kategori-produk/${id}`, 'DELETE', null, token);

// --- Pesanan APIs ---
export const getAllPesanan = (token) => apiCall('/pesanan', 'GET', null, token);
export const getPesananById = (id, token) => apiCall(`/pesanan/${id}`, 'GET', null, token);
export const createPesanan = (pesananData, token) => apiCall('/pesanan', 'POST', pesananData, token);
export const updatePesanan = (id, pesananData, token) => apiCall(`/pesanan/${id}`, 'PUT', pesananData, token);
export const deletePesanan = (id, token) => apiCall(`/pesanan/${id}`, 'DELETE', null, token);

// --- Detail Pesanan APIs ---
export const getAllDetailPesanan = (token) => apiCall('/detail-pesanan', 'GET', null, token);
export const getDetailPesananById = (id, token) => apiCall(`/detail-pesanan/${id}`, 'GET', null, token);
// ganti signature agar memasukkan pesanan_id di path sesuai route backend
export const createDetailPesanan = (pesananId, detailData, token) =>apiCall(`/pesanan/${pesananId}/detail-pesanan`, 'POST', detailData, token);
export const updateDetailPesanan = (id, detailData, token) => apiCall(`/detail-pesanan/${id}`, 'PUT', detailData, token);
export const deleteDetailPesanan = (id, token) => apiCall(`/detail-pesanan/${id}`, 'DELETE', null, token);
// ...existing code...

// --- Faktur APIs ---
export const getAllFaktur = (token) => apiCall('/faktur', 'GET', null, token);
export const getFakturById = (id, token) => apiCall(`/faktur/${id}`, 'GET', null, token);
export const createFaktur = (fakturData, token) => apiCall('/faktur', 'POST', fakturData, token);
export const updateFaktur = (id, fakturData, token) => apiCall(`/faktur/${id}`, 'PUT', fakturData, token);
export const deleteFaktur = (id, token) => apiCall(`/faktur/${id}`, 'DELETE', null, token);

// --- Informasi Peternakan APIs ---
export const getInformasiPeternakan = () => apiCall('/informasi-peternakan', 'GET');
export const updateInformasiPeternakan = (data, token) => apiCall('/informasi-peternakan', 'PUT', data, token);
export const createInformasiPeternakan = (data, token) => apiCall('/informasi-peternakan', 'POST', data, token);

// --- Forgot & Reset Password ---
export const forgotPasswordAPI = (emailData) => apiCall('/forgot-password', 'POST', emailData);
export const resetPasswordAPI = (resetData) => apiCall('/reset-password', 'POST', resetData);