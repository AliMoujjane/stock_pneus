<form action="{{ route('varient.store') }}" method="POST">
    @csrf

    <div>
        <label>SKU:</label>
        <input type="text" name="sku" value="{{ old('sku') }}">
    </div>

    <div>
        <label>Width:</label>
        <input type="text" name="width" value="{{ old('width') }}">
    </div>

    <div>
        <label>Ratio:</label>
        <input type="text" name="ratio" value="{{ old('ratio') }}">
    </div>

    <div>
        <label>Diameter:</label>
        <input type="text" name="diameter" value="{{ old('diameter') }}">
    </div>

    <div>
        <label>Vitesse:</label>
        <input type="text" name="speed_index" value="{{ old('speed_index') }}">
    </div>

    <div>
        <label>Poids:</label>
        <input type="text" name="weight" value="{{ old('weight') }}">
    </div>

    <div>
        <label>Quantity:</label>
        <input type="number" name="quantity" value="{{ old('quantity') }}">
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

    <button type="submit">Save</button>
</form>