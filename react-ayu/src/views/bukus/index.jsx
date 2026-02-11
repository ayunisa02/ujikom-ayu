// import hooks
import { useState, useEffect } from "react";

// import api
import api from "../../api";

// import Link
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function BukuIndex() {
  const [bukus, setBukus] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);

  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchDataBukus = async () => {
    try {
      setLoading(true);
      const response = await api.get("/api/bukus");
      setBukus(response.data.data);
    } catch (error) {
      console.error(error);
      setError("Gagal memuat data buku.");
    } finally {
      setLoading(false);
    }
  };

  const handleShowConfirm = (id) => {
    setSelectedId(id);
    setShowConfirm(true);
  };

  const deleteBuku = async () => {
    try {
      await api.delete(`/api/bukus/${selectedId}`);
      setShowConfirm(false);
      fetchDataBukus();
    } catch (error) {
      console.error(error);
      alert("Gagal menghapus buku!");
    }
  };

  useEffect(() => {
    fetchDataBukus();
  }, []);

  if (loading) {
    return (
      <div className="text-center mt-5">
        <div className="spinner-border text-primary" role="status"></div>
        <p className="mt-3">Memuat data buku...</p>
      </div>
    );
  }

  if (error) {
    return <div className="alert alert-danger text-center mt-5">{error}</div>;
  }

  return (
    <>
      <Navbar />

      <div
        style={{
          backgroundColor: "#fff7ed",
          minHeight: "100vh",
          paddingTop: "40px",
        }}
      >
        <div className="container">
          {/* HEADER */}
          <div className="d-flex justify-content-between align-items-center mb-4">
            <h3 className="fw-bold" style={{ color: "#5c4033" }}>
              📚 Daftar Buku
            </h3>

            <Link
              to="/bukus/create"
              className="btn text-white shadow-sm"
              style={{ backgroundColor: "#b08968", border: "none" }}
            >
              ➕ Tambah Buku
            </Link>
          </div>

          {/* GRID BUKU (SMALL / MINI) */}
          <div className="row">
            {bukus.length > 0 ? (
              bukus.map((buku, index) => (
                <div key={index} className="col-6 col-md-3 mb-3">
                  <div
                    className="card shadow-sm h-100 overflow-hidden"
                    style={{
                      backgroundColor: "#e6d5c3",
                      border: "none",
                      transform: "scale(0.95)",
                    }}
                  >
                    {buku.image && (
                      <img
                        src={buku.image}
                        alt={buku.judul}
                        className="card-img-top"
                        style={{
                          height: "220px",
                          objectFit: "cover",
                          width: "100%",
                        }}
                      />
                    )}

                    <div
                      className="card-body text-center"
                      style={{ padding: "10px" }}
                    >
                      <h6
                        className="fw-bold"
                        style={{ color: "#5c4033", fontSize: "14px" }}
                      >
                        {buku.judul}
                      </h6>

                      <p className="mb-1" style={{ fontSize: "12px" }}>
                        <strong>Kode:</strong> {buku.kode_buku}
                      </p>
                      <p className="mb-1" style={{ fontSize: "12px" }}>
                        <strong>Pengarang:</strong> {buku.pengarang}
                      </p>
                      <p className="mb-2" style={{ fontSize: "12px" }}>
                        <strong>Stok:</strong> {buku.stok}
                      </p>
                    </div>

                    <div
                      className="card-footer text-center"
                      style={{ backgroundColor: "#d8c3ad", padding: "8px" }}
                    >
                      <Link
                        to={`/bukus/edit/${buku.id}`}
                        className="btn btn-sm text-white me-1"
                        style={{
                          backgroundColor: "#a67b5b",
                          border: "none",
                          fontSize: "11px",
                        }}
                      >
                        ✏️ Edit
                      </Link>

                      <Link
                        to={`/bukus/show/${buku.id}`}
                        className="btn btn-sm text-white me-1"
                        style={{
                          backgroundColor: "#6f9e6a",
                          border: "none",
                          fontSize: "11px",
                        }}
                      >
                        👁️ Lihat
                      </Link>

                      <button
                        onClick={() => handleShowConfirm(buku.id)}
                        className="btn btn-sm text-white"
                        style={{
                          backgroundColor: "#d9534f",
                          border: "none",
                          fontSize: "11px",
                        }}
                      >
                        🗑️ Hapus
                      </button>
                    </div>
                  </div>
                </div>
              ))
            ) : (
              <div className="col-12 text-center">
                <div className="alert alert-warning">
                  Data buku belum tersedia!
                </div>
              </div>
            )}
          </div>
        </div>

        {/* POPUP KONFIRMASI */}
        {showConfirm && (
          <div
            className="position-fixed top-0 start-0 w-100 h-100 d-flex justify-content-center align-items-center"
            style={{ backgroundColor: "rgba(0,0,0,0.5)" }}
          >
            <div
              className="bg-white p-4 rounded shadow text-center"
              style={{ width: "320px" }}
            >
              <h5 className="fw-bold mb-3">Konfirmasi Hapus</h5>
              <p>Apakah Anda yakin ingin menghapus buku ini?</p>

              <div className="d-flex justify-content-center gap-3 mt-3">
                <button
                  className="btn btn-secondary"
                  onClick={() => setShowConfirm(false)}
                >
                  Batal
                </button>
                <button className="btn btn-danger" onClick={deleteBuku}>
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
