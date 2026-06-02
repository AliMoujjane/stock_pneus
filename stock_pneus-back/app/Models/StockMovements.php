<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;

class StockMovements extends Model
{
    protected $fillable=[
         'product_varient_id' ,
       'type',
        'user_system_id',
       'date',
       'quantity',
    ];
    public function Product(){
        return $this->belongsTo(Product::class);
    }
    public function User_system(){
        return $this->belongsTo(User_system::class);
    }
    public function variants()
    {
    return $this->belongsTo(Product_varaiaents::class); 
    }
}
