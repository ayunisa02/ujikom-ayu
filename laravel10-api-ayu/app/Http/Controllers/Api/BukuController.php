<?php

namespace App\Http\Controllers\Api;

use App\Models\Buku;
use App\Models\Kategori;
use Illuminate\Http\Request;
use App\Http\Controllers\Controller;
use App\Http\Resources\BukuResource;
use Illuminate\Support\Facades\Storage;
use Illuminate\Support\Facades\Validator;

class BukuController extends Controller
{
    /**
     * Display a paginated list of books.
     */
    public function index()
        {
        $buku = Buku::with('kategori')->get();
        return response()->json([
            'data' => Buku::all() 
        ]);
            return new BukuResource(true, 'List Data Buku', $bukus);
        }

    /**
     * Store a newly created book in storage.
     */
    public function store(Request $request)
    {
        $validator = Validator::make($request->all(), [
            'image'       => 'required|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'kode_buku'   => 'required',
            'judul'       => 'required',
            'pengarang'   => 'required',
            'isbn'        => 'nullable',
            'penerbit'    => 'required',
            'stok'        => 'required',
            'kategori_id' => 'required',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        $image = $request->file('image');
        $image->storeAs('public/bukus', $image->hashName());

        $buku = Buku::create([
            'image'       => $image->hashName(),
            'kode_buku'   => $request->kode_buku,
            'judul'       => $request->judul,
            'pengarang'   => $request->pengarang,
            'isbn'        => $request->isbn,
            'penerbit'    => $request->penerbit,
            'stok'        => $request->stok,
            'kategori_id' => $request->kategori_id,
        ]);

        return new BukuResource(true, 'Data Buku Berhasil Ditambahkan!', $buku);
    }

    /**
     * Display the specified book.
     */
    public function show($id)
    {
        $buku = Buku::with('kategori')->find($id);

        if (!$buku) {
            return response()->json([
                'success' => false,
                'message' => 'Data Buku Tidak Ditemukan!',
            ], 404);
        }

        return new BukuResource(true, 'Detail Data Buku', $buku);
    }


    /**
     * Update the specified book in storage.
     */
    public function update(Request $request, $id)
    {
        $buku = Buku::find($id);

        if (!$buku) {
            return response()->json([
                'success' => false,
                'message' => 'Data Buku Tidak Ditemukan!',
            ], 404);
        }

        $validator = Validator::make($request->all(), [
            'image'       => 'nullable|image|mimes:jpeg,png,jpg,gif,svg|max:2048',
            'kode_buku' => 'required|string|unique:bukus,kode_buku,' . $buku->id,
            'judul'       => 'required|string|max:255',
            'pengarang'   => 'required|string|max:255',
            'isbn'        => 'nullable|string|max:20',
            'penerbit'    => 'required|string|max:255',
            'stok'        => 'required|integer|min:0',
            'kategori_id' => 'required|exists:kategoris,id',
        ]);

        if ($validator->fails()) {
            return response()->json($validator->errors(), 422);
        }

        if ($request->hasFile('image')) {
            // Upload new image
            $image = $request->file('image');
            $image->storeAs('public/bukus', $image->hashName());

            // Delete old image
            Storage::delete('public/bukus/' . basename($buku->image));

            $buku->update([
                'image'       => $image->hashName(),
                'kode_buku'   => $request->kode_buku,
                'judul'       => $request->judul,
                'pengarang'   => $request->pengarang,
                'isbn'        => $request->isbn,
                'penerbit'    => $request->penerbit,
                'stok'        => $request->stok,
                'kategori_id' => $request->kategori_id,
            ]);
        } else {
            // Update without image
            $buku->update([
                'kode_buku'   => $request->kode_buku,
                'judul'       => $request->judul,
                'pengarang'   => $request->pengarang,
                'isbn'        => $request->isbn,
                'penerbit'    => $request->penerbit,
                'stok'        => $request->stok,
                'kategori_id' => $request->kategori_id,
            ]);
        }

        return new BukuResource(true, 'Data Buku Berhasil Diubah!', $buku);
    }

    /**
     * Remove the specified book from storage.
     */
    public function destroy($id)
    {
        $buku = Buku::find($id);

        if (!$buku) {
            return response()->json([
                'success' => false,
                'message' => 'Data Buku Tidak Ditemukan!',
            ], 404);
        }

        // Delete image
        Storage::delete('public/bukus/' . basename($buku->image));

        // Delete book
        $buku->delete();

        return new BukuResource(true, 'Data Buku Berhasil Dihapus!', null);
    }
}
