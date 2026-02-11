// import hooks
import { useState } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";

export default function SiswaCreate() {
  const [nama, setNama] = useState("");
  const [kelas, setKelas] = useState("");
  const [alamat, setAlamat] = useState("");
  const [nis, setNis] = useState("");
  const [noHp, setNoHp] = useState("");
  const [email, setEmail] = useState("");
  const [tempatLahir, setTempatLahir] = useState("");
  const [tglLahir, setTglLahir] = useState("");

  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  const storeSiswa = async (e) => {
    e.preventDefault();
    const formData = {
      nama,
      kelas,
      alamat,
      nis,
      no_hp: noHp,
      email,
      tempat_lahir: tempatLahir,
      tgl_lahir: tglLahir,
    };

    try {
      await api.post(`/api/siswas`, formData);
      navigate("/siswas");
    } catch (error) {
      setErrors(error.response?.data || {});
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "#f5e6ca" }}
    >
      <div
        className="card shadow border-0 rounded-4 p-4"
        style={{ backgroundColor: "#fff8ee", width: "900px" }}
      >
        <h4
          className="fw-bold text-center mb-4"
          style={{ color: "#5c4033" }}
        >
          Tambah Data Siswa
        </h4>

        <form onSubmit={storeSiswa}>
          <div className="row">
            {/* Kiri */}
            <div className="col-md-6">
              {/* Nama */}
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: "#5c4033" }}>
                  Nama
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={nama}
                  onChange={(e) => setNama(e.target.value)}
                />
                {errors.nama && <div className="text-danger small mt-1">{errors.nama[0]}</div>}
              </div>

              {/* NIS */}
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: "#5c4033" }}>
                  NIS
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={nis}
                  onChange={(e) => setNis(e.target.value)}
                />
                {errors.nis && <div className="text-danger small mt-1">{errors.nis[0]}</div>}
              </div>

              {/* Kelas */}
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: "#5c4033" }}>
                  Kelas
                </label>
                <select
                  className="form-select"
                  value={kelas}
                  onChange={(e) => setKelas(e.target.value)}
                >
                  <option value="">Pilih Kelas</option>
                  <option value="10">10 </option>
                  <option value="11">11</option>
                  <option value="12">12</option>
                </select>
                {errors.kelas && <div className="text-danger small mt-1">{errors.kelas[0]}</div>}
              </div>

              {/* Alamat */}
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: "#5c4033" }}>
                  Alamat
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={alamat}
                  onChange={(e) => setAlamat(e.target.value)}
                />
                {errors.alamat && <div className="text-danger small mt-1">{errors.alamat[0]}</div>}
              </div>
            </div>

            {/* Kanan */}
            <div className="col-md-6">
              {/* No HP */}
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: "#5c4033" }}>
                  No HP
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={noHp}
                  onChange={(e) => setNoHp(e.target.value)}
                />
                {errors.no_hp && <div className="text-danger small mt-1">{errors.no_hp[0]}</div>}
              </div>

              {/* Email */}
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: "#5c4033" }}>
                  Email
                </label>
                <input
                  type="email"
                  className="form-control"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                />
                {errors.email && <div className="text-danger small mt-1">{errors.email[0]}</div>}
              </div>

              {/* Tempat Lahir */}
              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: "#5c4033" }}>
                  Tempat Lahir
                </label>
                <input
                  type="text"
                  className="form-control"
                  value={tempatLahir}
                  onChange={(e) => setTempatLahir(e.target.value)}
                />
                {errors.tempat_lahir && (
                  <div className="text-danger small mt-1">{errors.tempat_lahir[0]}</div>
                )}
              </div>

              {/* Tanggal Lahir */}
              <div className="mb-4">
                <label className="form-label fw-semibold" style={{ color: "#5c4033" }}>
                  Tanggal Lahir
                </label>
                <input
                  type="date"
                  className="form-control"
                  value={tglLahir}
                  onChange={(e) => setTglLahir(e.target.value)}
                />
                {errors.tgl_lahir && (
                  <div className="text-danger small mt-1">{errors.tgl_lahir[0]}</div>
                )}
              </div>
            </div>
          </div>

          <button
            type="submit"
            className="btn w-100 fw-semibold text-white rounded-3 shadow-sm"
            style={{ backgroundColor: "#5c4033" }}
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
