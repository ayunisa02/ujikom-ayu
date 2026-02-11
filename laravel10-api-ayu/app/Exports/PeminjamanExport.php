<?php

namespace App\Exports;

use App\Models\Peminjaman;
use Maatwebsite\Excel\Concerns\FromCollection;
use Maatwebsite\Excel\Concerns\WithHeadings;

class PeminjamanExport implements FromCollection, WithHeadings
{
    protected $from;
    protected $to;

    public function __construct($from = null, $to = null)
    {
        $this->from = $from;
        $this->to = $to;
    }

    public function collection()
    {
        $query = Peminjaman::with(['siswa', 'buku']);

        if ($this->from && $this->to) {
            $query->whereBetween('tgl_peminjaman', [$this->from, $this->to]);
        }

        return $query->get()->map(function ($p) {
            return [
                'Nama Siswa' => $p->siswa->nama ?? '-',
                'Judul Buku' => $p->buku->judul ?? '-',
                'Tanggal Pinjaman' => $p->tgl_peminjaman,
                'Tanggal Kembali' => $p->tgl_kembali,
                'Status' => $p->status,
            ];
        });
    }

    public function headings(): array
    {
        return ['Nama Siswa', 'Judul Buku', 'Tanggal Pinjam', 'Tanggal Kembali', 'Status'];
    }
}
