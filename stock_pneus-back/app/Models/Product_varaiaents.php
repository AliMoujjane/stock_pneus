<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class Product_varaiaents extends Model
{
     protected $fillable = [
            'sku',
            'width',
            'ratio',
            'diameter',
            'speed_index',
            'weight',
            'quantity',

    ];
    public function Product(){
        return $this->belongsTo(Product::class);
    }
}
