<?php
use Illuminate\Support\Facades\Route;
use App\Http\Controllers\ProductController;
use App\Http\Controllers\CategoryController ;
use App\Http\Controllers\Product_varaiaentsController ;
use App\Http\Controllers\RoleController ;
use App\Http\Controllers\AuthuserController ;
use App\Http\Controllers\DashController ;


Route::post('login',[AuthuserController::class,'login']) ;
Route::post('addregister',[AuthuserController::class,'register'])->name('register');




Route::apiResource('products', ProductController::class);
Route::apiResource('categories', CategoryController::class);
Route::apiResource('variants', Product_varaiaentsController::class);
Route::get('/role' ,[RoleController::class ,'index'] );
Route::put('/variantqty/{id}/qty', [Product_varaiaentsController::class, 'updateQty']) ;
Route::post('/logout', [AuthController::class, 'logout']);
Route::get('/dashboard', [DashController::class, 'dashboard']);



    