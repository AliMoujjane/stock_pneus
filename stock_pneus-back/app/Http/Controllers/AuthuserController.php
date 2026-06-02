<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Role ;
use App\Models\UserStock ;
use Illuminate\Support\Facades\Hash;
use Illuminate\Support\Facades\Auth;


class AuthuserController extends Controller
{
    public function login(Request $request){
   
    $request->validate([
        'email' => 'required',
        'password' => 'required',
    ]);

    $user = UserStock::where('email', $request->email)->first();

    if (!$user || !Hash::check($request->password, $user->password)) {
        return response()->json(['message' => 'Invalid credentials'], 401);
    }
    $token = $user->createToken('auth_token')->plainTextToken;
    return response()->json([
        'user' => $user,
        'token' => $token
    ]);

       
    }
    public function register(Request $request ){
      
         $request->validate([
        'name' => 'required',
        'prenom'=>'required',
        'email' => 'required|email|unique:user_stocks,email',
         'password' => 'required|min:6',    
        'phone' => 'required',   
    ]);  
        $user = new UserStock() ;
        $user->name = $request->name ;
         $user->prenom = $request->prenom ;
        $user->email = $request->email ;
        $user->password = Hash::make($request->password) ; 
        $user->phone = $request->phone ;
        $user->role_id = $request->role_id ;
        $user->save();
        return response()->json([
         'message' => 'User created successfully',
          'user' => $user
      ], 201);
}
    

     public function logout(){
    $request->user()->currentAccessToken()->delete();
     return response()->json([
        'message' => 'Logged out'
    ]);
    }
}
