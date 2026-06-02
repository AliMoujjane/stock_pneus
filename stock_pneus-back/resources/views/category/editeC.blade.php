<h1>Edite Category</h1>

<form  action="{{ route('categories.update',$category->id) }}" method="POST" >
    @csrf
    @method('PUT')

    <div>
        <label>Name:</label>
        <input type="text" name="name"  placeholder="Enter category name" value="{{$category->name}}">
    </div>

    <button type="submit">Save</button>
</form>