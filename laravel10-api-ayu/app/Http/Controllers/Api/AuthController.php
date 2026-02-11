<?php

namespace App\Http\Controllers\Api;
use App\Http\Controllers\Auth;
use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\User;
use App\Models\Siswa;
use Illuminate\Support\Facades\Hash;
use Illuminate\Validation\ValidationException;

class AuthController extends Controller
{
    // 🔹 Register
    public function register(Request $request)
    {
        $request->validate([
            'name' => 'required|string|max:100',
            'email' => 'required|email|unique:users',
            'password' => 'required|min:6',
        ]);

        $user = User::create([
            'name' => $request->name,
            'email' => $request->email,
            'password' => Hash::make($request->password),
        ]);

        // Tentukan role berdasarkan email
        $role = ($user->email === 'admin@gmail.com') ? 'admin' : 'siswa';

        return response()->json([
            'message' => 'Registrasi berhasil!',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $role,
            ],
        ]);
    }

    // 🔹 Login
    public function login(Request $request)
    {
        $request->validate([
            'email' => 'required|email',
            'password' => 'required'
        ]);

        $user = User::where('email', $request->email)->first();

        if (!$user || !Hash::check($request->password, $user->password)) {
            throw ValidationException::withMessages([
                'email' => ['Email atau password salah!'],
            ]);
        }

        $token = $user->createToken('token-name')->plainTextToken;

        // Tentukan role berdasarkan email
        $role = ($user->email === 'admin@gmail.com') ? 'admin' : 'siswa';

        return response()->json([
            'message' => 'Login berhasil!',
            'user' => [
                'id' => $user->id,
                'name' => $user->name,
                'email' => $user->email,
                'role' => $role, // ✅ tambahkan ini
            ],
            'token' => $token,
        ]);
    }

    // 🔹 Ambil user login
    public function user(Request $request)
    {
        $user = $request->user();
        $role = ($user->email === 'admin@gmail.com') ? 'admin' : 'siswa';

        return response()->json([
            'id' => $user->id,
            'name' => $user->name,
            'email' => $user->email,
            'role' => $role, // ✅ kirim role di sini juga
        ]);
    }

    // 🔹 Logout
    public function logout(Request $request)
    {
        $request->user()->tokens()->delete();

        return response()->json([
            'message' => 'Logout berhasil!'
        ]);
    }
}
