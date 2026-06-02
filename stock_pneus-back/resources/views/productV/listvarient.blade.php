<h1>list productv</h1>
<a href="{{route('varient.create')}}">add</a>
<table>
   <thead>
     <tr>
        <th>id</th>
        <th>sku</th>
        <th>width</th>
        <th>speed_index</th>
         <th>weight</th>
          <th>product_id</th>
          <th>quantity</th>
         
    </tr>
   </thead>
  

    <tbody>
          @foreach($productv as $productvs)
        <tr>
        
         <td>{{$productvs->id}}</td>
        <td>{{$productvs->sku}}</td>
        <td>{{$productvs->width}}</td>
        <td>{{$productvs->speed_index}}</td>
        <td>{{$productvs->weight}}</td>
        <td>{{$productvs->product_id}}</td>
          <td>{{$productvs->quantity}}</td>
   
           <td>
            <a href="{{route('varient.show',$productvs->id)}}"><button>detail</button></a>
           </td>
           <td>
            <a href="{{route('varient.edit',$productvs->id)}}"><button>edite</button></a>
           </td>
           <td>
            <form method="POST" action="{{route('varient.destroy',$productvs->id)}}">
                @csrf
                @method('DELETE')
                <button type="submit" >delet</button>
            </form>
           </td>
             <td>

            
             <form method="POST" action="{{route('varient.qty' ,$productvs->id  )}}">
                @csrf
                @method('PUT')
               <button type="button" onclick="minus()">-</button>
              <input type="number" id="qty" name="quantity" value="0" readonly>
              <button type="button" onclick="plus()">+</button>
              <button type="submit">valider</button>
             </form>
          </td>
       

          <div>
            
            
  

    
    </tr>
    @endforeach
    </tbody>
    <script>
        let qty=0;
        
        function plus(){
            qty++;
            document.getElementById("qty").value = qty;
        }
        
        function minus(){
           
                qty--;
            
            document.getElementById("qty").value = qty;
        }
</script>
    
</table>