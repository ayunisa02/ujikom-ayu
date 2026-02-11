import { Link, useNavigate, useLocation } from "react-router-dom";
import { useEffect, useState } from "react";
import AppRoutes from "./routes";
import axios from "axios";

export default function App() {
  const navigate = useNavigate();
  const location = useLocation();

  const [user, setUser] = useState(null);
  const token = localStorage.getItem("token");

  const hideNavbar =
    location.pathname === "/login" ||
    location.pathname === "/register" ||
    location.pathname === "/";

  useEffect(() => {
    if (!token) return;

    axios
      .get("http://127.0.0.1:8000/api/user", {
        headers: { Authorization: `Bearer ${token}` },
      })
      .then(async (res) => {
        const apiUser = res.data;

        let siswaNama = null;
        try {
          const siswaRes = await axios.get(
            `http://127.0.0.1:8000/api/siswas/email/${apiUser.email}`
          );
          siswaNama = siswaRes.data.nama;
        } catch {}

        setUser({
          ...apiUser,
          nama: siswaNama || apiUser.name,
        });
      })
      .catch(() => setUser(null));
  }, [token]);

  const handleLogout = async () => {
    try {
      await axios.post(
        "http://127.0.0.1:8000/api/logout",
        {},
        {
          headers: {
            Authorization: `Bearer ${token}`,
            "Content-Type": "application/json",
            Accept: "application/json",
          },
        }
      );

      localStorage.removeItem("token");
      localStorage.removeItem("user");
      setUser(null);
      navigate("/");
      window.location.reload();
    } catch {
      localStorage.clear();
      navigate("/");
      window.location.reload();
    }
  };

  return (
    <div
      style={{
        display: "flex",
        height: "100vh",
        overflow: "hidden",
      }}
    >
      {!hideNavbar && (
        <div
          style={{
            width: "250px",
            minHeight: "100vh",
            background: "linear-gradient(180deg, #a8d8ff, #d8efff)",
            padding: "20px",
            position: "fixed",
            top: 0,
            left: 0,
            overflowY: "auto",
            display: "flex",
            flexDirection: "column",
            justifyContent: "space-between",
            borderRight: "2px solid #8ac7ff",
          }}
        >
          <div>
            <h3
              className="fw-bold mb-4 text-center"
              style={{
                color: "#084b7c",
                letterSpacing: "1px",
              }}
            >
              <Link
                to="/"
                style={{
                  color: "#0d3b66",
                  textDecoration: "none",
                }}
              >
                Fadhilah's Library
              </Link>
            </h3>

            <ul className="list-unstyled">
              <li className="mb-3">
                <Link
                  to="/dashboard"
                  className="fw-semibold"
                  style={{ color: "#0d3b66", textDecoration: "none" }}
                >
                  🏠 Dashboard
                </Link>
              </li>

              {!user?.role || user.role !== "admin" ? (
                <>
                  <li className="mb-3">
                    <Link
                      to="/profil"
                      className="fw-semibold"
                      style={{ color: "#0d3b66", textDecoration: "none" }}
                    >
                      👤 Profil
                    </Link>
                  </li>

                  <li className="mb-3">
                    <a
                      href="#riwayat"
                      className="fw-semibold"
                      style={{
                        color: "#0d3b66",
                        textDecoration: "none",
                        cursor: "pointer",
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById("riwayat")
                          .scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      📄 Riwayat Peminjaman
                    </a>
                  </li>

                  <li className="mb-3">
                    <a
                      href="#katalog"
                      className="fw-semibold"
                      style={{
                        color: "#0d3b66",
                        textDecoration: "none",
                        cursor: "pointer",
                      }}
                      onClick={(e) => {
                        e.preventDefault();
                        document
                          .getElementById("katalog")
                          .scrollIntoView({ behavior: "smooth" });
                      }}
                    >
                      📚 Katalog Buku
                    </a>
                  </li>
                </>
              ) : null}

              {user && user.role === "admin" && (
                <>
                  <li className="mb-3">
                    <Link
                      to="/siswas"
                      className="fw-semibold"
                      style={{ color: "#0d3b66", textDecoration: "none" }}
                    >
                      👥 Kelola Siswa
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/bukus"
                      className="fw-semibold"
                      style={{ color: "#0d3b66", textDecoration: "none" }}
                    >
                      📚 Kelola Buku
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/kategoris"
                      className="fw-semibold"
                      style={{ color: "#0d3b66", textDecoration: "none" }}
                    >
                      🗂 Kelola Kategori
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/users"
                      className="fw-semibold"
                      style={{ color: "#0d3b66", textDecoration: "none" }}
                    >
                      👤 Kelola User
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/peminjamans"
                      className="fw-semibold"
                      style={{ color: "#0d3b66", textDecoration: "none" }}
                    >
                      📘 Kelola Peminjaman
                    </Link>
                  </li>

                  <li className="mb-3">
                    <Link
                      to="/laporan"
                      className="fw-semibold"
                      style={{ color: "#0d3b66", textDecoration: "none" }}
                    >
                      📊 Laporan
                    </Link>
                  </li>
                </>
              )}
            </ul>
          </div>

          <div className="text-center mb-3">
            <img
              src="https://cdn-icons-png.flaticon.com/512/3177/3177440.png"
              alt="avatar"
              style={{
                width: "45px",
                height: "45px",
                borderRadius: "50%",
                marginBottom: "6px",
                border: "2px solid #8ac7ff",
              }}
            />

            <p
              className="fw-semibold"
              style={{ color: "#084b7c", marginBottom: "8px" }}
            >
              {user ? user.nama : "User"}
            </p>

            <button
              onClick={handleLogout}
              className="btn w-100"
              style={{
                backgroundColor: "#0d6efd",
                color: "white",
                borderRadius: "10px",
                padding: "8px",
                fontWeight: "600",
                border: "1px solid #8ac7ff",
              }}
            >
              Logout
            </button>
          </div>
        </div>
      )}

      <div
        style={{
          marginLeft: hideNavbar ? 0 : "250px",
          height: "100vh",
          overflowY: "auto",
          padding: "20px",
          width: "100%",
          background: "#eaf6ff",
        }}
      >
        <AppRoutes />
      </div>
    </div>
  );
}
