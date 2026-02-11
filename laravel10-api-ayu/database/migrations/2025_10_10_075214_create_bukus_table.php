<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up()
    {
        Schema::create('bukus', function (Blueprint $table) {
            $table->id();
            $table->string('image')->nullable();
            $table->string('kode_buku')->unique();
            $table->string('judul');
            $table->string('pengarang');
            $table->string('isbn')->nullable();
            $table->string('penerbit');
            $table->integer('stok')->default(0);
            $table->unsignedBigInteger('kategori_id');
            $table->timestamps();

            // Pastikan tabel 'kategoris' sudah ada sebelum ini
            $table->foreign('kategori_id')->references('id')->on('kategoris')->onDelete('cascade');
        });
    }

    public function down()
    {
        Schema::dropIfExists('bukus');
    }
};
