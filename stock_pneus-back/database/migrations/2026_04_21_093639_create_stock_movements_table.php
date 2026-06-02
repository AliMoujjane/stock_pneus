<?php

use Illuminate\Database\Migrations\Migration;
use Illuminate\Database\Schema\Blueprint;
use Illuminate\Support\Facades\Schema;

return new class extends Migration
{
    /**
     * Run the migrations.
     */
    public function up(): void
    {
        Schema::create('stock_movements', function (Blueprint $table) {
            $table->id();
            $table->foreignId('product_varient_id')->constrained('product_varaiaents')->onDelete('cascade');
            $table->foreignId('user_system_id')->constrained('user_stocks')->onDelete('cascade');
            $table->enum('type',['in' ,  'out']);
            $table->datetime('date')  ;
            $table->integer ('quantity') ;
            $table->timestamps();
        });
    }

    /**
     * Reverse the migrations.
     */
    public function down(): void
    {
        Schema::dropIfExists('stock_movements');
    }
};
