import { useState } from "react";
import { loginAPI, registerAPI } from "../../api/apiService";
import toast from "react-hot-toast";

const AuthModal = ({ mode, setMode, onClose }) => {
  const [loginForm, setLoginForm] = useState({
    email: "",
    password: "",
  });

  const [registerForm, setRegisterForm] = useState({
    username: "",
    email: "",
    password: "",
    nama_lengkap: "",
    no_telepon: "",
    alamat: "",
  });

  const [error, setError] = useState("");
  const [loading, setLoading] = useState(false);

  // 🔐 LOGIN (USER ONLY)
  const handleLogin = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      const res = await loginAPI(loginForm);

      // 🚫 BLOK ADMIN
      if (res.user.role === "admin") {
        toast.error("Akun admin tidak bisa login dari sini");
        setLoading(false);
        return;
      }

      localStorage.setItem("token", res.token);
      localStorage.setItem("user", JSON.stringify(res.user));

      toast.success("Login berhasil! Selamat datang 🌱");

      // ⏳ biarkan toast terlihat
      setTimeout(() => {
        onClose();
        window.location.href = "/catalog"; // redirect user
      }, 1000);
    } catch (err) {
      toast.error(err.message || "Login gagal");
    } finally {
      setLoading(false);
    }
  };

  // 📝 REGISTER (USER ONLY)
  const handleRegister = async (e) => {
    e.preventDefault();
    setError("");
    setLoading(true);

    try {
      await registerAPI(registerForm);

      toast.success("Registrasi berhasil! Silakan login 🌱");

      setTimeout(() => {
        setMode("login");
      }, 1000);
    } catch (err) {
      toast.error(err.message || "Registrasi gagal");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/40 flex items-center justify-center">
      <div className="bg-white w-full max-w-md rounded-2xl shadow-xl p-6 relative animate-fadeIn">
        <button
          onClick={onClose}
          className="absolute top-3 right-3 text-gray-400 hover:text-gray-600"
        >
          ✕
        </button>

        <h2 className="text-2xl font-bold text-green-700 mb-4">
          {mode === "login" ? "Masuk Akun" : "Daftar Akun"}
        </h2>

        {error && (
          <div className="mb-4 p-3 bg-red-50 text-red-700 rounded">{error}</div>
        )}

        {/* LOGIN */}
        {mode === "login" && (
          <form onSubmit={handleLogin} className="space-y-4">
            <input
              type="email"
              placeholder="Email"
              required
              onChange={(e) =>
                setLoginForm({ ...loginForm, email: e.target.value })
              }
              className="w-full border rounded-lg px-4 py-2"
            />
            <input
              type="password"
              placeholder="Password"
              required
              onChange={(e) =>
                setLoginForm({ ...loginForm, password: e.target.value })
              }
              className="w-full border rounded-lg px-4 py-2"
            />
            <button
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              {loading ? "Memproses..." : "Masuk"}
            </button>
          </form>
        )}

        {/* REGISTER */}
        {/* REGISTER */}
        {mode === "register" && (
          <form onSubmit={handleRegister} className="space-y-3">
            {[
              "username",
              "email",
              "password",
              "password_confirmation", // ✅ tambahkan ini
              "nama_lengkap",
              "no_telepon",
              "alamat",
            ].map((field) => (
              <input
                key={field}
                required
                type={field.includes("password") ? "password" : "text"} // handle both password fields
                placeholder={
                  field === "password"
                    ? "Password"
                    : field === "password_confirmation"
                    ? "Konfirmasi Password"
                    : field.replace("_", " ").toUpperCase()
                }
                onChange={(e) =>
                  setRegisterForm({
                    ...registerForm,
                    [field]: e.target.value,
                  })
                }
                className="w-full border rounded-lg px-4 py-2"
              />
            ))}

            <button
              disabled={loading}
              className="w-full bg-green-600 text-white py-2 rounded-lg hover:bg-green-700"
            >
              {loading ? "Memproses..." : "Daftar"}
            </button>
          </form>
        )}

        <p className="mt-4 text-sm text-center">
          {mode === "login" ? (
            <>
              Belum punya akun?{" "}
              <button
                onClick={() => setMode("register")}
                className="text-green-600 font-semibold"
              >
                Daftar
              </button>
            </>
          ) : (
            <>
              Sudah punya akun?{" "}
              <button
                onClick={() => setMode("login")}
                className="text-green-600 font-semibold"
              >
                Masuk
              </button>
            </>
          )}
        </p>
      </div>
    </div>
  );
};

export default AuthModal;
