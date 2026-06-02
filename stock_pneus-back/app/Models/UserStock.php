<?php

namespace App\Models;

use Illuminate\Database\Eloquent\Model;
use Illuminate\Foundation\Auth\User as Authenticatable;
use Laravel\Sanctum\HasApiTokens;
use Illuminate\Database\Eloquent\Factories\HasFactory;

class UserStock extends Authenticatable
{         protected $table = 'user_stocks';
use HasApiTokens, HasFactory;

     protected $fillable =[
        'name',
        'email',
        'prenom',
        'role_id',
        'password',
        'phone',
    ];
    public function Stock_Movment(){
        return $this->hasMany(Stock_Movment::class);
    }
    public function Role_user(){
        return $this->hasMany(Role_user::class);
    }
}
