<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\Api\AuthController;
use App\Http\Controllers\Api\FrontendController;
use App\Http\Controllers\Api\Admin\BeritaController;
use App\Http\Controllers\Api\Admin\KurikulumController;
use App\Http\Controllers\Api\Admin\OrganisasiController;
use App\Http\Controllers\Api\Admin\KontakController;
use App\Http\Controllers\Api\Admin\PresensiController;
use App\Http\Controllers\Api\Admin\NilaiController;
use App\Http\Controllers\Api\Admin\JadwalController;
use App\Http\Controllers\Api\Admin\BankSoalController;
use App\Http\Controllers\Api\Admin\QuizController;
use App\Http\Controllers\Api\Admin\UserController;
use App\Http\Controllers\Api\Portal\SiswaController;
use App\Http\Controllers\Api\Portal\OrangtuaController;

/*
|--------------------------------------------------------------------------
| Public Frontend Routes
|--------------------------------------------------------------------------
*/
Route::get('/beranda', [FrontendController::class, 'getBeranda']);
Route::get('/berita', [FrontendController::class, 'getBerita']);
Route::get('/berita/{slug}', [FrontendController::class, 'getBeritaDetail']);
Route::get('/kurikulum', [FrontendController::class, 'getKurikulum']);
Route::get('/organisasi', [FrontendController::class, 'getOrganisasi']);
Route::get('/kontak', [FrontendController::class, 'getKontak']);

/*
|--------------------------------------------------------------------------
| Authentication Routes
|--------------------------------------------------------------------------
*/
Route::post('/auth/login', [AuthController::class, 'login']);

Route::middleware('auth:sanctum')->group(function () {
    Route::get('/auth/me', [AuthController::class, 'me']);
    Route::post('/auth/logout', [AuthController::class, 'logout']);

    /*
    |--------------------------------------------------------------------------
    | Siswa Routes
    |--------------------------------------------------------------------------
    */
    Route::prefix('siswa')->group(function () {
        Route::get('/dashboard', [SiswaController::class, 'getDashboard']);
        Route::get('/jadwal', [SiswaController::class, 'getJadwal']);
        Route::get('/nilai', [SiswaController::class, 'getNilai']);
        Route::get('/presensi', [SiswaController::class, 'getPresensi']);
        Route::get('/quizzes', [SiswaController::class, 'getQuizzes']);
        Route::post('/quizzes/{id}/start', [SiswaController::class, 'startQuiz']);
        Route::post('/attempts/{id}/submit', [SiswaController::class, 'submitQuiz']);
    });

    /*
    |--------------------------------------------------------------------------
    | Orangtua Routes
    |--------------------------------------------------------------------------
    */
    Route::prefix('orangtua')->group(function () {
        Route::get('/dashboard', [OrangtuaController::class, 'getDashboard']);
        Route::get('/children/{id}', [OrangtuaController::class, 'getChildAcademic']);
    });

    /*
    |--------------------------------------------------------------------------
    | Admin Routes (Superadmin, Admin Frontend, Admin Backend)
    |--------------------------------------------------------------------------
    */
    Route::prefix('admin')->group(function () {
        // Admin Frontend & Superadmin CRUD
        Route::get('/berita', [BeritaController::class, 'index']);
        Route::post('/berita', [BeritaController::class, 'store']);
        Route::put('/berita/{id}', [BeritaController::class, 'update']);
        Route::delete('/berita/{id}', [BeritaController::class, 'destroy']);
        Route::post('/kategori-berita', [BeritaController::class, 'storeKategori']);

        Route::get('/kurikulum', [KurikulumController::class, 'index']);
        Route::post('/kurikulum', [KurikulumController::class, 'store']);
        Route::put('/kurikulum/{id}', [KurikulumController::class, 'update']);
        Route::delete('/kurikulum/{id}', [KurikulumController::class, 'destroy']);
        Route::post('/mata-pelajaran', [KurikulumController::class, 'storeMapel']);
        Route::delete('/mata-pelajaran/{id}', [KurikulumController::class, 'destroyMapel']);

        Route::get('/organisasi', [OrganisasiController::class, 'index']);
        Route::post('/organisasi', [OrganisasiController::class, 'store']);
        Route::put('/organisasi/{id}', [OrganisasiController::class, 'update']);
        Route::delete('/organisasi/{id}', [OrganisasiController::class, 'destroy']);
        Route::post('/jabatan', [OrganisasiController::class, 'storeJabatan']);

        Route::get('/kontak', [KontakController::class, 'index']);
        Route::post('/kontak', [KontakController::class, 'updateKontak']);
        Route::post('/settings', [KontakController::class, 'updateSettings']);

        // Admin Backend & Superadmin CRUD
        Route::get('/presensi', [PresensiController::class, 'index']);
        Route::get('/presensi/kelas/{kelasId}', [PresensiController::class, 'getSiswaByKelas']);
        Route::post('/presensi', [PresensiController::class, 'store']);
        Route::post('/presensi/bulk', [PresensiController::class, 'bulkStore']);
        Route::delete('/presensi/{id}', [PresensiController::class, 'destroy']);

        Route::get('/nilai', [NilaiController::class, 'index']);
        Route::post('/nilai', [NilaiController::class, 'store']);
        Route::put('/nilai/{id}', [NilaiController::class, 'update']);
        Route::delete('/nilai/{id}', [NilaiController::class, 'destroy']);

        Route::get('/jadwal', [JadwalController::class, 'index']);
        Route::post('/jadwal', [JadwalController::class, 'store']);
        Route::put('/jadwal/{id}', [JadwalController::class, 'update']);
        Route::delete('/jadwal/{id}', [JadwalController::class, 'destroy']);

        Route::get('/bank-soal', [BankSoalController::class, 'index']);
        Route::get('/bank-soal/{id}', [BankSoalController::class, 'show']);
        Route::post('/bank-soal', [BankSoalController::class, 'store']);
        Route::delete('/bank-soal/{id}', [BankSoalController::class, 'destroy']);
        Route::post('/bank-soal/{id}/soal', [BankSoalController::class, 'storeSoal']);
        Route::delete('/soal/{id}', [BankSoalController::class, 'destroySoal']);

        Route::get('/quiz', [QuizController::class, 'index']);
        Route::post('/quiz', [QuizController::class, 'store']);
        Route::put('/quiz/{id}', [QuizController::class, 'update']);
        Route::delete('/quiz/{id}', [QuizController::class, 'destroy']);
        Route::get('/quiz/{id}/results', [QuizController::class, 'getResults']);

        // Superadmin User Management
        Route::get('/users', [UserController::class, 'index']);
        Route::post('/users', [UserController::class, 'store']);
        Route::put('/users/{id}', [UserController::class, 'update']);
        Route::delete('/users/{id}', [UserController::class, 'destroy']);
    });
});
