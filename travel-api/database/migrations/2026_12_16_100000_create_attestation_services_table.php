<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('attestation_services', function (Blueprint $table) {
            $table->id();
            $table->string('type', 150);
            $table->string('country', 100);
            $table->decimal('fee', 10, 2);
            $table->string('status', 20);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('attestation_services');
    }
};
