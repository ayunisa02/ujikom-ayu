// import hooks
import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';

// import API
import api from '../../api';

export default function PeminjamanCreate() {
  // state data siswa dan buku
  const [siswas, setSiswas] = useState([]);
  const [bukus, setBukus] = useState([]);

  // state form
  const [siswaId, setSiswaId] = useState('');
  const [bukuId, setBukuId] = useState('');
  const [tglPeminjaman, setTglPeminjaman] = useState('');
  const [tglKembali, setTglKembali] = useState('');
  const [status, setStatus] = useState('dipinjam');

  // state error
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();

  // ambil data siswa dan buku
  const fetchData = async () => {
    try {
      const [resSiswa, resBuku] = await Promise.all([
        api.get('/api/siswas'),
        api.get('/api/bukus')
      ]);

      setSiswas(resSiswa.data.data.data || resSiswa.data.data);
      setBukus(resBuku.data.data.data || resBuku.data.data);
    } catch (error) {
      console.error("Gagal memuat data:", error);
    }
  };

  useEffect(() => {
    fetchData();
  }, []);

  // store peminjaman
  const storePeminjaman = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('siswa_id', siswaId);
    formData.append('buku_id', bukuId);
    formData.append('tgl_peminjaman', tglPeminjaman);
    formData.append('tgl_kembali', tglKembali);
    formData.append('status', status);

    try {
      await api.post('/api/peminjamans', formData);
      navigate('/peminjamans');
    } catch (error) {
      setErrors(error.response?.data?.errors || {});
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: '#d9ecff' }} // biru pastel lembut
    >
      <div
        className="card shadow border-0 rounded-4 p-4"
        style={{
          backgroundColor: '#f0f8ff',
          width: '500px',
          border: '2px solid #bbe1fa'
        }}
      >
        <h4
          className="fw-bold text-center mb-4"
          style={{ color: '#0d3c61', letterSpacing: '1px' }}
        >
          🐬 Tambah Peminjaman 🐚
        </h4>

        <form onSubmit={storePeminjaman}>
          {/* Nama Siswa */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: '#0d3c61' }}>
              🪼 Nama Siswa
            </label>
            <select
              className="form-select rounded-3"
              style={{ borderColor: '#8ecae6' }}
              value={siswaId}
              onChange={(e) => setSiswaId(e.target.value)}
            >
              <option value="">Pilih Siswa</option>
              {siswas.map((siswa) => (
                <option key={siswa.id} value={siswa.id}>
                  {siswa.nama}
                </option>
              ))}
            </select>
            {errors.siswa_id && (
              <div className="text-danger small mt-1">{errors.siswa_id[0]}</div>
            )}
          </div>

          {/* Judul Buku */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: '#0d3c61' }}>
              🐳 Judul Buku
            </label>
            <select
              className="form-select rounded-3"
              style={{ borderColor: '#8ecae6' }}
              value={bukuId}
              onChange={(e) => setBukuId(e.target.value)}
            >
              <option value="">Pilih Buku</option>
              {bukus.map((buku) => (
                <option key={buku.id} value={buku.id}>
                  {buku.judul}
                </option>
              ))}
            </select>
            {errors.buku_id && (
              <div className="text-danger small mt-1">{errors.buku_id[0]}</div>
            )}
          </div>

          {/* Tanggal Peminjaman */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: '#0d3c61' }}>
              🌊 Tanggal Peminjaman
            </label>
            <input
              type="date"
              className="form-control rounded-3"
              style={{ borderColor: '#8ecae6' }}
              value={tglPeminjaman}
              onChange={(e) => setTglPeminjaman(e.target.value)}
            />
            {errors.tgl_peminjaman && (
              <div className="text-danger small mt-1">{errors.tgl_peminjaman[0]}</div>
            )}
          </div>

          {/* Tanggal Kembali */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: '#0d3c61' }}>
              🌅 Tanggal Kembali
            </label>
            <input
              type="date"
              className="form-control rounded-3"
              style={{ borderColor: '#8ecae6' }}
              value={tglKembali}
              onChange={(e) => setTglKembali(e.target.value)}
            />
            {errors.tgl_kembali && (
              <div className="text-danger small mt-1">{errors.tgl_kembali[0]}</div>
            )}
          </div>

          {/* Status */}
          <div className="mb-4">
            <label className="form-label fw-semibold" style={{ color: '#0d3c61' }}>
              🐚 Status
            </label>
            <select
              className="form-select rounded-3"
              style={{ borderColor: '#8ecae6' }}
              value={status}
              onChange={(e) => setStatus(e.target.value)}
            >
              <option value="dipinjam">Dipinjam</option>
              <option value="dikembalikan">Dikembalikan</option>
              <option value="terlambat">Terlambat</option>
            </select>
            {errors.status && (
              <div className="text-danger small mt-1">{errors.status[0]}</div>
            )}
          </div>

          <button
            type="submit"
            className="btn w-100 fw-semibold text-white rounded-3 shadow-sm"
            style={{ backgroundColor: '#4ea8de' }}
          >
            🌊 Simpan
          </button>
        </form>
      </div>
    </div>
  );
}
