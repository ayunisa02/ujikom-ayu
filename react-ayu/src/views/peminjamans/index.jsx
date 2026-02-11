import { useState, useEffect } from "react";
import { Link } from "react-router-dom";
import api from "../../api";
import Navbar from "../../components/Navbar";

export default function PeminjamanIndex() {
  const [peminjamans, setPeminjamans] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchData = async () => {
    try {
      const response = await api.get("/api/peminjamans");
      const data = response.data.data?.data || [];
      setPeminjamans(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Gagal memuat data:", error);
      setPeminjamans([]);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowConfirm(true);
  };

  const deleteData = async () => {
    if (!selectedId) return;
    try {
      await api.delete(`/api/peminjamans/${selectedId}`);
      setShowConfirm(false);
      fetchData();
    } catch (error) {
      console.error("Gagal menghapus data:", error);
    }
  };

  const handleAction = async (id, action) => {
    try {
      if (action === "approve") await api.patch(`/api/peminjamans/${id}/approve`);
      if (action === "reject") await api.patch(`/api/peminjamans/${id}/reject`);
      if (action === "return") await api.patch(`/api/peminjamans/${id}/return`);
      fetchData();
    } catch (err) {
      console.error("Gagal melakukan aksi:", err);
    }
  };

  const renderStatusBadge = (status) => {
    switch (status) {
      case "dipinjam":
        return <span className="badge bg-info text-dark">{status}</span>;
      case "kembali":
        return <span className="badge bg-success">{status}</span>;
      case "ditolak":
        return <span className="badge bg-danger">{status}</span>;
      case "pending":
        return <span className="badge bg-secondary">{status}</span>;
      default:
        return <span className="badge bg-secondary">{status}</span>;
    }
  };

  return (
    <>
      <Navbar />

      <div
        className="container py-5"
        style={{
          backgroundColor: "#d7ecff",
          minHeight: "100vh",
          borderRadius: "10px",
        }}
      >
        <div className="text-center mb-4">
          <h3
            className="fw-bold"
            style={{ color: "#1b4b72" }}
          >
            📘🌊 Data Peminjaman 🐬
          </h3>
          <hr
            style={{
              width: "100px",
              margin: "10px auto",
              borderTop: "3px solid #79b8f3",
            }}
          />
        </div>

        <div className="d-flex justify-content-end mb-3">
          <Link
            to="/peminjamans/create"
            className="btn btn-sm text-white shadow-sm"
            style={{
              backgroundColor: "#1b4b72",
              border: "none",
              borderRadius: "10px",
            }}
          >
            ➕ Tambah Peminjaman
          </Link>
        </div>

        <div
          className="card border-0 rounded shadow-sm"
          style={{ backgroundColor: "#f0f8ff" }}
        >
          <div className="card-body">
            <table className="table align-middle text-center">
              <thead style={{ backgroundColor: "#1b4b72", color: "white" }}>
                <tr>
                  <th>No</th>
                  <th>Nama Siswa</th>
                  <th>Judul Buku</th>
                  <th>Tgl Pinjam</th>
                  <th>Tgl Kembali</th>
                  <th>Status</th>
                  <th style={{ width: "25%" }}>Aksi</th>
                </tr>
              </thead>
              <tbody>
                {peminjamans.length > 0 ? (
                  peminjamans.map((item, index) => (
                    <tr key={item.id}>
                      <td>{index + 1}</td>
                      <td
                        className="fw-semibold"
                        style={{ color: "#1b4b72" }}
                      >
                        {item.siswa?.nama || "-"}
                      </td>
                      <td>{item.buku?.judul || "-"}</td>
                      <td>{item.tgl_peminjaman || "-"}</td>
                      <td>{item.tgl_kembali || "-"}</td>
                      <td>{renderStatusBadge(item.status)}</td>

                      <td>
                        {/* Action buttons */}
                        {item.status === "pending" && (
                          <div className="d-flex justify-content-center gap-2">
                            <button
                              className="btn btn-sm text-white"
                              style={{ backgroundColor: "#28a745" }}
                              onClick={() => handleAction(item.id, "approve")}
                            >
                              ✔️ Terima
                            </button>
                            <button
                              className="btn btn-sm text-white"
                              style={{ backgroundColor: "#dc3545" }}
                              onClick={() => handleAction(item.id, "reject")}
                            >
                              ❌ Tolak
                            </button>
                          </div>
                        )}

                        {item.status === "dipinjam" && (
                          <button
                            className="btn btn-sm text-white mt-1"
                            style={{ backgroundColor: "#0dcaf0" }}
                            onClick={() => handleAction(item.id, "return")}
                          >
                            📚 Dikembalikan
                          </button>
                        )}

                        {/* Edit & delete buttons */}
                        <div className="mt-2 d-flex justify-content-center gap-2">
                          <Link
                            to={`/peminjamans/edit/${item.id}`}
                            className="btn btn-sm text-white"
                            style={{ backgroundColor: "#0d6efd" }}
                          >
                            ✏️ Edit
                          </Link>
                          <button
                            className="btn btn-sm text-white"
                            style={{ backgroundColor: "#dc3545" }}
                            onClick={() => handleDeleteClick(item.id)}
                          >
                            🗑️ Hapus
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))
                ) : (
                  <tr>
                    <td colSpan="7" className="text-muted py-4">
                      Belum ada data peminjaman 🌊📘
                    </td>
                  </tr>
                )}
              </tbody>
            </table>
          </div>
        </div>

        {/* Popup Konfirmasi */}
        {showConfirm && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{ backgroundColor: "rgba(0,0,0,0.4)", zIndex: 1050 }}
          >
            <div
              className="bg-white p-4 rounded shadow text-center"
              style={{ width: "320px" }}
            >
              <h5 className="fw-bold mb-3 text-dark">Konfirmasi Hapus 🗑️</h5>
              <p className="text-secondary mb-4">
                Yakin ingin menghapus peminjaman ini?
              </p>

              <div className="d-flex justify-content-center gap-3">
                <button
                  className="btn btn-sm text-white"
                  style={{ backgroundColor: "#6c757d" }}
                  onClick={() => setShowConfirm(false)}
                >
                  Batal
                </button>
                <button
                  className="btn btn-sm text-white"
                  style={{ backgroundColor: "#dc3545" }}
                  onClick={deleteData}
                >
                  Ya, Hapus
                </button>
              </div>
            </div>
          </div>
        )}
      </div>
    </>
  );
}
