<?php

namespace App\Http\Controllers\Api;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Peminjaman;
use Maatwebsite\Excel\Facades\Excel;
use App\Exports\PeminjamanExport;
use Barryvdh\DomPDF\Facade\Pdf;

class LaporanController extends Controller
{
    /**
     * Menampilkan laporan peminjaman buku
     * Filter berdasarkan tanggal jika from & to diberikan
     */
    public function index(Request $request)
    {
        $from = $request->from;
        $to = $request->to;

        $peminjaman = Peminjaman::with(['siswa', 'buku'])
            ->when($from && $to, function ($query) use ($from, $to) {
                $query->whereBetween('tgl_peminjaman', [$from, $to]);
            })
            ->get();

        return response()->json([
            'data' => $peminjaman
        ]);
    }

    /**
     * Export laporan ke PDF
     */
    public function exportPDF(Request $request)
    {
        $query = Peminjaman::with(['siswa', 'buku']);

        if ($request->has('from') && $request->has('to')) {
            $query->whereBetween('tgl_peminjaman', [$request->from, $request->to]);
        }

        $peminjaman = $query->get();

        // Load view Blade laporan_pdf.blade.php
        $pdf = Pdf::loadView('laporan_pdf', compact('peminjaman'))
            ->setPaper('a4', 'landscape');

        return $pdf->download('laporan-peminjaman.pdf');
    }

    /**
     * Export laporan ke Excel
     */
    public function exportExcel(Request $request)
    {
        $from = $request->from;
        $to = $request->to;

        return Excel::download(new PeminjamanExport($from, $to), 'laporan-peminjaman.xlsx');
    }
}
