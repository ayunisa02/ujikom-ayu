import { Link } from "react-router-dom";

export default function Navbar({ user, handleLogout, setActivePage }) {
  if (!user) return null;

  const handleClick = (page) => {
    if (setActivePage) setActivePage(page);
  };

  return (
    <div
      style={{
        width: "220px",
        minHeight: "100vh",
        background: "linear-gradient(180deg, #a8d8ff, #d8efff)", // 💙 biru pastel full
        color: "#0a2b45", // biru gelap soft
        padding: "20px",
        position: "fixed",
        left: 0,
        top: 0,
        borderRadius: "0 15px 15px 0",
        display: "flex",
        flexDirection: "column",
        justifyContent: "space-between",
        boxShadow: "3px 0 8px rgba(0,0,0,0.15)",
      }}
    >
      <div>
        <h4 className="fw-bold mb-4" style={{ color: "#0a2b45" }}>
          🌊 Admin Panel 🐚
        </h4>

        <ul className="list-unstyled">
          {user.role === "admin" ? (
            <>
              <li className="mb-3">
                <button
                  className="btn btn-link p-0"
                  style={{ color: "#0a2b45" }}
                  onClick={() => handleClick("siswas")}
                >
                  👥 Siswa
                </button>
              </li>

              <li className="mb-3">
                <button
                  className="btn btn-link p-0"
                  style={{ color: "#0a2b45" }}
                  onClick={() => handleClick("users")}
                >
                  👤 User
                </button>
              </li>

              <li className="mb-3">
                <button
                  className="btn btn-link p-0"
                  style={{ color: "#0a2b45" }}
                  onClick={() => handleClick("kategoris")}
                >
                  🏷️ Kategori
                </button>
              </li>

              <li className="mb-3">
                <button
                  className="btn btn-link p-0"
                  style={{ color: "#0a2b45" }}
                  onClick={() => handleClick("bukus")}
                >
                  📚 Buku
                </button>
              </li>

              <li className="mb-3">
                <button
                  className="btn btn-link p-0"
                  style={{ color: "#0a2b45" }}
                  onClick={() => handleClick("peminjamans")}
                >
                  📝 Peminjaman
                </button>
              </li>

              <li className="mb-3">
                <button
                  className="btn btn-link p-0"
                  style={{ color: "#0a2b45" }}
                  onClick={() => handleClick("laporan")}
                >
                  📄 Laporan
                </button>
              </li>
            </>
          ) : (
            <>
              <li className="mb-3">
                <button
                  className="btn btn-link p-0"
                  style={{ color: "#0a2b45" }}
                  onClick={() => handleClick("home")}
                >
                  📝 Peminjaman
                </button>
              </li>

              <li className="mb-3">
                <button
                  className="btn btn-link p-0"
                  style={{ color: "#0a2b45" }}
                  onClick={() => handleClick("profil")}
                >
                  👤 Profil
                </button>
              </li>
            </>
          )}
        </ul>
      </div>

      <div>
        <hr style={{ borderColor: "rgba(0,0,0,0.2)" }} />

        <p style={{ color: "#0a2b45" }}>👋 Halo, {user.name}</p>

        <button
          onClick={handleLogout}
          className="btn btn-light btn-sm w-100"
          style={{
            borderRadius: "12px",
            fontWeight: "bold",
            color: "#0a2b45",
            backgroundColor: "#e0f2ff", // tombol biru muda
            border: "1px solid #b0d9f7",
          }}
        >
          Logout
        </button>
      </div>
    </div>
  );
}
