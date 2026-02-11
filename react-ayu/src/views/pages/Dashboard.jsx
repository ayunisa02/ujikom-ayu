import { useEffect, useState } from "react";
import { useNavigate } from "react-router-dom";
import axios from "axios";

export default function Dashboard() {
  const navigate = useNavigate();
  const token = localStorage.getItem("token");

  const [user, setUser] = useState(null);
  const [loadingUser, setLoadingUser] = useState(true);

  const [bukus, setBukus] = useState([]);
  const [peminjamans, setPeminjamans] = useState([]);
  const [allPeminjaman, setAllPeminjaman] = useState([]);
  const [allSiswas, setAllSiswas] = useState([]);
  const [kategoris, setKategoris] = useState([]);

  const [error, setError] = useState("");
  const [success, setSuccess] = useState("");
  const [search, setSearch] = useState("");

  const filteredBukus = bukus.filter(
    (b) =>
      b.judul.toLowerCase().includes(search.toLowerCase()) ||
      b.pengarang.toLowerCase().includes(search.toLowerCase())
  );

  const api = axios.create({
    baseURL: "http://127.0.0.1:8000/api",
    headers: { Authorization: `Bearer ${token}` },
  });

  useEffect(() => {
    const userData = JSON.parse(localStorage.getItem("user") || "{}");
    if (!userData?.role) {
      navigate("/login", { replace: true });
      return;
    }
    setUser(userData);
    setLoadingUser(false);
  }, [navigate]);

  useEffect(() => {
    if (!user) return;

    const loadData = async () => {
      if (user.role === "siswa") {
        try {
          const resSiswa = await api.get(`/siswas/email/${user.email}`);
          const siswaData = resSiswa.data;
          setUser((prev) => ({ ...prev, siswa_id: siswaData.id }));
        } catch (err) {
          console.error(err.response?.data || err.message);
          setError("Gagal mengambil data siswa.");
        }
      }

      await getBuku();

      if (user.role === "siswa") {
        await getPeminjaman();
      }

      if (user.role === "admin") {
        await getAllPeminjaman();
        await getAllSiswa();
        await getKategori();
      }
    };

    loadData();
  }, [user?.email]);

  const getBuku = async () => {
    try {
      const res = await api.get("/bukus");
      let dataArray = res.data.data?.data || res.data.data || [];

      const fixed = dataArray.map((b) => ({
        ...b,
        image: b?.image
          ? b.image.startsWith("http")
            ? b.image
            : `http://127.0.0.1:8000/storage/bukus/${b.image}`
          : null,
      }));

      setBukus(fixed);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const getPeminjaman = async () => {
    if (!user?.siswa_id) return;

    try {
      const res = await api.get(`/peminjamans/siswa/${user.siswa_id}`);
      const dataArray = res.data.data || [];

      const fixed = dataArray.map((p) => ({
        ...p,
        buku: p?.buku
          ? {
              ...p.buku,
              image: p.buku?.image
                ? p.buku.image.startsWith("http")
                  ? p.buku.image
                  : `http://127.0.0.1:8000/storage/bukus/${p.buku.image}`
                : null,
            }
          : null,
      }));

      setPeminjamans(fixed);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const getAllPeminjaman = async () => {
    try {
      const res = await api.get("/peminjamans");
      setAllPeminjaman(res.data.data?.data || []);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const getAllSiswa = async () => {
    try {
      const res = await api.get("/siswas");
      setAllSiswas(res.data.data?.data || []);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const getKategori = async () => {
    try {
      const res = await api.get("/kategoris");
      setKategoris(res.data.data?.data || []);
    } catch (err) {
      console.error(err.response?.data || err.message);
    }
  };

  const handlePinjam = async (buku) => {
    if (buku.stok === 0) return alert("Stok buku habis!");

    const sudahPinjam = peminjamans.some(
      (p) =>
        p.buku?.id === buku.id &&
        (p.status === "pending" || p.status === "dipinjam")
    );
    if (sudahPinjam) return alert("Anda sudah memiliki peminjaman aktif untuk buku ini.");

    if (!user.siswa_id) {
      setError("Data siswa belum tersedia.");
      return;
    }

    if (!window.confirm(`Yakin ingin meminjam "${buku.judul}"?`)) return;

    try {
      await api.post("/peminjamans", {
        siswa_id: user.siswa_id,
        buku_id: buku.id,
        tgl_peminjaman: new Date().toISOString().split("T")[0],
        status: "pending",
      });

      setBukus((prev) =>
        prev.map((item) =>
          item.id === buku.id ? { ...item, stok: item.stok - 1 } : item
        )
      );

      await getPeminjaman();
      setSuccess("Pengajuan peminjaman berhasil, menunggu persetujuan admin.");
      setError("");
    } catch (err) {
      console.error(err.response?.data || err.message);
      const msg = err.response?.data?.message || "Gagal meminjam buku.";
      setError(msg);
      setSuccess("");
    }
  };

  const handleCancelPending = async (peminjamanId) => {
    if (!window.confirm("Yakin ingin membatalkan peminjaman ini?")) return;

    try {
      await api.delete(`/peminjamans/${peminjamanId}`);
      await getPeminjaman();
      setSuccess("Peminjaman berhasil dibatalkan.");
      setError("");
    } catch (err) {
      console.error(err.response?.data || err.message);
      setError("Gagal membatalkan peminjaman.");
      setSuccess("");
    }
  };

  if (loadingUser)
    return (
      <div className="text-center mt-5">
        <h5>Sedang memuat...</h5>
      </div>
    );

  // ========= THEME WARNA BARU =========
  const colors = {
    background: "linear-gradient(135deg, #AEDBFF 0%, #D7EEFF 100%)",
    card: "#E9F6FF",
    text: "#2E4A68",
    button: "#4F89C6",
    buttonDisabled: "#9BBFD6",
    peminjamanCard: "#D7EEFF",
  };

  return (
    <div className="min-vh-100 py-5" style={{ background: colors.background }}>
      <div className="container-fluid px-3 px-md-5">
        {error && <div className="alert alert-danger text-center shadow-sm">{error}</div>}
        {success && <div className="alert alert-success text-center shadow-sm">{success}</div>}

        <div className="mb-4 p-4 rounded shadow-sm text-center"
             style={{ backgroundColor: colors.card, color: colors.text }}>
          {user.role === "admin" ? (
            <>
              <h4 className="fw-bold">Selamat datang, Admin! 👋</h4>
              <p className="mb-0">Senang melihatmu kembali di dashboard perpustakaan.</p>
            </>
          ) : (
            <>
              <h4 className="fw-bold">Halo, {user.nama || "Siswa"}! 🌟</h4>
              <p className="mb-0">Selamat datang di perpustakaan digital!</p>
            </>
          )}
        </div>

        {user.role === "siswa" && (
          <>
            {/* Katalog */}
            <div id="katalog" className="card border-0 shadow mb-4 p-3"
                 style={{ backgroundColor: colors.card, borderRadius: "18px" }}>
              <h3 className="fw-bold text-center" style={{ color: colors.text }}>
                📚 Katalog Buku
              </h3>

              <div className="mb-4 text-center">
                <input
                  type="text"
                  className="form-control w-100 w-md-50 mx-auto"
                  placeholder="🔍 Cari buku..."
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>

              <div className="row">
                {filteredBukus.length > 0 ? (
                  filteredBukus.map((buku) => {
                    const sudahPinjam = peminjamans.some(
                      (p) =>
                        p.buku?.id === buku.id &&
                        (p.status === "pending" || p.status === "dipinjam")
                    );

                    return (
                      <div key={buku.id} className="col-12 col-sm-6 col-md-4 col-lg-3 mb-4">
                        <div className="card h-100 shadow-sm border-0" style={{ backgroundColor: colors.card }}>
                          {buku.image && (
                            <img
                              src={buku.image}
                              className="card-img-top"
                              style={{
                                height: "180px",
                                objectFit: "cover",
                                borderTopLeftRadius: "16px",
                                borderTopRightRadius: "16px"
                              }}
                            />
                          )}

                          <div className="card-body text-center">
                            <h5 className="fw-bold" style={{ color: colors.text }}>{buku.judul}</h5>
                            <p className="mb-2"><strong>Pengarang:</strong> {buku.pengarang}</p>
                            <p className="mb-2"><strong>Penerbit:</strong> {buku.penerbit}</p>
                            <p className="mb-2"><strong>Stok:</strong> {buku.stok}</p>

                            <button
                              onClick={() => handlePinjam(buku)}
                              disabled={buku.stok === 0 || sudahPinjam}
                              className="btn w-100"
                              style={{
                                backgroundColor:
                                  buku.stok === 0 || sudahPinjam
                                    ? colors.buttonDisabled
                                    : colors.button,
                                color: "white",
                                borderRadius: "10px",
                              }}
                            >
                              {sudahPinjam
                                ? "✅ Sudah Dipinjam"
                                : buku.stok > 0
                                ? "📥 Pinjam"
                                : "❌ Habis"}
                            </button>
                          </div>
                        </div>
                      </div>
                    );
                  })
                ) : (
                  <p className="text-center text-muted">Tidak ada buku ditemukan.</p>
                )}
              </div>
            </div>

            {/* Riwayat */}
            <div className="card border-0 rounded shadow-sm mb-5"
                 style={{ backgroundColor: colors.card }}>
              <div className="card-body">
                <h3 className="fw-bold text-center mb-3" style={{ color: colors.text }}>
                  📖 Riwayat Peminjaman
                </h3>

                <table className="table align-middle text-center">
                  <thead style={{ backgroundColor: "#4F89C6", color: "white" }}>
                    <tr>
                      <th>No</th>
                      <th>Judul Buku</th>
                      <th>Tanggal Pinjam</th>
                      <th>Tanggal Kembali</th>
                      <th>Status</th>
                      <th>Aksi</th>
                    </tr>
                  </thead>

                  <tbody>
                    {peminjamans.length > 0 ? (
                      peminjamans.map((p, index) => (
                        <tr key={p.id}>
                          <td>{index + 1}</td>
                          <td>{p?.buku?.judul || "-"}</td>
                          <td>{p.tgl_peminjaman}</td>
                          <td>{p.tgl_kembali ?? "-"}</td>
                          <td>
                            <span
                              className={`badge ${
                                p.status === "dipinjam"
                                  ? "bg-warning text-dark"
                                  : p.status === "kembali"
                                  ? "bg-success"
                                  : "bg-secondary"
                              }`}
                            >
                              {p.status}
                            </span>
                          </td>

                          <td>
                            {p.status === "pending" && (
                              <button
                                onClick={() => handleCancelPending(p.id)}
                                className="btn btn-sm btn-danger"
                              >
                                ❌ Batalkan
                              </button>
                            )}
                          </td>
                        </tr>
                      ))
                    ) : (
                      <tr>
                        <td colSpan="6" className="text-muted py-4">
                          Belum ada peminjaman.
                        </td>
                      </tr>
                    )}
                  </tbody>
                </table>
              </div>
            </div>
          </>
        )}

        {user.role === "admin" && (
          <>
            {/* Statistik Admin */}
            <div className="row mb-4">
              {[
                { label: "📚 Total Buku", value: bukus.length },
                { label: "👥 Total Siswa", value: allSiswas.length },
                { label: "📖 Peminjaman", value: allPeminjaman.length },
                { label: "🗂 Kategori", value: kategoris.length },
              ].map((item, idx) => (
                <div key={idx} className="col-12 col-sm-6 col-md-3 mb-3">
                  <div
                    className="card shadow-sm p-3 text-center"
                    style={{
                      borderRadius: "16px",
                      backgroundColor: colors.card,
                      color: colors.text,
                    }}
                  >
                    <h5 className="fw-bold">{item.label}</h5>
                    <h2>{item.value}</h2>
                  </div>
                </div>
              ))}
            </div>

            {/* Buku & Peminjaman Terbaru */}
            <div className="row">
              <div className="col-12 col-md-6 mb-4">
                <div
                  className="card shadow-sm p-3"
                  style={{
                    borderRadius: "16px",
                    backgroundColor: colors.card,
                  }}
                >
                  <h5 className="fw-bold mb-3" style={{ color: colors.text }}>
                    📘 Buku Terbaru
                  </h5>

                  {bukus.slice(0, 3).map((b) => (
                    <div key={b.id} className="d-flex align-items-center mb-3">
                      <img
                        src={b?.image}
                        style={{
                          width: "60px",
                          height: "60px",
                          borderRadius: "10px",
                          objectFit: "cover",
                        }}
                      />

                      <div className="ms-3">
                        <h6 className="fw-bold mb-1" style={{ color: colors.text }}>
                          {b.judul}
                        </h6>
                        <small>{b.pengarang}</small>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              <div className="col-12 col-md-6 mb-4">
                <div
                  className="card shadow-sm p-3"
                  style={{
                    borderRadius: "16px",
                    backgroundColor: colors.card,
                  }}
                >
                  <h5 className="fw-bold mb-3" style={{ color: colors.text }}>
                    📖 Peminjaman Terbaru
                  </h5>

                  {allPeminjaman.slice(0, 3).map((p) => (
                    <div
                      key={p.id}
                      className="p-3 mb-2"
                      style={{
                        background: colors.peminjamanCard,
                        borderRadius: "12px",
                        color: colors.text,
                      }}
                    >
                      <h6 className="fw-bold">
                        {p.buku?.judul || "Buku tidak tersedia"}
                      </h6>
                      <small>Siswa: {p.siswa?.nama}</small>
                      <br />
                      <small>Status: {p.status}</small>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          </>
        )}
      </div>
    </div>
  );
}
