<h1>list category</h1>
<a href="{{route('categories.create')}}">add</a>
<table>
   <thead>
     <tr>
        <th>id</th>
       
        <th>category</th>
      
    </tr>
   </thead>
  

    <tbody>
          @foreach($category as $categorys)
        <tr>
        
        
        <td>{{$categorys->id}}</td>
        <td>{{$categorys->name}}</td>
        <td><a href="{{route('categories.show',$categorys->id)}}"><button>datail</button></a></td>
           <td><a href="{{route('categories.edit',$categorys->id)}}"><button>edite</button></a></td>
           <td>
            <form action="{{route('categories.destroy',$categorys->id)}}"  method="POST">
             @csrf
                @method('DELETE')
             <button type="submit">delete</button>
            </form>
           </td>
       
        
    </tr>
    @endforeach
    </tbody>
    
</table>