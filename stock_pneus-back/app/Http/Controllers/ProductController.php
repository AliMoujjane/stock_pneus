<?php

namespace App\Http\Controllers;

use App\Http\Controllers\Controller;

use Illuminate\Http\Request;
use App\Models\Category ;
use App\Models\Product ;


class ProductController extends Controller
{
    /**
     * Display a listing of the resource.
     */
   
    public function index()
    {
        
        return response()->json(Product::all());    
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
    $product->image = $request->file('image')->store('uploads','public');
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
   
    return response()->json(Product::findOrFail($id));  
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
