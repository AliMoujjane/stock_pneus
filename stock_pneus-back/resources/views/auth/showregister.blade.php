<form method="POST" action="{{ route('register') }}">
    @csrf
    

    <div>
        <label>Name</label>
        <input type="text" name="name" required>
    </div>
    <div>
        <label>prenom</label>
        <input type="text" name="prenom" required>
    </div>

    <div>
        <label>Email</label>
        <input type="email" name="email" required>
    </div>
    <div>
        <label>Password</label>
        <input type="password" name="password" required>
    </div>

    <div>
        <label>Phone</label>
        <input type="text" name="phone" required>
    </div>
    <div>
        <select name="role_id" id="">
            <option value="">--chouss--</option>
            @foreach($role as $roles)
            <option value="{{$roles->id}}">
                {{$roles->name}}
            </option>
            @endforeach
        </select>
    </div>

    

    <button type="submit">
        Register
    </button>
</form>