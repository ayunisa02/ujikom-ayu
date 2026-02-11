import { useState } from 'react';
import { useNavigate } from 'react-router-dom';
import api from '../../api';

export default function UserCreate() {
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({});

  const storeUser = async (e) => {
    e.preventDefault();
    try {
      await api.post('/api/users', { name, email, password, role });
      navigate('/users');
    } catch (error) {
      if (error.response?.data?.data) {
        setErrors(error.response.data.data);
      } else if (error.response?.data) {
        setErrors(error.response.data);
      }
      console.error(error.response?.data || error);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: "#e3f2fd" }} // biru muda
    >
      <div
        className="card shadow border-0 rounded-4 p-4"
        style={{ backgroundColor: "#bbdefb", width: "450px" }} // card biru
      >
        <h4
          className="fw-bold text-center mb-4"
          style={{ color: "#0d47a1" }} // judul biru
        >
          Tambah User
        </h4>

        <form onSubmit={storeUser}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: "#0d47a1" }}>
              Name
            </label>
            <input
              type="text"
              className="form-control"
              value={name}
              onChange={(e) => setName(e.target.value)}
              placeholder="Enter user name"
            />
            {errors.name && <div className="text-danger small mt-1">{errors.name[0]}</div>}
          </div>

          {/* Email */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: "#0d47a1" }}>
              Email
            </label>
            <input
              type="email"
              className="form-control"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="Enter user email"
            />
            {errors.email && <div className="text-danger small mt-1">{errors.email[0]}</div>}
          </div>

          {/* Password */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: "#0d47a1" }}>
              Password
            </label>
            <div className="input-group">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter user password"
              />
              <button
                type="button"
                className="btn btn-outline-secondary"
                onClick={() => setShowPassword(!showPassword)}
              >
                {showPassword ? 'Hide' : 'Show'}
              </button>
            </div>
            {errors.password && <div className="text-danger small mt-1">{errors.password[0]}</div>}
          </div>

          {/* Role */}
          <div className="mb-4">
            <label className="form-label fw-semibold" style={{ color: "#0d47a1" }}>
              Role
            </label>
            <select
              className="form-select"
              value={role}
              onChange={(e) => setRole(e.target.value)}
            >
              <option value="">Select Role</option>
              <option value="admin">Admin</option>
              <option value="siswa">Siswa</option>
            </select>
            {errors.role && <div className="text-danger small mt-1">{errors.role[0]}</div>}
          </div>

          <button
            type="submit"
            className="btn w-100 fw-semibold text-white rounded-3 shadow-sm"
            style={{ backgroundColor: "#1976d2" }} // biru tombol
          >
            Save
          </button>
        </form>
      </div>
    </div>
  );
}
