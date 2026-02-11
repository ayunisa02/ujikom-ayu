<?php

namespace App\Http\Controllers\Api;

use App\Models\Siswa;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\SiswaResource;
use Illuminate\Support\Facades\Validator;
use Carbon\Carbon;

class SiswaController extends Controller
{
    /**
     * Tampilkan daftar siswa (pagination)
     */
    public function index()
    {
        $siswas = Siswa::latest()->paginate(5);
        return new SiswaResource(true, 'List Data Siswa', $siswas);
    }

    /**
     * Simpan data siswa baru
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'nama'          => 'required|string|max:255',
            'kelas'         => 'required|string|max:100',
            'alamat'        => 'nullable|string|max:255',
            'no_hp'         => 'nullable|string|max:15',
            'tempat_lahir'  => 'nullable|string|max:100',
            'tgl_lahir'     => 'nullable|date',
            'nis'           => 'nullable|string|max:20',
            'email'         => 'nullable|email|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $siswa = Siswa::create([
            'nama'          => $request->nama,
            'kelas'         => $request->kelas,
            'alamat'        => $request->alamat,
            'no_hp'         => $request->no_hp,
            'tempat_lahir'  => $request->tempat_lahir,
            'tgl_lahir'     => $request->tgl_lahir 
                                ? Carbon::parse($request->tgl_lahir)->format('Y-m-d') 
                                : null,
            'nis'           => $request->nis,
            'email'         => $request->email,
        ]);

        return new SiswaResource(true, 'Data Siswa Berhasil Ditambahkan!', $siswa);
    }

    /**
     * Tampilkan detail data siswa
     */
    public function show($id)
    {
        $siswa = Siswa::find($id);

        if (!$siswa) {
            return response()->json([
                'success' => false,
                'message' => 'Data Siswa Tidak Ditemukan!',
            ], 404);
        }

        return new SiswaResource(true, 'Detail Data Siswa', $siswa);
    }

    /**
     * Ubah data siswa
     */
    public function update(Request $request, $id)
    {
        $validator = Validator::make($request->all(), [
            'nama'          => 'required|string|max:255',
            'kelas'         => 'required|string|max:100',
            'alamat'        => 'nullable|string|max:255',
            'no_hp'         => 'nullable|string|max:15',
            'tempat_lahir'  => 'nullable|string|max:100',
            'tgl_lahir'     => 'nullable|date',
            'nis'           => 'nullable|string|max:20',
            'email'         => 'nullable|email|max:255',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $siswa = Siswa::find($id);
        if (!$siswa) {
            return response()->json([
                'success' => false,
                'message' => 'Data Siswa Tidak Ditemukan!',
            ], 404);
        }

        $siswa->update([
            'nama'          => $request->nama,
            'kelas'         => $request->kelas,
            'alamat'        => $request->alamat,
            'no_hp'         => $request->no_hp,
            'tempat_lahir'  => $request->tempat_lahir,
            'tgl_lahir'     => $request->tgl_lahir 
                                ? Carbon::parse($request->tgl_lahir)->format('Y-m-d') 
                                : null,
            'nis'           => $request->nis,
            'email'         => $request->email,
        ]);

        return new SiswaResource(true, 'Data Siswa Berhasil Diubah!', $siswa);
    }

    /**
     * Hapus data siswa
     */
    public function destroy($id)
    {
        $siswa = Siswa::find($id);

        if (!$siswa) {
            return response()->json([
                'success' => false,
                'message' => 'Data Siswa Tidak Ditemukan!',
            ], 404);
        }

        $siswa->delete();

        return new SiswaResource(true, 'Data Siswa Berhasil Dihapus!', null);
    }
        public function getByEmail($email)
    {
        $siswa = Siswa::where('email', $email)->first();

        if (!$siswa) {
            return response()->json(['message' => 'Siswa tidak ditemukan'], 404);
        }

        return response()->json($siswa);
    }

}
