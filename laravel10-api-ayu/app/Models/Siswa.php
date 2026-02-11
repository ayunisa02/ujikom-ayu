<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Factories\HasFactory;
use Illuminate\Database\Eloquent\Model;

class Siswa extends Model
{
    use HasFactory;
    protected $fillable = [
        'user_id',
        'nama',
        'kelas',
        'alamat',
        'nis',
        'no_hp',
        'email',
        'tempat_lahir',
        'tgl_lahir',
    ];
    public function peminjaman(): HasMany
    {
        return $this->hasMany(Peminjaman::class);
    }
        public function user()
    {
        return $this->belongsTo(User::class, 'user_id');
    }

}
