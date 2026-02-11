import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api';

export default function PeminjamanEdit() {
  const [siswaId, setSiswaId] = useState('');
  const [bukuId, setBukuId] = useState('');
  const [tglPeminjaman, setTglPeminjaman] = useState('');
  const [tglKembali, setTglKembali] = useState('');
  const [status, setStatus] = useState('dipinjam');
  const [errors, setErrors] = useState({});

  const [siswas, setSiswas] = useState([]);
  const [bukus, setBukus] = useState([]);

  const { id } = useParams();
  const navigate = useNavigate();

  useEffect(() => {
    api.get('/api/siswas')
      .then(res => setSiswas(res.data.data.data || res.data.data))
      .catch(err => console.log(err));

    api.get('/api/bukus')
      .then(res => setBukus(res.data.data.data || res.data.data))
      .catch(err => console.log(err));
  }, []);

  useEffect(() => {
    api.get(`/api/peminjamans/${id}`)
      .then(res => {
        const data = res.data.data;
        setSiswaId(data.siswa_id);
        setBukuId(data.buku_id);
        setTglPeminjaman(data.tgl_peminjaman);
        setTglKembali(data.tgl_kembali || '');
        setStatus(data.status);
      })
      .catch(() => {
        alert('Data tidak ditemukan!');
        navigate('/peminjamans');
      });
  }, [id, navigate]);

  const updateData = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('_method', 'PUT');
    formData.append('siswa_id', siswaId);
    formData.append('buku_id', bukuId);
    formData.append('tgl_peminjaman', tglPeminjaman);
    formData.append('tgl_kembali', tglKembali);
    formData.append('status', status);

    try {
      await api.post(`/api/peminjamans/${id}`, formData);
      navigate('/peminjamans');
    } catch (err) {
      setErrors(err.response?.data?.errors || {});
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: '#d7ecff' }} // biru pastel
    >
      <div
        className="card shadow border-0 rounded-4 p-4"
        style={{
          backgroundColor: '#f0f8ff',
          width: '500px',
          border: '2px solid #b3dbff'
        }}
      >
        <h4
          className="fw-bold text-center mb-4"
          style={{ color: '#1b4b72' }}
        >
          🐬 Edit Peminjaman 🐚
        </h4>

        <form onSubmit={updateData}>
          {/* Select Siswa */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: '#1b4b72' }}>
              🐳 Nama Siswa
            </label>
            <select
              className="form-select"
              value={siswaId}
              onChange={e => setSiswaId(e.target.value)}
            >
              <option value="">-- Pilih Siswa --</option>
              {siswas.map(siswa => (
                <option key={siswa.id} value={siswa.id}>
                  {siswa.nama}
                </option>
              ))}
            </select>
            {errors.siswa_id && (
              <div className="text-danger small mt-1">{errors.siswa_id[0]}</div>
            )}
          </div>

          {/* Select Buku */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: '#1b4b72' }}>
              🐬 Judul Buku
            </label>
            <select
              className="form-select"
              value={bukuId}
              onChange={e => setBukuId(e.target.value)}
            >
              <option value="">-- Pilih Buku --</option>
              {bukus.map(buku => (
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
            <label className="form-label fw-semibold" style={{ color: '#1b4b72' }}>
              🐚 Tanggal Peminjaman
            </label>
            <input
              type="date"
              className="form-control"
              value={tglPeminjaman}
              onChange={e => setTglPeminjaman(e.target.value)}
            />
            {errors.tgl_peminjaman && (
              <div className="text-danger small mt-1">{errors.tgl_peminjaman[0]}</div>
            )}
          </div>

          {/* Tanggal Kembali */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: '#1b4b72' }}>
              🪼 Tanggal Kembali
            </label>
            <input
              type="date"
              className="form-control"
              value={tglKembali}
              onChange={e => setTglKembali(e.target.value)}
            />
            {errors.tgl_kembali && (
              <div className="text-danger small mt-1">{errors.tgl_kembali[0]}</div>
            )}
          </div>

          {/* Status */}
          <div className="mb-4">
            <label className="form-label fw-semibold" style={{ color: '#1b4b72' }}>
              🌊 Status
            </label>
            <select
              className="form-select"
              value={status}
              onChange={e => setStatus(e.target.value)}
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
            style={{
              backgroundColor: '#1b4b72',
              border: '1px solid #0f2c44'
            }}
          >
            Update 🐬
          </button>
        </form>
      </div>
    </div>
  );
}
