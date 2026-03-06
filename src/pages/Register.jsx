import { useState } from "react";
import { useNavigate,Link } from "react-router-dom";
import API from "../api/api";

export default function Register(){

const navigate = useNavigate();

const [email,setEmail] = useState("");
const [password,setPassword] = useState("");
const [error,setError] = useState("");
const [loading,setLoading] = useState(false);

const handleSubmit = async(e)=>{

e.preventDefault();

if(!email || !password){

setError("All fields required");

return;

}

try{

setLoading(true);

await API.post("/auth/register",{email,password});

navigate("/login");

}catch(err){

setError(
err.response?.data?.message || "Registration failed"
);

}finally{

setLoading(false);

}

};

return(

<div className="min-h-screen flex items-center justify-center bg-gray-100 px-4">

<div className="bg-white shadow-lg rounded-lg w-full max-w-md p-8">

<h2 className="text-2xl font-bold text-center mb-6">
Register
</h2>

<form onSubmit={handleSubmit} className="space-y-4">

<input
type="email"
placeholder="Email"
value={email}
onChange={(e)=>setEmail(e.target.value)}
className="w-full border p-2 rounded"
/>

<input
type="password"
placeholder="Password"
value={password}
onChange={(e)=>setPassword(e.target.value)}
className="w-full border p-2 rounded"
/>

{error && (
<p className="text-red-500 text-sm">
{error}
</p>
)}

<button
type="submit"
disabled={loading}
className="w-full bg-green-600 text-white p-2 rounded hover:bg-green-700"
>
{loading ? "Creating..." : "Register"}
</button>

</form>

<p className="text-center text-sm mt-4">

Already have an account?

<Link
to="/login"
className="text-blue-600 ml-1"
>
Login
</Link>

</p>

</div>

</div>

)

}