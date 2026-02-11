import { useState, useEffect } from 'react';
import api from '../../api';
import { Link } from 'react-router-dom';
import Navbar from "../../components/Navbar";

export default function KategoriIndex() {
  const [kategoris, setKategoris] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchDataKategoris = async () => {
    await api.get('/api/kategoris')
      .then(response => setKategoris(response.data.data.data));
  };

  useEffect(() => {
    fetchDataKategoris();
  }, []);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowConfirm(true);
  };

  const deleteKategori = async () => {
    if (selectedId) {
      await api.delete(`/api/kategoris/${selectedId}`);
      setShowConfirm(false);
      fetchDataKategoris();
    }
  };

  return (
    <>
      <Navbar />

      {/* FULL BACKGROUND WARNA SAMA Laporan */}
      <div
        style={{
          minHeight: "100vh",
          width: "100%",
          backgroundColor: "#fff7ed",
          paddingTop: "50px",
        }}
      >
        <div className="container py-4">

          {/* JUDUL */}
          <div className="text-center mb-4">
            <h3 className="fw-bold" style={{ color: "#5c4033" }}>
              📚 Data Kategori Buku
            </h3>
            <hr
              style={{
                width: "80px",
                margin: "10px auto",
                borderTop: "3px solid #b08968",
              }}
            />
          </div>

          {/* Tombol Tambah */}
          <div className="d-flex justify-content-end mb-3">
            <Link
              to="/kategoris/create"
              className="btn btn-sm text-white shadow-sm"
              style={{ backgroundColor: "#b08968", border: "none" }}
            >
              ➕ Tambah Kategori
            </Link>
          </div>

          {/* CARD / KOTAK TABEL – warna lebih tua */}
          <div
            className="card border-0 rounded shadow-sm"
            style={{ backgroundColor: "#e6d5c3" }}
          >
            <div className="card-body">
              <table className="table align-middle text-center">
                <thead style={{ backgroundColor: "#5c4033", color: "white" }}>
                  <tr>
                    <th>Nama Kategori</th>
                    <th style={{ width: "20%" }}>Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {kategoris.length > 0 ? (
                    kategoris.map((kategori, index) => (
                      <tr key={index}>
                        <td className="fw-semibold" style={{ color: "#5c4033" }}>
                          {kategori.nama}
                        </td>
                        <td>
                          <Link
                            to={`/kategoris/edit/${kategori.id}`}
                            className="btn btn-sm me-2 text-white"
                            style={{ backgroundColor: "#a67b5b", border: "none" }}
                          >
                            ✏️ Edit
                          </Link>
                          <button
                            className="btn btn-sm text-white"
                            style={{ backgroundColor: "#d9534f", border: "none" }}
                            onClick={() => handleDeleteClick(kategori.id)}
                          >
                            🗑️ Hapus
                          </button>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="2" className="text-muted py-4">
                        Belum ada kategori 📂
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
              <div className="bg-white p-4 rounded shadow text-center" style={{ width: "320px" }}>
                <h5 className="fw-bold mb-3 text-dark">Konfirmasi Hapus</h5>
                <p className="text-secondary mb-4">Yakin ingin menghapus kategori ini?</p>
                <div className="d-flex justify-content-center gap-3">
                  <button
                    className="btn btn-sm text-white"
                    style={{ backgroundColor: "#6c757d", border: "none" }}
                    onClick={() => setShowConfirm(false)}
                  >
                    Batal
                  </button>
                  <button
                    className="btn btn-sm text-white"
                    style={{ backgroundColor: "#d9534f", border: "none" }}
                    onClick={deleteKategori}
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
