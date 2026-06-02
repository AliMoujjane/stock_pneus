<h1>Add Product</h1>

<form method="POST" action="{{ route('products.store') }}" enctype="multipart/form-data" >
    @csrf

    <div>
        <label>Name:</label>
        <input type="text" name="name" placeholder="Product name">
    </div>
    <div>
        <input type="file" name="image">
    </div>

  
    <div>
        <label>Description:</label>
        <textarea name="description" placeholder="Description"></textarea>
    </div>
    <select name="category_id" id="">
        <option value="">choose-category</option>
        @foreach($category as $categorys)
        <option value="{{$categorys->id}}">
               {{$categorys->name}}
        </option>
        
        @endforeach
    </select>

    <button type="submit">Save</button>
</form>