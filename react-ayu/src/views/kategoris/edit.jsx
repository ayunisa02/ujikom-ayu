// import hooks
import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

// import API
import api from '../../api';

export default function KategoriEdit() {
  const [nama, setNama] = useState('');
  const [errors, setErrors] = useState({});
  const navigate = useNavigate();
  const { id } = useParams();

  // Ambil data kategori berdasarkan ID
  const fetchDetailKategori = async () => {
    try {
      const response = await api.get(`/api/kategoris/${id}`);
      setNama(response.data.data.nama);
    } catch (error) {
      console.error('Gagal memuat data kategori:', error);
    }
  };

  useEffect(() => {
    fetchDetailKategori();
  }, []);

  // Update kategori
  const updateKategori = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('nama', nama);
    formData.append('_method', 'PUT');

    try {
      await api.post(`/api/kategoris/${id}`, formData);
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
          Edit Kategori
        </h4>

        <form onSubmit={updateKategori}>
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
            Update
          </button>
        </form>
      </div>
    </div>
  );
}
