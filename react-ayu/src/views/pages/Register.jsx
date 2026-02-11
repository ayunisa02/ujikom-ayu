import { useState } from "react"; 
import { useNavigate } from "react-router-dom";
import api from "../../api/axios";

export default function Register() {
  const navigate = useNavigate();

  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [passwordConfirmation, setPasswordConfirmation] = useState("");
  const [error, setError] = useState("");

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError("");

    try {
      const response = await api.post("/register", {
        name,
        email,
        password,
        password_confirmation: passwordConfirmation,
      });

      alert("✅ " + response.data.message);
      navigate("/login");
    } catch (err) {
      if (err.response?.status === 422) {
        const messages = err.response.data.errors;
        setError(Object.values(messages).flat().join(" | "));
      } else {
        setError("Terjadi kesalahan, coba lagi nanti.");
      }
    }
  };

  return (
    <div
      className="vh-100 d-flex justify-content-center align-items-center"
      style={{
        background: "linear-gradient(135deg, #b6d8ff 0%, #d9ecff 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* background dekor */}
      <img
        src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
        alt="Books"
        style={{
          position: "absolute",
          top: "6%",
          left: "6%",
          width: "65px",
          opacity: 0.18,
          filter: "hue-rotate(180deg)",
          transform: "rotate(-15deg)",
        }}
      />
      <img
        src="https://cdn-icons-png.flaticon.com/512/29/29302.png"
        alt="Books"
        style={{
          position: "absolute",
          bottom: "12%",
          right: "6%",
          width: "85px",
          opacity: 0.18,
          filter: "hue-rotate(180deg)",
          transform: "rotate(10deg)",
        }}
      />

      <div
        className="card shadow-lg p-4 rounded-4"
        style={{
          maxWidth: "400px",
          width: "100%",
          backgroundColor: "#eef7ff",
          zIndex: 1,
        }}
      >
        <h3 className="text-center mb-4" style={{ color: "#2b4f74" }}>
          Register Akun Baru
        </h3>

        {error && (
          <div className="alert alert-danger text-center py-2">{error}</div>
        )}

        <form onSubmit={handleSubmit}>
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: "#2b4f74" }}>
              Nama Lengkap
            </label>
            <input
              type="text"
              className="form-control"
              placeholder="Masukkan nama lengkap"
              value={name}
              onChange={(e) => setName(e.target.value)}
              required
              style={{ backgroundColor: "#dff0ff", borderColor: "#7bb6e6" }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: "#2b4f74" }}>
              Email
            </label>
            <input
              type="email"
              className="form-control"
              placeholder="Masukkan email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              required
              style={{ backgroundColor: "#dff0ff", borderColor: "#7bb6e6" }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: "#2b4f74" }}>
              Password
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="Masukkan password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              required
              style={{ backgroundColor: "#dff0ff", borderColor: "#7bb6e6" }}
            />
          </div>

          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: "#2b4f74" }}>
              Konfirmasi Password
            </label>
            <input
              type="password"
              className="form-control"
              placeholder="Konfirmasi password"
              value={passwordConfirmation}
              onChange={(e) => setPasswordConfirmation(e.target.value)}
              required
              style={{ backgroundColor: "#dff0ff", borderColor: "#7bb6e6" }}
            />
          </div>

          <button
            type="submit"
            className="btn w-100 fw-semibold text-white rounded-3 shadow-sm"
            style={{
              backgroundColor: "#2b6cb0",
              padding: "0.6rem 1rem",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Daftar ✨
          </button>
        </form>

        <p className="text-center mt-3 mb-0" style={{ color: "#2b4f74" }}>
          Sudah punya akun?{" "}
          <a href="/login" className="fw-semibold" style={{ color: "#1e6bb8" }}>
            Login
          </a>
        </p>
      </div>
    </div>
  );
}
