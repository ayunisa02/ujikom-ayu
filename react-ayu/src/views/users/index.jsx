import { useState, useEffect } from "react";
import api from "../../api";
import { Link } from "react-router-dom";
import Navbar from "../../components/Navbar";

export default function UserIndex() {
  const [users, setUsers] = useState([]);
  const [showConfirm, setShowConfirm] = useState(false);
  const [selectedId, setSelectedId] = useState(null);

  const fetchDataUsers = async () => {
    try {
      const response = await api.get("/api/users");
      const data = response.data?.data?.data || [];
      setUsers(Array.isArray(data) ? data : []);
    } catch (error) {
      console.error("Failed to fetch users:", error);
    }
  };

  useEffect(() => {
    fetchDataUsers();
  }, []);

  const handleDeleteClick = (id) => {
    setSelectedId(id);
    setShowConfirm(true);
  };

  const deleteUser = async () => {
    if (!selectedId) return;
    try {
      await api.delete(`/api/users/${selectedId}`);
      setShowConfirm(false);
      fetchDataUsers();
    } catch (error) {
      console.error("Failed to delete user:", error);
    }
  };

  return (
    <>
      <Navbar />

      <div
        style={{
          minHeight: "100vh",
          width: "100%",
          backgroundColor: "#e3f2fd", // biru muda
          paddingTop: "50px",
        }}
      >
        <div className="container py-4">

          <div className="text-center mb-4">
            <h3 className="fw-bold" style={{ color: "#0d47a1" }}>
              👥 Data User
            </h3>

            <hr
              style={{
                width: "80px",
                margin: "10px auto",
                borderTop: "3px solid #64b5f6", // garis biru
              }}
            />
          </div>

          <div className="d-flex justify-content-end mb-3">
            <Link
              to="/users/create"
              className="btn btn-sm text-white shadow-sm"
              style={{
                backgroundColor: "#1976d2", // biru tombol
                border: "none",
              }}
            >
              ➕ Tambah User
            </Link>
          </div>

          <div
            className="card border-0 rounded shadow-sm"
            style={{ backgroundColor: "#bbdefb" }} // card biru muda
          >
            <div className="card-body">
              <table className="table align-middle text-center">
                <thead style={{ backgroundColor: "#0d47a1", color: "white" }}>
                  <tr>
                    <th>Nama</th>
                    <th>Email</th>
                    <th>Role</th>
                    <th style={{ width: "20%" }}>Aksi</th>
                  </tr>
                </thead>

                <tbody>
                  {users.length > 0 ? (
                    users.map((user, index) => (
                      <tr key={index}>
                        <td
                          className="fw-semibold"
                          style={{ color: "#0d47a1" }}
                        >
                          {user.name}
                        </td>
                        <td style={{ color: "#0d47a1" }}>{user.email}</td>
                        <td style={{ color: "#0d47a1" }}>{user.role}</td>

                        <td>
                          <Link
                            to={`/users/edit/${user.id}`}
                            className="btn btn-sm me-2 text-white"
                            style={{
                              backgroundColor: "#1565c0", // biru edit
                              border: "none",
                            }}
                          >
                            ✏️ Edit
                          </Link>

                          <button
                            onClick={() => handleDeleteClick(user.id)}
                            className="btn btn-sm text-white"
                            style={{
                              backgroundColor: "#d9534f", // merah delete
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
                      <td colSpan="4" className="text-muted py-4">
                        Belum ada user 👤
                      </td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          </div>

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
                  Yakin ingin menghapus user ini?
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
                    onClick={deleteUser}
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
