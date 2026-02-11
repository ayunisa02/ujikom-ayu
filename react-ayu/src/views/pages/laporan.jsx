import React, { useState, useEffect } from "react";
import api from "../../api/axios";
import Navbar from "../../components/Navbar";

export default function Laporan() {
  const [laporan, setLaporan] = useState([]);
  const [from, setFrom] = useState("");
  const [to, setTo] = useState("");

  const fetchLaporan = async () => {
    try {
      const response = await api.get("/laporan", { params: { from, to } });
      setLaporan(response.data.data || []);
    } catch (error) {
      console.error("Response error:", error.response?.data || error.message);
    }
  };

  useEffect(() => {
    fetchLaporan();
  }, []);

  const handleFilter = () => {
    fetchLaporan();
  };

  const exportPDF = () => {
    window.open(`${api.defaults.baseURL}/laporan/pdf?from=${from}&to=${to}`, "_blank");
  };

  const exportExcel = () => {
    window.open(`${api.defaults.baseURL}/laporan/excel?from=${from}&to=${to}`, "_blank");
  };

  return (
    <>
      <Navbar />

      {/* BACKGROUND */}
      <div
        style={{
          backgroundColor: "#E8F1FF", // Biru pastel sangat lembut
          minHeight: "100vh",
          paddingTop: "40px",
        }}
      >
        <div className="container py-5">

          {/* JUDUL */}
          <div className="text-center mb-4">
            <h3 className="fw-bold" style={{ color: "#2C4C7A" }}>
              🐬📊 Laporan Peminjaman Buku 🐚
            </h3>
            <hr
              style={{
                width: "80px",
                margin: "10px auto",
                borderTop: "3px solid #7FB3FF",
              }}
            />
          </div>

          {/* FILTER */}
          <div className="d-flex justify-content-center gap-2 mb-4">
            <input
              type="date"
              className="form-control w-auto shadow-sm"
              value={from}
              onChange={(e) => setFrom(e.target.value)}
            />
            <input
              type="date"
              className="form-control w-auto shadow-sm"
              value={to}
              onChange={(e) => setTo(e.target.value)}
            />
            <button
              className="btn text-white shadow-sm"
              style={{ backgroundColor: "#7FB3FF", border: "none" }}
              onClick={handleFilter}
            >
              🔍 Filter
            </button>

            <button
              className="btn text-white shadow-sm"
              style={{ backgroundColor: "#5CB85C", border: "none" }}
              onClick={exportExcel}
            >
              📗 Excel
            </button>

            <button
              className="btn text-white shadow-sm"
              style={{ backgroundColor: "#D9534F", border: "none" }}
              onClick={exportPDF}
            >
              📕 PDF
            </button>
          </div>

          {/* TABLE */}
          <div
            className="card border-0 rounded shadow-sm"
            style={{ backgroundColor: "#D8E6FF" }} // Biru pastel kotak
          >
            <div className="card-body">
              <table className="table align-middle text-center">
                <thead style={{ backgroundColor: "#2C4C7A", color: "white" }}>
                  <tr>
                    <th>No</th>
                    <th>Nama Siswa</th>
                    <th>Judul Buku</th>
                    <th>Tanggal Pinjam</th>
                    <th>Tanggal Kembali</th>
                    <th>Status</th>
                  </tr>
                </thead>
                <tbody>
                  {laporan.length > 0 ? (
                    laporan.map((item, index) => (
                      <tr key={item.id}>
                        <td>{index + 1}</td>
                        <td className="fw-semibold" style={{ color: "#2C4C7A" }}>
                          {item.siswa?.nama || "-"}
                        </td>
                        <td>{item.buku?.judul || "-"}</td>
                        <td>{item.tgl_peminjaman || "-"}</td>
                        <td>{item.tgl_kembali || "-"}</td>
                        <td>
                          <span
                            className={`badge ${
                              item.status === "kembali"
                                ? "bg-success"
                                : item.status === "dipinjam"
                                ? "bg-warning text-dark"
                                : "bg-secondary"
                            }`}
                          >
                            {item.status || "-"}
                          </span>
                        </td>
                      </tr>
                    ))
                  ) : (
                    <tr>
                      <td colSpan="6" className="text-muted py-4">
                        Tidak ada data laporan 🐳
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

        </div>
      </div>
    </>
  );
}
