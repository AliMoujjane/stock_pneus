<h1>Add Category</h1>

<form method="POST" action="{{ route('categories.store') }}" >
    @csrf

    <div>
        <label>Name:</label>
        <input type="text" name="name" placeholder="Enter category name">
    </div>

    <button type="submit">Save</button>
</form>