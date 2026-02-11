//import useState dan useEffect
import { useEffect, useState } from "react";

//import useNavigate
import { useNavigate } from "react-router-dom";

//import API
import api from "../../api";
import Navbar from "../../components/Navbar";

export default function BukuCreate() {
  const [kategoris, setKategoris] = useState([]);

  const fetchDataKategoris = async () => {
    await api.get("/api/kategoris").then((response) => {
      setKategoris(response.data.data.data);
    });
  };

  useEffect(() => {
    fetchDataKategoris();
  }, []);

  const [image, setImage] = useState(null);
  const [kodeBuku, setKodeBuku] = useState("");
  const [judul, setJudul] = useState("");
  const [pengarang, setPengarang] = useState("");
  const [isbn, setIsbn] = useState("");
  const [penerbit, setPenerbit] = useState("");
  const [stok, setStok] = useState("");
  const [kategoriId, setKategoriId] = useState("");

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const storeBuku = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append("image", image);
    formData.append("kode_buku", kodeBuku);
    formData.append("judul", judul);
    formData.append("pengarang", pengarang);
    formData.append("isbn", isbn);
    formData.append("penerbit", penerbit);
    formData.append("stok", stok);
    formData.append("kategori_id", kategoriId);

    await api
      .post("/api/bukus", formData, {
        headers: { "Content-Type": "multipart/form-data" },
      })
      .then(() => {
        navigate("/bukus");
      })
      .catch((error) => {
        if (error.response && error.response.data) {
          setErrors(error.response.data);
        }
      });
  };

  return (
    <>
      <Navbar />
      <div className="container py-5">
        <div className="text-center mb-4">
          <h3 className="fw-bold" style={{ color: "#5c4033" }}>
            📚 Tambah Buku Baru
          </h3>
          <hr
            style={{
              width: "80px",
              margin: "10px auto",
              borderTop: "3px solid #b08968",
            }}
          />
        </div>

        <div className="row justify-content-center">
          <div className="col-md-10">
            <div
              className="card border-0 rounded shadow-sm"
              style={{ backgroundColor: "#fff3e0" }}
            >
              <div className="card-body">
                <form onSubmit={storeBuku}>
                  <div className="row">
                    {/* Kiri */}
                    <div className="col-md-6">
                      {/* Image */}
                      <div className="mb-3">
                        <label className="form-label fw-bold text-brown">
                          Gambar Buku
                        </label>
                        <input
                          type="file"
                          className="form-control"
                          onChange={(e) => setImage(e.target.files[0])}
                        />
                        {errors.image && (
                          <div className="alert alert-danger mt-2">
                            {errors.image[0]}
                          </div>
                        )}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-bold text-brown">
                          Kode Buku
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Masukkan Kode Buku"
                          onChange={(e) => setKodeBuku(e.target.value)}
                        />
                        {errors.kode_buku && (
                          <div className="alert alert-danger mt-2">
                            {errors.kode_buku[0]}
                          </div>
                        )}
                      </div>

                      <div className="mb-3">
                        <label className="form-label fw-bold text-brown">
                          Judul Buku
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Masukkan Judul Buku"
                          onChange={(e) => setJudul(e.target.value)}
                        />
                        {errors.judul && (
                          <div className="alert alert-danger mt-2">
                            {errors.judul[0]}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Kanan */}
                    <div className="col-md-6">
                      {/* Pengarang */}
                      <div className="mb-3">
                        <label className="form-label fw-bold text-brown">
                          Pengarang
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Masukkan Nama Pengarang"
                          onChange={(e) => setPengarang(e.target.value)}
                        />
                        {errors.pengarang && (
                          <div className="alert alert-danger mt-2">
                            {errors.pengarang[0]}
                          </div>
                        )}
                      </div>

                      {/* ISBN */}
                      <div className="mb-3">
                        <label className="form-label fw-bold text-brown">
                          ISBN
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Masukkan ISBN Buku"
                          onChange={(e) => setIsbn(e.target.value)}
                        />
                        {errors.isbn && (
                          <div className="alert alert-danger mt-2">
                            {errors.isbn[0]}
                          </div>
                        )}
                      </div>

                      {/* Penerbit */}
                      <div className="mb-3">
                        <label className="form-label fw-bold text-brown">
                          Penerbit
                        </label>
                        <input
                          type="text"
                          className="form-control"
                          placeholder="Masukkan Nama Penerbit"
                          onChange={(e) => setPenerbit(e.target.value)}
                        />
                        {errors.penerbit && (
                          <div className="alert alert-danger mt-2">
                            {errors.penerbit[0]}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  {/* Baris Bawah */}
                  <div className="row">
                    <div className="col-md-6">
                      {/* Stok */}
                      <div className="mb-3">
                        <label className="form-label fw-bold text-brown">
                          Stok
                        </label>
                        <input
                          type="number"
                          className="form-control"
                          placeholder="Masukkan Jumlah Stok"
                          onChange={(e) => setStok(e.target.value)}
                        />
                        {errors.stok && (
                          <div className="alert alert-danger mt-2">
                            {errors.stok[0]}
                          </div>
                        )}
                      </div>
                    </div>

                    {/* Kategori */}
                    <div className="col-md-6">
                      <div className="mb-3">
                        <label className="form-label fw-bold text-brown">
                          Kategori Buku
                        </label>
                        <select
                          name="kategori_id"
                          className="form-select"
                          value={kategoriId}
                          onChange={(e) => setKategoriId(e.target.value)}
                        >
                          <option value="">Pilih Kategori</option>
                          {kategoris.map((kategori) => (
                            <option key={kategori.id} value={kategori.id}>
                              {kategori.nama}
                            </option>
                          ))}
                        </select>
                        {errors.kategori_id && (
                          <div className="alert alert-danger mt-2">
                            {errors.kategori_id[0]}
                          </div>
                        )}
                      </div>
                    </div>
                  </div>

                  <div className="text-center mt-3">
                    <button
                      type="submit"
                      className="btn text-white shadow-sm px-4"
                      style={{
                        backgroundColor: "#b08968",
                        border: "none",
                      }}
                    >
                      💾 Simpan Buku
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
