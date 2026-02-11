<?php
use Illuminate\Http\Request;
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\SiswaController;
use App\Http\Controllers\Api\BukuController;
use App\Http\Controllers\Api\KategoriController;
use App\Http\Controllers\Api\PeminjamanController;
use App\Http\Controllers\Api\LaporanController;
use App\Http\Controllers\Api\UserController;
use App\Http\Controllers\Api\PostController;

// ==========================================
// AUTH ROUTES (Public)
// ==========================================
Route::post('/register', [AuthController::class, 'register']);
Route::post('/login', [AuthController::class, 'login']);

// ==========================================
// CUSTOM ROUTES (Harus di atas apiResource!)
// ==========================================

// Siswa Routes
Route::get('/siswas/email/{email}', [SiswaController::class, 'getByEmail']);

// Peminjaman Custom Routes (specific dulu, general belakangan)
Route::get('/peminjamans/siswa/{siswa_id}', [PeminjamanController::class, 'peminjamanSiswa']);
Route::patch('/peminjamans/{id}/approve', [PeminjamanController::class, 'approve']);
Route::patch('/peminjamans/{id}/reject', [PeminjamanController::class, 'reject']);
Route::patch('/peminjamans/{id}/cancel', [PeminjamanController::class, 'cancel']);
Route::patch('/peminjamans/{id}/return', [PeminjamanController::class, 'returnBook']);

// Laporan Routes
Route::get('/laporan', [LaporanController::class, 'index']);
Route::get('/laporan/pdf', [LaporanController::class, 'exportPDF']);
Route::get('/laporan/excel', [LaporanController::class, 'exportExcel']);
Route::get('/laporan/filter', [LaporanController::class, 'filter']);

// ==========================================
// API RESOURCE ROUTES (CRUD)
// ==========================================
Route::apiResource('/users', UserController::class);
Route::apiResource('/posts', PostController::class);
Route::apiResource('/siswas', SiswaController::class);
Route::apiResource('/kategoris', KategoriController::class);
Route::apiResource('/bukus', BukuController::class);
Route::apiResource('/peminjamans', PeminjamanController::class)->except(['update']);

// ==========================================
// PROTECTED ROUTES (Auth Required)
// ==========================================
Route::middleware('auth:sanctum')->group(function () {
    Route::get('/user', [AuthController::class, 'user']);
    Route::post('/logout', [AuthController::class, 'logout']);
});