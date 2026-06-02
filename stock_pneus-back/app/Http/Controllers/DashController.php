<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product_varaiaents ;
use App\Models\StockMovements ;


class DashController extends Controller
{
    public function dashboard()
{
    $totalIn = StockMovements::where('type', 'in')->sum('quantity');
    $totalOut = StockMovements::where('type', 'out')->sum('quantity');

    $totalStock = Product_varaiaents::sum('quantity');

    $lastMovements = StockMovements::with('variants')
        ->latest()
        ->take(10)
        ->get();

    return response()->json([
        'total_in' => $totalIn,
        'total_out' => $totalOut,
        'total_stock' => $totalStock,
        'last_movements' => $lastMovements
    ]);
}
}
