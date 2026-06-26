<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Category ;
use App\Models\Product ;


class ProductController extends Controller
{
    private function formatProduct(Product $product): Product
  {
    if ($product->image) {
       
        $product->image = filter_var($product->image, FILTER_VALIDATE_URL)
            ? $product->image
            : asset('storage/' . $product->image); 
    }
    return $product;
  }

    /**
     * Display a listing of the resource.
     */
   
    public function index()
    {
        $products = Product::all()->map(function ($product) {
            return $this->formatProduct($product);
        });

        return response()->json($products);
    }

    /**
     * Show the form for creating a new resource.
     */
    public function create()
    {
        $category = Category::all();
        return view('product.create',compact('category'));
        return redirect()->route('products.index')->with('success','product ajouter');
    }

    /**
     * Store a newly created resource in storage.
     */
    public function store(Request $request)
    {  
        $product = new Product() ;
        $product->name = $request->name;
        if ($request->hasFile('image')) {
    $product->image = $request->file('image')->store('image','public');
     }    
        $product->category_id = $request->category_id ;
        $product->description = $request->description ;
        $product->save();
        


    }

    /**
     * Display the specified resource.
     */
    public function show(string $id)
    {   
        $product = $this->formatProduct(Product::findOrFail($id));
        return response()->json($product);
    }

    /**
     * Show the form for editing the specified resource.
     */
    public function edit(string $id)
    {
        $product = Product::findorfail($id);
         $category = Category::all();
         return view('product.edit',compact('product' ,'category'));
    }

    /**
     * Update the specified resource in storage.
     */
    public function update(Request $request, string $id)
     { 
        $request->validate([
            'image'=> 'nullable|image|mimes:jpg,jpeg,png,webp|max:20483',
            'name' => 'required|string',
            'category_id' => 'required|exists:Categories,id' ,
            'description' => 'nullable|string|max:1000' ,
            
        ]);

        $product =  Product::findOrFail($id) ;
        


        $product->name = $request->name ;
         if ($request->hasFile('image')) {
        $product->image = $request->file('image')->store('uploads', 'public');
        }
        $product->category_id = $request->category_id ;
        $product->description = $request->description ;
        
        $product->save();
       
    }

    /**
     * Remove the specified resource from storage.
     */
    public function destroy(string $id)
    {
        $product = Product::findOrFail($id);
        $product->delete();
      
        return response()->json([
        'message' => 'Product deleted successfully'
    ]);
    }
}
