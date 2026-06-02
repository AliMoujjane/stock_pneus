<form method="POST" action="{{ route('varient.update' ,$productv->id) }}" >
    @csrf
    @method('PUT')

    <div>
        <label>SKU:</label>
        <input type="text" name="sku" value="{{ $productv->sku }}">
    </div>

    <div>
        <label>Width:</label>
        <input type="text" name="width" value="{{ $productv->width }}">
    </div>

    <div>
        <label>Ratio:</label>
        <input type="text" name="ratio" value="{{ $productv->ratio }}">
    </div>

    <div>
        <label>Diameter:</label>
        <input type="text" name="diameter" value="{{$productv->diameter }}">
    </div>

    <div>
        <label>Vitesse:</label>
        <input type="text" name="speed_index" value="{{ $productv->speed_index }}">
    </div>

    <div>
        <label>Poids:</label>
        <input type="text" name="weight" value="{{ $productv->weight }}">
    </div>

    <div>
        <label>Quantity:</label>
        <input type="number" name="quantity" value="{{ $productv->quantity }}">
    </div>
    <div>
         <select name="product_id" id="">
            <option value="">chosse product</option>
            @foreach($product as $products)
            <option value="{{$products->id}}">
                {{$products->name}}
            </option>
            @endforeach
        </select>
    </div>
    <button type="submit" >edite</button>
   </form>