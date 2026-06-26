<?php 
namespace App\Service ;
use Illuminate\Http\Request ;
use App\Models\Product_varaiaents;
use App\Models\StockMovements;
use App\Models\UserStock;
class StockService
{
    public function addvarient(Request $request){
         // 1. check variant
        $productv = Product_varaiaents::where([
            'sku' => $request->sku,
            'width' => $request->width,
            'ratio' => $request->ratio,
            'diameter' => $request->diameter,
            'speed_index' => $request->speed_index,
            'product_id' => $request->product_id,
        ])->first();
        if ($productv) {
                 return response()->json([
           'message' => 'Variant déjà exist'
        ], 409);
        } else {
            $validated = $request->validate([
    'sku' => 'required|string|max:255',
    'width' => 'required|numeric',
    'ratio' => 'required|numeric',
    'diameter' => 'required|numeric',
    'speed_index' => 'required|string|max:10',
    'weight' => 'required|numeric',
    'product_id' => 'required|exists:products,id',
    'quantity' => 'nullable|numeric|min:0',
    ]);

    $productv = new Product_varaiaents(); 

    $productv->sku = $validated['sku'];
    $productv->width = $validated['width'];
     $productv->ratio = $validated['ratio'];
     $productv->diameter = $validated['diameter'];
    $productv->speed_index = $validated['speed_index'];
    $productv->weight = $validated['weight'];
    $productv->product_id = $validated['product_id'];
    // nullable quantity
    $productv->quantity = $validated['quantity'] ?? 0;
    $productv->save();
        

    return response()->json([
        'message' => 'Variant created successfully',
        'variant' => $productv
    ]);
        }
         
    }
    public function upadateqte(Request $request ,$id ){
   
          $varient =   Product_varaiaents::findOrFail($id);
         
         $qty = $request->quantity ;
         if (!$qty) {
    return back()->with('error', 'Quantity required');
}
         if ($qty>0){
            $varient->quantity += $qty ;
             $type = 'in';
         }else{
            $absqty = abs($qty) ;
            if($varient->quantity < $absqty){
               return response()->json([
    'message' => 'Stock insuffisant'
      ], 400);
            }
             $varient->quantity -= $absqty  ;
             $type = 'out' ;
         }
        
             StockMovements::create([
        'product_varient_id' => $varient->id ,
        'user_system_id' => 3,
        'type' => $type,
        'date'=> now(),
        'quantity' => $qty,
         ]);
          $varient->save();

    return response()->json([
    'message' => 'Stock updated successfully'
     ]);
  
         
    }
}