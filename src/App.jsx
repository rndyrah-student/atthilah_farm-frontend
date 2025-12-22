import React, { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  Navigate,
} from "react-router-dom";
import Login from "./components/auth/Login";
import Register from "./components/auth/Register";
import AdminDashboard from "./components/admin/AdminDashboard";
import Pesanan from "./components/admin/Pesanan";
import Produk from "./components/admin/Produk";
import Kategori from "./components/admin/Kategori";
import Pelanggan from "./components/admin/Pelanggan";
import ProductCatalog from "./components/customer/ProductCatalog";
import LandingPage from "./components/customer/LandingPage";
import Orders from "./components/customer/Orders";
import CartPage from "./components/customer/CartPage";
import CustomerNavbar from "./components/customer/CustomerNavbar";
import CheckoutPage from "./components/customer/CheckoutPage";
import toast from "react-hot-toast";
import { Toaster } from "react-hot-toast";
import "./App.css";

console.log("App loaded", { pathname: window.location.pathname });

function App() {
  const [user, setUser] = useState(null);
  const [token, setToken] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const navigate = useNavigate();

  useEffect(() => {
    const savedToken = localStorage.getItem("token");
    const savedUser = localStorage.getItem("user");

    let validUser = null;
    let validToken = null;

    try {
      if (savedUser) {
        const parsed = JSON.parse(savedUser);
        if (parsed && typeof parsed === "object") validUser = parsed;
      }
    } catch (e) {
      console.error("Invalid user JSON");
    }

    if (savedToken && savedToken !== "undefined" && savedToken !== "null") {
      validToken = savedToken;
    }

    if (validToken && validUser) {
      setToken(validToken);
      setUser(validUser);
    }

    setIsLoading(false);

    console.log("App:init", { validToken, validUser });
  }, []);

  const handleLogin = (userData, tokenData) => {
    setUser(userData);
    setToken(tokenData);
    localStorage.setItem("token", tokenData);
    localStorage.setItem("user", JSON.stringify(userData));
  };

  const handleLogout = () => {
    setUser(null);
    setToken(null);
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    toast.success("Logout berhasil 👋");
    navigate("/", { replace: true });
  };

  const getDefaultRoute = () => {
    if (!token) return "/login";
    if (user?.role === "Admin") return "/admin";
    if (user?.role === "Pelanggan") return "/catalog";
    return "/login";
  };

  const hideNavbarRoutes = ["/login", "/register", "/admin"];

  const hideNavbar = hideNavbarRoutes.some((path) =>
    location.pathname.startsWith(path)
  );

  if (isLoading) {
    return (
      <div className="flex items-center justify-center h-screen">
        Loading...
      </div>
    );
  }

  // TEMP: debug route component
  const DebugPage = () => (
    <div style={{ padding: 20 }}>
      <h2>DEBUG PAGE</h2>
      <pre>
        {JSON.stringify(
          { user, token, isLoading, defaultRoute: getDefaultRoute() },
          null,
          2
        )}
      </pre>
      <p>
        <a href="/login">/login</a> | <a href="/catalog">/catalog</a> |{" "}
        <a href="/admin">/admin</a> | <a href="/">/</a>
      </p>
    </div>
  );

  return (
    <>
      <Toaster position="top-right" />
      {!hideNavbar && <CustomerNavbar onLogout={handleLogout} />}
      <Routes>
        {/* Public Routes */}
        <Route path="/" element={<LandingPage />} />
        <Route
          path="/catalog"
          element={
            <ProductCatalog user={user} token={token} onLogout={handleLogout} />
          }
        />
        <Route
          path="/login"
          element={
            token ? (
              <Navigate to={getDefaultRoute()} replace />
            ) : (
              <Login onLogin={handleLogin} onSwitchToRegister={() => {}} />
            )
          }
        />
        <Route
          path="/register"
          element={
            token ? (
              <Navigate to={getDefaultRoute()} replace />
            ) : (
              <Register onLogin={handleLogin} onSwitchToLogin={() => {}} />
            )
          }
        />
        {/* Admin Routes */}
        <Route
          path="/admin"
          element={
            user?.role === "Admin" ? (
              <AdminDashboard
                user={user}
                token={token}
                onLogout={handleLogout}
              />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/admin/pesanan"
          element={
            user?.role === "Admin" ? (
              <Pesanan user={user} token={token} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/admin/produk"
          element={
            user?.role === "Admin" ? (
              <Produk user={user} token={token} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/admin/kategori"
          element={
            user?.role === "Admin" ? (
              <Kategori user={user} token={token} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        <Route
          path="/admin/pelanggan"
          element={
            user?.role === "Admin" ? (
              <Pelanggan user={user} token={token} onLogout={handleLogout} />
            ) : (
              <Navigate to="/login" replace />
            )
          }
        />
        
        {/* Customer Routes */}
        <Route
          path="/orders"
          element={
            user?.role === "Pelanggan" ? (
              <Orders user={user} token={token} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/cart"
          element={
            user?.role === "Pelanggan" ? (
              <CartPage user={user} token={token} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        <Route
          path="/checkout"
          element={
            user?.role === "Pelanggan" ? (
              <CheckoutPage user={user} token={token} onLogout={handleLogout} />
            ) : (
              <Navigate to="/" replace />
            )
          }
        />
        {/* Debug Route */}
        <Route path="/__debug" element={<DebugPage />} />
        {/* Default Route */}
        <Route path="/" element={<Navigate to={getDefaultRoute()} replace />} />
        <Route path="*" element={<Navigate to={getDefaultRoute()} replace />} />
      </Routes>
    </>
  );
}

export default App;
