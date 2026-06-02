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
                  return back()->with('error', 'Variant déjà exist');
        } else {
             $productv = new Product_varaiaents(); 
              $productv->sku = $request->sku;
              $productv->width = $request->width;
              $productv->ratio = $request->ratio;
              $productv->diameter = $request->diameter;
              $productv->speed_index = $request->speed_index;
              $productv->weight = $request->weight;
            
              $productv->product_id = $request->product_id ;
              $productv->save(); 
               StockMovements::create([
        'product_varient_id' => $productv->id,
        'user_system_id' => 3,
        'type' => 'in',
        'date' => now(),
        'quantity' => $request->quantity,
    ]);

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
                return back()->with('error', 'Stock insuffisant');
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

    return back()->with('success', 'Stock updated successfully');
  
         
    }
}