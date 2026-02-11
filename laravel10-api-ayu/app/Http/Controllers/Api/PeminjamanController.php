<?php

namespace App\Http\Controllers\Api;

use App\Models\Peminjaman;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\PeminjamanResource;
use Illuminate\Support\Facades\Validator;

class PeminjamanController extends Controller
{
    /**
     * index - Tampilkan semua peminjaman (untuk admin)
     */
    public function index()
    {
        $peminjamans = Peminjaman::with(['siswa', 'buku'])->latest()->paginate(10);
        return new PeminjamanResource(true, 'List Data Peminjaman', $peminjamans);
    }

    /**
     * store - Ajukan peminjaman baru (siswa)
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'siswa_id' => 'required|exists:siswas,id',
            'buku_id' => 'required|exists:bukus,id',
            'tgl_peminjaman' => 'required|date',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        // Cek stok buku
        $buku = \App\Models\Buku::find($request->buku_id);
        if (!$buku || $buku->stok <= 0) {
            return response()->json(['message' => 'Stok buku habis'], 400);
        }

        // Cek apakah siswa sudah punya peminjaman pending untuk buku yang sama
        $existing = Peminjaman::where('siswa_id', $request->siswa_id)
            ->where('buku_id', $request->buku_id)
            ->whereIn('status', ['pending', 'dipinjam'])
            ->first();

        if ($existing) {
            return response()->json([
                'message' => 'Anda sudah memiliki pengajuan/peminjaman aktif untuk buku ini'
            ], 400);
        }

        // Buat peminjaman dengan status pending
        $peminjaman = Peminjaman::create([
            'siswa_id' => $request->siswa_id,
            'buku_id' => $request->buku_id,
            'tgl_peminjaman' => $request->tgl_peminjaman,
            'tgl_kembali' => null,
            'status' => 'pending',
        ]);

        return new PeminjamanResource(true, 'Pengajuan peminjaman berhasil! Menunggu persetujuan admin.', $peminjaman);
    }

    /**
     * show - Detail peminjaman
     */
    public function show($id)
    {
        $peminjaman = Peminjaman::with(['siswa', 'buku'])->find($id);

        if (!$peminjaman) {
            return response()->json(['message' => 'Data tidak ditemukan'], 404);
        }

        return new PeminjamanResource(true, 'Detail Data Peminjaman', $peminjaman);
    }

    /**
     * peminjamanSiswa - Ambil riwayat peminjaman berdasarkan siswa_id
     */
    public function peminjamanSiswa($siswa_id)
    {
        $peminjamans = Peminjaman::with(['buku', 'siswa'])
            ->where('siswa_id', $siswa_id)
            ->latest()
            ->get();

        return response()->json([
            'success' => true,
            'message' => 'Data peminjaman siswa',
            'data' => $peminjamans
        ]);
    }

    /**
     * approve - Admin menyetujui peminjaman (pending -> dipinjam)
     */
    public function approve($id)
    {
        $peminjaman = Peminjaman::with('buku')->find($id);

        if (!$peminjaman) {
            return response()->json(['message' => 'Data tidak ditemukan'], 404);
        }

        if ($peminjaman->status !== 'pending') {
            return response()->json(['message' => 'Peminjaman ini tidak bisa disetujui'], 400);
        }

        // Cek stok buku
        $buku = $peminjaman->buku;
        if ($buku->stok <= 0) {
            return response()->json(['message' => 'Stok buku habis'], 400);
        }

        // Update status dan kurangi stok
        $peminjaman->update(['status' => 'dipinjam']);
        $buku->stok -= 1;
        $buku->save();

        return new PeminjamanResource(true, 'Peminjaman berhasil disetujui!', $peminjaman);
    }

    /**
     * reject - Admin menolak peminjaman (pending -> ditolak)
     */
    public function reject(Request $request, $id)
    {
        $peminjaman = Peminjaman::find($id);

        if (!$peminjaman) {
            return response()->json(['message' => 'Data tidak ditemukan'], 404);
        }

        if ($peminjaman->status !== 'pending') {
            return response()->json(['message' => 'Peminjaman ini tidak bisa ditolak'], 400);
        }

        $peminjaman->update([
            'status' => 'ditolak',
            'keterangan' => $request->keterangan ?? 'Ditolak oleh admin'
        ]);

        return new PeminjamanResource(true, 'Peminjaman berhasil ditolak!', $peminjaman);
    }

    /**
     * cancel - Siswa membatalkan peminjaman (hanya jika status pending)
     */
    public function cancel($id)
    {
        $peminjaman = Peminjaman::find($id);

        if (!$peminjaman) {
            return response()->json(['message' => 'Data tidak ditemukan'], 404);
        }

        if ($peminjaman->status !== 'pending') {
            return response()->json(['message' => 'Hanya peminjaman dengan status pending yang bisa dibatalkan'], 400);
        }

        $peminjaman->update(['status' => 'dibatalkan']);

        return new PeminjamanResource(true, 'Peminjaman berhasil dibatalkan!', $peminjaman);
    }

    /**
     * returnBook - Admin mengembalikan buku (dipinjam -> dikembalikan)
     */
    public function returnBook($id)
    {
        $peminjaman = Peminjaman::with('buku')->find($id);

        if (!$peminjaman) {
            return response()->json(['message' => 'Data tidak ditemukan'], 404);
        }

        if ($peminjaman->status !== 'dipinjam') {
            return response()->json(['message' => 'Buku ini tidak sedang dipinjam'], 400);
        }

        // Update status dan kembalikan stok
        $peminjaman->update([
            'status' => 'dikembalikan',
            'tgl_kembali' => now()
        ]);

        $buku = $peminjaman->buku;
        $buku->stok += 1;
        $buku->save();

        return new PeminjamanResource(true, 'Buku berhasil dikembalikan!', $peminjaman);
    }

    /**
     * destroy - Hapus peminjaman
     */
    public function destroy($id)
{
    // Mencari peminjaman berdasarkan ID
    $peminjaman = Peminjaman::find($id);

    // Jika peminjaman tidak ditemukan
    if (!$peminjaman) {
        return response()->json(['message' => 'Data tidak ditemukan'], 404);
    }


    // Menghapus peminjaman
    $peminjaman->delete();

    return response()->json(['message' => 'Data Peminjaman Berhasil Dihapus!'], 200);
}

}