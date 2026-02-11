import { useState, useEffect } from 'react';
import { useNavigate, useParams } from 'react-router-dom';
import api from '../../api';

export default function UserEdit() {
  const { id } = useParams();
  const navigate = useNavigate();

  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [role, setRole] = useState('');
  const [showPassword, setShowPassword] = useState(false);

  const [errors, setErrors] = useState({});

  useEffect(() => {
    const fetchUser = async () => {
      try {
        const response = await api.get(`/api/users/${id}`);
        const user = response.data.data;
        setName(user.name);
        setEmail(user.email);
        setRole(user.role);
      } catch (error) {
        console.error("Error fetching user:", error);
      }
    };
    fetchUser();
  }, [id]);

  const updateUser = async (e) => {
    e.preventDefault();
    const formData = new FormData();
    formData.append('name', name);
    formData.append('email', email);
    formData.append('role', role);
    if (password) formData.append('password', password);

    try {
      await api.post(`/api/users/${id}?_method=PUT`, formData, {
        headers: { 'Content-Type': 'multipart/form-data' },
      });
      navigate('/users');
    } catch (error) {
      if (error.response?.data?.data) setErrors(error.response.data.data);
      else console.error(error);
    }
  };

  return (
    <div
      className="min-vh-100 d-flex align-items-center justify-content-center"
      style={{ backgroundColor: '#e3f2fd' }}   // biru muda
    >
      <div
        className="card shadow border-0 rounded-4 p-4"
        style={{ backgroundColor: '#bbdefb', width: '450px' }} // card biru
      >
        <h4 className="fw-bold text-center mb-4" style={{ color: '#0d47a1' }}>
          Edit User
        </h4>

        <form onSubmit={updateUser}>
          {/* Name */}
          <div className="mb-3">
            <label className="form-label fw-semibold" style={{ color: '#0d47a1' }}>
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
            <label className="form-label fw-semibold" style={{ color: '#0d47a1' }}>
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
            <label className="form-label fw-semibold" style={{ color: '#0d47a1' }}>
              Password
            </label>
            <div className="input-group">
              <input
                type={showPassword ? 'text' : 'password'}
                className="form-control"
                value={password}
                onChange={(e) => setPassword(e.target.value)}
                placeholder="Enter new password"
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
            <label className="form-label fw-semibold" style={{ color: '#0d47a1' }}>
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
            style={{ backgroundColor: '#1976d2' }}  // tombol biru
          >
            Update
          </button>
        </form>
      </div>
    </div>
  );
}
