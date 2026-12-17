<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\DB;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('destinations', function (Blueprint $table) {
            $table->id();
            $table->string('name', 150);
            $table->string('country', 100);
            $table->string('category', 80);
            $table->text('image_url');
            $table->text('description');
            $table->boolean('is_published')->default(true);
            $table->timestamps();
        });

        $now = now();
        DB::table('destinations')->insert([
            [
                'name' => 'Bali',
                'country' => 'Indonesia',
                'category' => 'Beaches',
                'image_url' => 'https://images.unsplash.com/photo-1537996194471-e657df975ab4?w=900',
                'description' => 'Explore tropical beaches, beautiful temples and peaceful landscapes.',
                'is_published' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Goa',
                'country' => 'India',
                'category' => 'Beaches',
                'image_url' => 'https://images.unsplash.com/photo-1512343879784-a960bf40e7f2?w=900',
                'description' => 'Discover golden beaches, coastal culture and exciting experiences.',
                'is_published' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Maldives',
                'country' => 'Indian Ocean',
                'category' => 'Beaches',
                'image_url' => 'https://images.unsplash.com/photo-1514282401047-d79a71a590e8?w=900',
                'description' => 'Experience crystal-clear waters and unforgettable island escapes.',
                'is_published' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Switzerland',
                'country' => 'Europe',
                'category' => 'Mountains',
                'image_url' => 'https://images.unsplash.com/photo-1531366936337-7c912a4589a7?w=900',
                'description' => 'Explore breathtaking mountains and beautiful alpine villages.',
                'is_published' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Dubai',
                'country' => 'United Arab Emirates',
                'category' => 'Cities',
                'image_url' => 'https://images.unsplash.com/photo-1512453979798-5ea266f8880c?w=900',
                'description' => 'Discover modern architecture and exciting desert adventures.',
                'is_published' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ],
            [
                'name' => 'Paris',
                'country' => 'France',
                'category' => 'Cities',
                'image_url' => 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=900',
                'description' => 'Experience iconic landmarks, beautiful streets and culture.',
                'is_published' => true,
                'created_at' => $now,
                'updated_at' => $now,
            ],
        ]);
    }

    public function down(): void
    {
        Schema::dropIfExists('destinations');
    }
};
