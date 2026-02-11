import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");
  const [showPassword, setShowPassword] = useState(false);

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const res = await api.post("/login", { email, password });
      const user = res.data.user;
      const token = res.data.token;

      const role = user.email === "admin@gmail.com" ? "admin" : "siswa";

      localStorage.setItem("token", token);
      localStorage.setItem(
        "user",
        JSON.stringify({
          id: user.id,
          siswa_id: user.siswa_id,
          name: user.name,
          email: user.email,
          role,
        })
      );

      if (role === "admin") navigate("/dashboard");
      else navigate("/profil");
    } catch (err) {
      console.error(err);
      setError("Email atau password salah!");
    }
  };

  return (
    <div
      className="vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg, #cfe9ff 0%, #e6f4ff 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dekorasi Laut */}
      <div
        style={{
          position: "absolute",
          top: "6%",
          left: "5%",
          fontSize: "70px",
          opacity: 0.18,
          transform: "rotate(-10deg)",
        }}
      >
        
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "8%",
          right: "6%",
          fontSize: "85px",
          opacity: 0.18,
          transform: "rotate(12deg)",
        }}
      >
        ⭐
      </div>

      <div
        className="card shadow-lg p-4 rounded-4"
        style={{
          maxWidth: "400px",
          width: "100%",
          backgroundColor: "#f4fbff",
          zIndex: 1,
        }}
      >
        <h3 className="text-center mb-4" style={{ color: "#1f4e79" }}>
          Login Perpustakaan 🌊
        </h3>

        {error && (
          <div className="alert alert-danger text-center py-2">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label htmlFor="email" className="form-label fw-semibold">
              Email
            </label>
            <input
              type="email"
              id="email"
              className="form-control"
              placeholder="Masukkan email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
            />
          </div>

          <div className="mb-3">
            <label htmlFor="password" className="form-label fw-semibold">
              Password
            </label>
            <div className="input-group">
              <input
                type={showPassword ? "text" : "password"}
                id="password"
                className="form-control"
                placeholder="Masukkan password"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                required
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? "Hide" : "Show"}
              </button>
            </div>
          </div>

          <button
            type="submit"
            className="btn w-100 fw-semibold text-white rounded-3 shadow-sm"
            style={{
              backgroundColor: "#3a70a1",
              padding: "0.6rem 1rem",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) =>
              (e.currentTarget.style.transform = "scale(1.05)")
            }
            onMouseLeave={(e) =>
              (e.currentTarget.style.transform = "scale(1)")
            }
          >
            Login 🌊
          </button>
        </form>

        <p className="text-center mt-3 mb-0" style={{ color: "#3c617a" }}>
          Belum punya akun?{" "}
          <a href="/register" className="fw-semibold" style={{ color: "#3a70a1" }}>
            Daftar
          </a>
        </p>
      </div>
    </div>
  );
}
