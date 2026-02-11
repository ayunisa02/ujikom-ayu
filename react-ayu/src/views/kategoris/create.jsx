// import hooks
import { useState } from 'react';
import { useNavigate } from 'react-router-dom';

// import API
import api from '../../api';

export default function KategoriCreate() {
  const [nama, setNama] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();

  const storeKategori = async (e) => {
    e.preventDefault();

    const formData = new FormData();
    formData.append('nama', nama);

    try {
      await api.post('/api/kategoris', formData);
      navigate('/kategoris');
    } catch (error) {
      if (error.response && error.response.data) {
        setErrors(error.response.data);
      }
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: '#f5e6ca' }}
    >
      <div
        className="card shadow border-0 rounded-4 p-4"
        style={{ backgroundColor: '#fff8ee', width: '450px' }}
      >
        <h4 className="fw-bold text-center mb-4" style={{ color: '#5c4033' }}>
          Tambah Kategori
        </h4>

        <form onSubmit={storeKategori}>
          {/* Nama Kategori */}
          <div className="mb-4">
            <label
              className="form-label fw-semibold"
              style={{ color: '#5c4033' }}
            >
              Nama Kategori
            </label>
            <input
              type="text"
              className="form-control"
              value={nama}
              placeholder="Masukkan nama kategori"
              onChange={(e) => setNama(e.target.value)}
            />
            {errors.nama && (
              <div className="text-danger small mt-1">{errors.nama[0]}</div>
            )}
          </div>

          <button
            type="submit"
            className="btn w-100 fw-semibold text-white rounded-3 shadow-sm"
            style={{ backgroundColor: '#5c4033' }}
          >
            Simpan
          </button>
        </form>
      </div>
    </div>
  );
}
