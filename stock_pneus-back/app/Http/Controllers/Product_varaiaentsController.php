<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;
use Illuminate\Http\Request;
use App\Models\Product_varaiaents ;
use App\Models\Product ;
use App\service\StockService ;
class Product_varaiaentsController extends Controller
{
    /**
     * Display a listing of the resource.
     */
    public function index()
    {
        
        return response()->json(Product_varaiaents::all());
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $product= Product::all();
        return view('productV.createV',compact('product')) ;
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {
       $stockmovement = new StockService();
       $stockmovement->addvarient($request);

   
    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {
       
         return response()->json(Product_varaiaents::findOrFail($id));
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $product = Product::all();
        $productv = Product_varaiaents::findOrFail($id);
        return view('productv.editV',compact('productv','product')) ;
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
    {     
        $request->validate([
           'sku' => 'required|string|max:255',
           'width' => 'required|numeric|min:0',
           'ratio' => 'required|numeric|min:0',
           'diameter' => 'required|numeric|min:0',
           'speed_index' => 'required|string|max:10',
           'weight' => 'required|numeric|min:0',
           
           'product_id' => 'required|exists:products,id',
        ]);
    
         $productv = Product_varaiaents::findOrFail($id);
        $productv->sku    = $request->sku;
        $productv->width    = $request->width;
        $productv->ratio     = $request->ratio;
        $productv->diameter    = $request->diameter;
        $productv->speed_index    = $request->speed_index;
        $productv->weight    = $request->weight;
        $productv->quantity    = 0;
         $productv->product_id    = $request->product_id;
         $productv->save();
         
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $productv =   Product_varaiaents::findOrFail($id);
        $productv->delete();
      
    }
    public function updateQty(Request $request ,$id ){
        
         $stockmovement = new StockService();
         $request->validate([
        'quantity' => 'required|integer|not_in:0'
    ]);
       $stockmovement->upadateqte($request ,$id);
         
        
        
    }
}
