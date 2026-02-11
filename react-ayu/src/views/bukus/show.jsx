import { useEffect, useState } from "react";
import { useParams, Link } from "react-router-dom";
import api from "../../api";

export default function BukuShow() {
  const { id } = useParams();
  const [buku, setBuku] = useState(null);
  const [userRole, setUserRole] = useState(null);

  // Ambil data buku
  useEffect(() => {
    const fetchBuku = async () => {
      try {
        const response = await api.get(`/api/bukus/${id}`);
        setBuku(response.data.data);
      } catch (error) {
        console.error("Gagal mengambil data buku", error);
      }
    };
    fetchBuku();
  }, [id]);

  // Ambil role user (pakai token)
  useEffect(() => {
    const fetchUser = async () => {
      try {
        const token = localStorage.getItem("token");
        const res = await api.get("/api/user", {
          headers: {
            Authorization: `Bearer ${token}`,
          },
        });
        setUserRole(res.data.role);
      } catch (error) {
        console.error("Gagal mengambil data user", error);
        setUserRole("guest"); 
      }
    };
    fetchUser();
  }, []);

  if (!buku || !userRole) return <p>Loading...</p>;

  return (
    <div
      className="container mt-5 d-flex justify-content-center align-items-center flex-column"
      style={{
        minHeight: "100vh",
        padding: "40px 20px",
      }}
    >
      <h2>Detail Buku</h2>

      <div
        className="card p-4 shadow border-0 rounded-4"
        style={{
          maxWidth: "600px",
          width: "100%",
          backgroundColor: "#FFF8E7",
          color: "#5B4636",
        }}
      >
        {buku.image && (
          <div className="text-center mb-4">
            <img
              src={buku.image}
              alt={buku.judul}
              style={{
                width: "250px",
                height: "auto",
                borderRadius: "10px",
                objectFit: "cover",
                boxShadow: "0 4px 10px rgba(0,0,0,0.15)",
                border: "3px solid #D6AD60",
              }}
              className="img-fluid"
            />
          </div>
        )}

        <div className="px-3">
          <p className="mb-2"><strong>Judul:</strong> {buku.judul}</p>
          <p className="mb-2"><strong>Kode Buku:</strong> {buku.kode_buku}</p>
          <p className="mb-2"><strong>Pengarang:</strong> {buku.pengarang}</p>
          <p className="mb-2"><strong>ISBN:</strong> {buku.isbn}</p>
          <p className="mb-2"><strong>Penerbit:</strong> {buku.penerbit}</p>
          <p className="mb-2"><strong>Stok:</strong> {buku.stok}</p>
          <p className="card-text mb-1">
            <strong>Kategori:</strong> {buku?.kategori?.nama}
          </p>
        </div>

        <div className="text-center mt-4">
          <Link
            to={userRole === "siswa" ? "/dashboard" : "/bukus"}
            className="btn px-4 rounded-pill shadow-sm"
            style={{
              backgroundColor: "#C8A27D",
              color: "white",
              border: "none",
            }}
          >
            Kembali
          </Link>
        </div>
      </div>
    </div>
  );
}
