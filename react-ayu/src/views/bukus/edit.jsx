// import hooks
import { useEffect, useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

// import API
import api from '../../api';

export default function BukuEdit() {
  const [image, setImage] = useState(null);
  const [kodeBuku, setKodeBuku] = useState('');
  const [judul, setJudul] = useState('');
  const [pengarang, setPengarang] = useState('');
  const [isbn, setIsbn] = useState('');
  const [penerbit, setPenerbit] = useState('');
  const [stok, setStok] = useState('');
  const [kategoriId, setKategoriId] = useState('');
  const [kategoris, setKategoris] = useState([]);
  const [errors, setErrors] = useState({});

  const navigate = useNavigate();
  const { id } = useParams();

  const fetchKategoris = async () => {
    try {
      const response = await api.get('/api/kategoris');
      setKategoris(response.data.data.data || response.data.data);
    } catch (error) {
      console.error('Gagal memuat kategori:', error);
    }
  };

  const fetchBukuDetail = async () => {
    try {
      const response = await api.get(`/api/bukus/${id}`);
      const buku = response.data.data;

      setKodeBuku(buku.kode_buku);
      setJudul(buku.judul);
      setPengarang(buku.pengarang);
      setIsbn(buku.isbn || '');
      setPenerbit(buku.penerbit);
      setStok(buku.stok);
      setKategoriId(buku.kategori_id);
    } catch (error) {
      console.error('Gagal memuat detail buku:', error);
    }
  };

  useEffect(() => {
    fetchBukuDetail();
    fetchKategoris();
  }, []);

  const updateBuku = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    if (image) formData.append('image', image);
    formData.append('kode_buku', kodeBuku);
    formData.append('judul', judul);
    formData.append('pengarang', pengarang);
    formData.append('isbn', isbn);
    formData.append('penerbit', penerbit);
    formData.append('stok', stok);
    formData.append('kategori_id', kategoriId);
    formData.append('_method', 'PUT');

    try {
      await api.post(`/api/bukus/${id}`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/bukus');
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
        style={{ backgroundColor: '#fff8ee', width: '750px' }}
      >
        <h4
          className="fw-bold text-center mb-4"
          style={{ color: '#5c4033' }}
        >
          Edit Buku
        </h4>

        <form onSubmit={updateBuku}>
          <div className="row">
            {/* Kolom Kiri */}
            <div className="col-md-6">

              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: '#5c4033' }}>Gambar Buku</label>
                <input
                  type="file"
                  className="form-control"
                  onChange={(e) => setImage(e.target.files[0])}
                />
                {errors.image && <div className="text-danger small mt-1">{errors.image[0]}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: '#5c4033' }}>Kode Buku</label>
                <input
                  type="text"
                  className="form-control"
                  value={kodeBuku}
                  onChange={(e) => setKodeBuku(e.target.value)}
                />
                {errors.kode_buku && <div className="text-danger small mt-1">{errors.kode_buku[0]}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: '#5c4033' }}>Judul Buku</label>
                <input
                  type="text"
                  className="form-control"
                  value={judul}
                  onChange={(e) => setJudul(e.target.value)}
                />
                {errors.judul && <div className="text-danger small mt-1">{errors.judul[0]}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: '#5c4033' }}>Pengarang</label>
                <input
                  type="text"
                  className="form-control"
                  value={pengarang}
                  onChange={(e) => setPengarang(e.target.value)}
                />
                {errors.pengarang && <div className="text-danger small mt-1">{errors.pengarang[0]}</div>}
              </div>

            </div>

            {/* Kolom Kanan */}
            <div className="col-md-6">

              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: '#5c4033' }}>ISBN</label>
                <input
                  type="text"
                  className="form-control"
                  value={isbn}
                  onChange={(e) => setIsbn(e.target.value)}
                />
                {errors.isbn && <div className="text-danger small mt-1">{errors.isbn[0]}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: '#5c4033' }}>Penerbit</label>
                <input
                  type="text"
                  className="form-control"
                  value={penerbit}
                  onChange={(e) => setPenerbit(e.target.value)}
                />
                {errors.penerbit && <div className="text-danger small mt-1">{errors.penerbit[0]}</div>}
              </div>

              <div className="mb-3">
                <label className="form-label fw-semibold" style={{ color: '#5c4033' }}>Stok</label>
                <input
                  type="number"
                  className="form-control"
                  value={stok}
                  onChange={(e) => setStok(e.target.value)}
                />
                {errors.stok && <div className="text-danger small mt-1">{errors.stok[0]}</div>}
              </div>

              <div className="mb-4">
                <label className="form-label fw-semibold" style={{ color: '#5c4033' }}>Kategori Buku</label>
                <select
                  className="form-select"
                  value={kategoriId}
                  onChange={(e) => setKategoriId(e.target.value)}
                >
                  <option value="">Pilih Kategori</option>
                  {kategoris.map((kategori) => (
                    <option key={kategori.id} value={kategori.id}>
                      {kategori.nama || kategori.nama_kategori}
                    </option>
                  ))}
                </select>
                {errors.kategori_id && <div className="text-danger small mt-1">{errors.kategori_id[0]}</div>}
              </div>

            </div>
          </div>

          <button
            type="submit"
            className="btn w-100 fw-semibold text-white rounded-3 shadow-sm"
            style={{ backgroundColor: '#5c4033' }}
          >
            Simpan Perubahan
          </button>
        </form>
      </div>
    </div>
  );
}
