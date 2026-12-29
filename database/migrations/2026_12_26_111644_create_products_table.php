<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    public function up(): void
    {
        Schema::create('products', function (Blueprint $table) {
            $table->id();
            $table->string('name');
            $table->string('slug')->unique();
            $table->enum('category', ['makanan', 'minuman']);
            $table->text('description')->nullable();
            $table->unsignedInteger('price')->nullable(); // khusus makanan
            $table->unsignedInteger('cost')->nullable(); // modal makanan
            $table->string('image')->nullable(); // URL atau path di storage
            $table->boolean('is_available')->default(true);
            $table->boolean('is_best_seller')->default(false);
            $table->boolean('is_new')->default(false);
            $table->timestamps();
        });
    }

    public function down(): void
    {
        Schema::dropIfExists('products');
    }
};
