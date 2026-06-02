<h1>Add Product</h1>

<form method="POST" action="{{ route('products.update',$product->id) }}" enctype="multipart/form-data">
    @csrf
    @method('PUT')
    <div>
        <label>Name:</label>
        <input type="text" name="name" placeholder="Product name" value="{{$product->name}}">
    </div>
    <div>
        <input type="file" name="image">
    </div>

  
    <div>
        <label>Description:</label>
        <textarea name="description" placeholder="Description" >{{$product->description}}</textarea>
    </div>
    <select name="category_id" id="">
        <option value="">choose-category</option>
        @foreach($category as $categorys)
        <option value="{{$categorys->id}}">
              {{$product->category_id == $categorys->id ? 'selected':'' }}
               {{$categorys->name}}
        </option>
        
        @endforeach
    </select>
    <button type="submit">update</button>
    </form>
