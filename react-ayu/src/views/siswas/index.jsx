import { useState, useEffect } from "react";
import api from "../../api";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function SiswaIndex() {
  const [siswas, setSiswas] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchDataSiswas = async () => {
    try {
      const response = await api.get("/api/siswas");
      const data = response.data?.data?.data || [];
      setSiswas(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Gagal fetch data:", error);
      setSiswas([]);
    }
  };

  useEffect(() => {
    fetchDataSiswas();
  }, []);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowConfirm(true);
  };

  const deleteSiswa = async () => {
    if (!selectedId) return;
    try {
      await api.delete(`/api/siswas/${selectedId}`);
      setShowConfirm(false);
      fetchDataSiswas();
    } catch (error) {
      console.error("Gagal menghapus siswa:", error);
    }
  };

  return (
    <>
      <Navbar />

      {/* 🎨 FULL BACKGROUND SAMA SEPERTI LAPORAN & USER */}
      <div
        style={{
          minHeight: "100vh",
          width: "100%",
          backgroundColor: "#fff7ed",
          paddingTop: "50px",
        }}
      >
        <div className="container py-4">

          <div className="text-center mb-4">
            <h3 className="fw-bold" style={{ color: "#5c4033" }}>
              👩‍🎓 Data Siswa
            </h3>
            <hr
              style={{
                width: "80px",
                margin: "10px auto",
                borderTop: "3px solid #b08968",
              }}
            />
          </div>

          <div className="d-flex justify-content-end mb-3">
            <Link
              to="/siswas/create"
              className="btn btn-sm text-white shadow-sm"
              style={{ backgroundColor: "#b08968", border: "none" }}
            >
              ➕ Tambah Siswa
            </Link>
          </div>

          {/* 📦 CARD SAMA WARNANYA: #e6d5c3 */}
          <div
            className="card border-0 rounded shadow-sm"
            style={{ backgroundColor: "#e6d5c3" }}
          >
            <div className="card-body">
              <table className="table align-middle text-center">
                <thead style={{ backgroundColor: "#5c4033", color: "white" }}>
                  <tr>
                    <th>Nama</th>
                    <th>NIS</th>
                    <th>Kelas</th>
                    <th>Alamat</th>
                    <th>No HP</th>
                    <th>Email</th>
                    <th>Tempat Lahir</th>
                    <th>Tanggal Lahir</th>
                    <th style={{ width: "15%" }}>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {siswas.length > 0 ? (
                    siswas.map((siswa, index) => (
                      <tr key={index}>
                        <td className="fw-semibold" style={{ color: "#5c4033" }}>
                          {siswa.nama}
                        </td>
                        <td style={{ color: "#5c4033" }}>{siswa.nis}</td>
                        <td style={{ color: "#5c4033" }}>{siswa.kelas}</td>
                        <td style={{ color: "#5c4033" }}>{siswa.alamat}</td>
                        <td style={{ color: "#5c4033" }}>{siswa.no_hp}</td>
                        <td style={{ color: "#5c4033" }}>{siswa.email}</td>
                        <td style={{ color: "#5c4033" }}>{siswa.tempat_lahir}</td>
                        <td style={{ color: "#5c4033" }}>{siswa.tgl_lahir}</td>

                        <td>
                          <Link
                            to={`/siswas/edit/${siswa.id}`}
                            className="btn btn-sm me-2 text-white"
                            style={{
                              backgroundColor: "#a67b5b",
                              border: "none",
                            }}
                          >
                            ✏️ Edit
                          </Link>

                          <button
                            onClick={() => handleDeleteClick(siswa.id)}
                            className="btn btn-sm text-white"
                            style={{
                              backgroundColor: "#d9534f",
                              border: "none",
                            }}
                          >
                            🗑️ Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="9" className="text-muted py-4">
                        Belum ada data siswa 👩‍🎓
                      </td>
                    </tr>
                  )}
                </tbody>

              </table>
            </div>
          </div>

          {/* POPUP KONFIRMASI */}
          {showConfirm && (
            <div
              className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
              style={{
                backgroundColor: "rgba(0,0,0,0.4)",
                zIndex: 1050,
              }}
            >
              <div
                className="bg-white p-4 rounded shadow text-center"
                style={{ width: "320px" }}
              >
                <h5 className="fw-bold mb-3 text-dark">Konfirmasi Hapus</h5>
                <p className="text-secondary mb-4">
                  Yakin ingin menghapus data siswa ini?
                </p>

                <div className="d-flex justify-content-center gap-3">
                  <button
                    className="btn btn-sm text-white"
                    style={{
                      backgroundColor: "#6c757d",
                      border: "none",
                    }}
                    onClick={() => setShowConfirm(false)}
                  >
                    Batal
                  </button>

                  <button
                    className="btn btn-sm text-white"
                    style={{
                      backgroundColor: "#d9534f",
                      border: "none",
                    }}
                    onClick={deleteSiswa}
                  >
                    Ya, Hapus
                  </button>
                </div>

              </div>
            </div>
          )}

        </div>
      </div>
    </>
  );
}
