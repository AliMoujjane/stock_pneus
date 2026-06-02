<h1>list product</h1>
<a href="{{route('products.create')}}">add</a>
<table>
   <thead>
     <tr>
        <th>id</th>
        <th>image</th>
        <th>name</th>
        <th>category</th>
        <th>description</th>
    </tr>
   </thead>
  

    <tbody>
          @foreach($product as $products)
        <tr>
        
        
        <td>{{$products->id}}</td>
        <td> <img src=" {{asset('storage/'.$products->image)}} "  width="50" ></td>
        <td>{{$products->name}}</td>
        <td>{{$products->category_id}}</td>
        <td>{{$products->description}}</td>
         <td><a href="{{route('products.show',$products->id)}}"><button >delai</button></a></td>
          <td><a href="{{route('products.edit',$products->id)}}"><button >edite</button></a></td>
           <td>
          <form method="POST" action="{{route('products.destroy',$products->id)}}">
          @csrf
           @method('DELETE')
           <button type="submit">delete</button>
          </form>
          </td>
        
          
    </tr>
    @endforeach
    </tbody>
    
</table>