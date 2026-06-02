<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product extends Model
{
     protected $fillabe =[
        'image',
        'name',
        'description',
    ];
    public function Category(){
        return $this->belongsToMany(Category::class);
    }
    public function Stock_Movment(){
        return $this->hasMany(Stock_Movment::class);
    }
    public function Product_varient(){
        return $this->hasMany(Product_varient::class);
    }
}
