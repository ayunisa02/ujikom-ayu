import { useNavigate } from "react-router-dom";

export default function Home() {
  const navigate = useNavigate();

  const handleLogin = () => {
    navigate("/login");
  };

  const handleRegister = () => {
    navigate("/register");
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{
        background: "linear-gradient(135deg, #cfe9ff 0%, #e6f4ff 100%)",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dekorasi kerang & bintang laut */}
      <div
        style={{
          position: "absolute",
          top: "8%",
          left: "6%",
          fontSize: "90px",
          opacity: 0.18,
          transform: "rotate(-15deg)",
        }}
      >
        🐚
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "12%",
          right: "10%",
          fontSize: "110px",
          opacity: 0.18,
          transform: "rotate(12deg)",
        }}
      >
        ⭐
      </div>

      <div
        className="card shadow-lg border-0 rounded-4 p-5 text-center"
        style={{ backgroundColor: "#f4fbff", maxWidth: "700px", zIndex: 1 }}
      >
        <h1 className="display-5 fw-bold mb-4" style={{ color: "#1f4e79" }}>
          Selamat Datang di Fadhilah's Library
        </h1>
        <p className="fs-5 mb-4" style={{ color: "#3c617a" }}>
          Temukan, pinjam, dan baca berbagai koleksi buku favoritmu secara
          online. Sistem ini memudahkan siswa dan admin dalam mengelola data
          buku dan peminjaman dengan cepat dan efisien.
        </p>

        <div className="d-flex justify-content-center gap-3 mt-3">
          <button
            onClick={handleLogin}
            className="btn fw-semibold text-white rounded-3 shadow-sm"
            style={{
              backgroundColor: "#3a70a1",
              padding: "0.6rem 2rem",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Login 📖
          </button>

          <button
            onClick={handleRegister}
            className="btn fw-semibold text-white rounded-3 shadow-sm"
            style={{
              backgroundColor: "#5b8db8",
              padding: "0.6rem 2rem",
              transition: "transform 0.2s",
            }}
            onMouseEnter={(e) => (e.currentTarget.style.transform = "scale(1.05)")}
            onMouseLeave={(e) => (e.currentTarget.style.transform = "scale(1)")}
          >
            Daftar Akun ✏️
          </button>
        </div>
      </div>
    </div>
  );
}
