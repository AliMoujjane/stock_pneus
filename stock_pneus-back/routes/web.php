<?php

use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController ;


use App\Http\Controllers\Product_varaiaentsController ;
use App\Http\Controllers\AuthuserController ;

Route::get('/', function () {
    return view('welcome');
});
Route::resource('products',ProductController::class);
Route::resource('categories',CategoryController::class);
Route::resource('varient',Product_varaiaentsController::class);

Route::get('register',[AuthuserController::class,'showregister'])->name('register.form') ;
Route::post('addregister',[AuthuserController::class,'register']);




