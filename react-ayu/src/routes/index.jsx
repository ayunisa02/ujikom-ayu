import { Routes, Route } from "react-router-dom";

//import view homepage
import Home from '../views/home.jsx';
//import post
import PostIndex from '../views/posts/index.jsx';
import PostCreate from '../views/posts/create.jsx';
import PostEdit from '../views/posts/edit.jsx';

//import siswa
import SiswaIndex from '../views/siswas/index.jsx';
import SiswaCreate from '../views/siswas/create.jsx';
import SiswaEdit from '../views/siswas/edit.jsx';

//import kategori
import KategoriIndex from '../views/kategoris/index.jsx';
import KategoriCreate from '../views/kategoris/create.jsx';
import KategoriEdit from '../views/kategoris/edit.jsx';

//import user
import UserIndex from '../views/users/index.jsx';
import UserCreate from '../views/users/create.jsx';
import UserEdit from '../views/users/edit.jsx';

//import buku
import BukuIndex from '../views/bukus/index.jsx';
import BukuCreate from '../views/bukus/create.jsx';
import BukuEdit from '../views/bukus/edit.jsx';
import BukuShow from '../views/bukus/show.jsx';

//import peminjaman
import PeminjamanIndex from '../views/peminjamans/index.jsx';
import PeminjamanCreate from '../views/peminjamans/create.jsx';
import PeminjamanEdit from '../views/peminjamans/edit.jsx';

//import laporan
import Laporan from '../views/pages/laporan.jsx';
import Login from "../views/pages/login.jsx";
import Register from "../views/pages/register.jsx";
import Dashboard from "../views/pages/Dashboard.jsx";
import Profil from "../views/pages/Profil.jsx";
function RoutesIndex() {
  return (
    <Routes>
      <Route path="/" element={<Home />} />

      <Route path="/posts" element={<PostIndex />} />
      <Route path="/posts/create" element={<PostCreate />} />
      <Route path="/posts/edit/:id" element={<PostEdit />} />

      <Route path="/siswas" element={<SiswaIndex />} />
      <Route path="/siswas/create" element={<SiswaCreate />} />
      <Route path="/siswas/edit/:id" element={<SiswaEdit />} />

      <Route path="/kategoris" element={<KategoriIndex />} />
      <Route path="/kategoris/create" element={<KategoriCreate />} />
      <Route path="/kategoris/edit/:id" element={<KategoriEdit />} />

      <Route path="/users" element={<UserIndex />} />
      <Route path="/users/create" element={<UserCreate />} />
      <Route path="/users/edit/:id" element={<UserEdit />} />

      <Route path="/bukus" element={<BukuIndex />} />
      <Route path="/bukus/create" element={<BukuCreate />} />
      <Route path="/bukus/edit/:id" element={<BukuEdit />} />
      <Route path="/bukus/show/:id" element={<BukuShow />} />

      <Route path="/peminjamans" element={<PeminjamanIndex />} />
      <Route path="/peminjamans/create" element={<PeminjamanCreate />} />
      <Route path="/peminjamans/edit/:id" element={<PeminjamanEdit />} />

      <Route path="/laporan" element={<Laporan />} />
      <Route path="/register" element={<Register />} />
      <Route path="/login" element={<Login />} />
      <Route path="/dashboard" element={<Dashboard />} />
      <Route path="/profil" element={<Profil />} />
 </Routes>
  );
}

export default RoutesIndex;
