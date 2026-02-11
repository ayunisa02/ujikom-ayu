import { useState, useEffect } from "react";
import { useNavigate } from "react-router-dom";
import api from "../../api";

export default function Profil() {
  const navigate = useNavigate();
  const [data, setData] = useState({
    nama: "",
    kelas: "",
    alamat: "",
    nis: "",
    no_hp: "",
    email: "",
    tempat_lahir: "",
    tgl_lahir: "",
    password: "",
  });
  const [id, setId] = useState(null);
  const [mode, setMode] = useState("tambah");
  const [showPassword, setShowPassword] = useState(false);

  useEffect(() => {
    const user = JSON.parse(localStorage.getItem("user") || "{}");
    if (!user?.email) return navigate("/login");
    fetchProfil(user.email);
  }, []);

  const fetchProfil = async (email) => {
    try {
      const res = await api.get(`/api/siswas/email/${email}`);
      const d = res.data;
      if (d?.id) {
        setMode("edit");
        setId(d.id);
        setData({
          nama: d.nama ?? "",
          kelas: d.kelas ?? "",
          alamat: d.alamat ?? "",
          nis: d.nis ?? "",
          no_hp: d.no_hp ?? "",
          email: d.email ?? email,
          tempat_lahir: d.tempat_lahir ?? "",
          tgl_lahir: d.tgl_lahir ?? "",
          password: "",
        });
      } else setData((p) => ({ ...p, email }));
    } catch {
      setData((p) => ({ ...p, email }));
    }
  };

  const handleChange = (e) =>
    setData({ ...data, [e.target.name]: e.target.value });

  const handleSubmit = async (e) => {
    e.preventDefault();

    const payload = { ...data };
    if (!payload.password) delete payload.password;

    try {
      if (mode === "edit") {
        await api.put(`/api/siswas/${id}`, payload);
      } else {
        await api.post(`/api/siswas`, payload);
      }
      alert("Data berhasil disimpan!");
      navigate("/dashboard");
    } catch (err) {
      console.error(err);
      alert("Gagal menyimpan data.");
    }
  };

  return (
    <div
      className="d-flex justify-content-center align-items-center"
      style={{
        minHeight: "100vh",
        background: "linear-gradient(135deg, #cfe9ff 0%, #e6f4ff 100%)",
        padding: "30px",
        position: "relative",
        overflow: "hidden",
      }}
    >
      {/* Dekorasi Laut */}
      <div
        style={{
          position: "absolute",
          top: "10%",
          left: "6%",
          fontSize: "90px",
          opacity: 0.15,
        }}
      >
        
      </div>

      <div
        style={{
          position: "absolute",
          bottom: "12%",
          right: "5%",
          fontSize: "100px",
          opacity: 0.15,
        }}
      >
        ⭐
      </div>

      <div
        style={{
          position: "absolute",
          top: "45%",
          left: "50%",
          transform: "translate(-50%, -50%)",
          fontSize: "120px",
          opacity: 0.1,
        }}
      >
        🌊
      </div>

      <form
        onSubmit={handleSubmit}
        className="p-4 rounded-4 shadow-sm"
        style={{
          width: "720px",
          backgroundColor: "#f4fbff",
          borderRadius: "15px",
          zIndex: 1,
          fontSize: "14px",
        }}
      >
        <h4
          className="text-center mb-4 fw-bold"
          style={{ color: "#1f4e79" }}
        >
          {mode === "edit" ? "Edit Profil " : "Lengkapi Profil 🌊"}
        </h4>

        <div className="row">
          <div className="col-md-6">
            {[
              { l: "NIS", n: "nis" },
              { l: "Nama", n: "nama" },
              {
                l: "Kelas",
                n: "kelas",
                t: "select",
                o: ["10", "11", "12"],
              },
              { l: "Alamat", n: "alamat" },
              { l: "Password", n: "password", t: "password" },
            ].map((f) => (
              <div key={f.n} className="mb-3">
                <label
                  className="form-label fw-semibold mb-1"
                  style={{ color: "#1f4e79" }}
                >
                  {f.l}
                </label>

                {f.t === "select" ? (
                  <select
                    name={f.n}
                    value={data[f.n]}
                    onChange={handleChange}
                    className="form-select form-select-sm"
                    style={{ backgroundColor: "#ffffff" }}
                  >
                    <option value="">Pilih</option>
                    {f.o.map((x) => (
                      <option key={x}>{x}</option>
                    ))}
                  </select>
                ) : f.t === "password" ? (
                  <div className="input-group">
                    <input
                      type={showPassword ? "text" : "password"}
                      name={f.n}
                      value={data[f.n]}
                      onChange={handleChange}
                      className="form-control form-control-sm"
                      style={{
                        borderRadius: "10px 0 0 10px",
                      }}
                      placeholder="Kosongkan jika tidak diubah"
                    />
                    <button
                      type="button"
                      className="btn btn-outline-secondary"
                      style={{
                        borderRadius: "0 10px 10px 0",
                      }}
                      onClick={() => setShowPassword(!showPassword)}
                    >
                      {showPassword ? "Hide" : "Show"}
                    </button>
                  </div>
                ) : (
                  <input
                    type={f.t || "text"}
                    name={f.n}
                    value={data[f.n]}
                    onChange={handleChange}
                    className="form-control form-control-sm"
                    style={{
                      backgroundColor: "#ffffff",
                    }}
                  />
                )}
              </div>
            ))}
          </div>

          <div className="col-md-6">
            {[
              { l: "No HP", n: "no_hp" },
              { l: "Email", n: "email", t: "email" },
              { l: "Tempat Lahir", n: "tempat_lahir" },
              { l: "Tanggal Lahir", n: "tgl_lahir", t: "date" },
            ].map((f) => (
              <div key={f.n} className="mb-3">
                <label
                  className="form-label fw-semibold mb-1"
                  style={{ color: "#1f4e79" }}
                >
                  {f.l}
                </label>
                <input
                  type={f.t || "text"}
                  name={f.n}
                  value={data[f.n]}
                  onChange={handleChange}
                  readOnly={f.n === "email"}
                  className="form-control form-control-sm"
                  style={{
                    backgroundColor:
                      f.n === "email" ? "#e3f2ff" : "#ffffff",
                  }}
                />
              </div>
            ))}
          </div>
        </div>

        <button
          type="submit"
          className="btn w-100 rounded-3 fw-semibold mt-3 shadow-sm"
          style={{
            padding: "0.6rem 0",
            backgroundColor: "#3a70a1",
            color: "white",
          }}
        >
          {mode === "edit" ? "Simpan Perubahan 🌊" : "Simpan "}
        </button>
      </form>
    </div>
  );
}
